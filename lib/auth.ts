import type { NextAuthOptions } from "next-auth";
import type { JWT } from "next-auth/jwt";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

import { GOOGLE_BACKEND_ERROR } from "@/modules/auth/errors";

const BACKEND_URL = process.env.BASE_URL_BACKEND?.replace(/\/+$/, "");

// Backend JWTs expire after 7 days (backend-app/src/routes/auth.js); the
// next-auth session must not outlive them.
const SESSION_MAX_AGE = 7 * 24 * 60 * 60;

type BackendUser = {
  id: string;
  email: string;
  role: string;
  businessProfile?: { businessName?: string; category?: string } | null;
  /** False while a Google sign-up still has the placeholder profile. */
  profileComplete?: boolean;
};

type BackendLogin = { token: string; user: BackendUser };

class BackendError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

/** Reads `exp` from the backend JWT so the session knows when to ask for a new login. */
function tokenExpiry(jwt: string): number | undefined {
  try {
    const payload = JSON.parse(Buffer.from(jwt.split(".")[1], "base64url").toString("utf8"));
    return typeof payload.exp === "number" ? payload.exp * 1000 : undefined;
  } catch {
    return undefined;
  }
}

async function backendAuth(path: "/api/auth/google" | "/api/auth/login", body: unknown): Promise<BackendLogin> {
  if (!BACKEND_URL) throw new Error("BASE_URL_BACKEND belum diisi di .env frontend.");
  const res = await fetch(`${BACKEND_URL}${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || typeof data.token !== "string") {
    throw new Error(data.error || `Backend menolak login (HTTP ${res.status}).`);
  }
  return data;
}

/** GET /api/auth/me — the profile as the database has it right now. */
async function backendMe(token: string): Promise<BackendUser> {
  if (!BACKEND_URL) throw new BackendError("BASE_URL_BACKEND belum diisi di .env frontend.", 500);
  const res = await fetch(`${BACKEND_URL}/api/auth/me`, {
    headers: { authorization: `Bearer ${token}`, accept: "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.user) {
    throw new BackendError(data.error || `Gagal membaca profil (HTTP ${res.status}).`, res.status);
  }
  return data.user;
}

function withBackend(token: JWT, login: BackendLogin): JWT {
  token.backend = {
    token: login.token,
    expiresAt: tokenExpiry(login.token),
    userId: login.user.id,
    businessName: login.user.businessProfile?.businessName,
    needsProfile: login.user.profileComplete === false,
  };
  return token;
}

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: "Email",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;
        const login = await backendAuth("/api/auth/login", {
          email: credentials.email,
          password: credentials.password,
        });
        return {
          id: login.user.id,
          email: login.user.email,
          name: login.user.businessProfile?.businessName ?? login.user.email,
          backendLogin: login,
        };
      },
    }),
  ],
  session: { strategy: "jwt", maxAge: SESSION_MAX_AGE },
  pages: { signIn: "/signin", error: "/signin" },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider !== "google") return true;
      // Exchange Google's id_token for a backend session. If the backend
      // refuses, no session is created at all (the user stays signed out).
      try {
        user.backendLogin = await backendAuth("/api/auth/google", { credential: account.id_token });
        return true;
      } catch (error) {
        console.error("[auth] Google backend exchange failed:", error);
        return `/signin?error=${GOOGLE_BACKEND_ERROR}`;
      }
    },
    async jwt({ token, user, trigger }) {
      if (user?.backendLogin) return withBackend(token, user.backendLogin);

      // useSession().update() re-syncs the profile from the backend. Whatever
      // the browser sends with it is ignored, so the flag can't be faked.
      if (trigger === "update" && token.backend) {
        try {
          const me = await backendMe(token.backend.token);
          token.backend.businessName = me.businessProfile?.businessName;
          token.backend.needsProfile = me.profileComplete === false;
        } catch (error) {
          // Token rejected: drop it so the route guard sends the user to /signin.
          if (error instanceof BackendError && error.status === 401) delete token.backend;
          else console.error("[auth] profile sync failed:", error);
        }
      }
      return token;
    },
    async session({ session, token }) {
      const expired = token.backend?.expiresAt ? token.backend.expiresAt <= Date.now() : false;
      // The backend token itself stays in the httpOnly session cookie; the browser only sees its status.
      session.backend = {
        connected: Boolean(token.backend) && !expired,
        expired,
        businessName: token.backend?.businessName,
        needsProfile: Boolean(token.backend?.needsProfile),
      };
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

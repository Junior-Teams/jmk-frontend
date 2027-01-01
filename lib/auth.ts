import type { NextAuthOptions } from "next-auth";
import type { JWT } from "next-auth/jwt";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

const BACKEND_URL = process.env.BASE_URL_BACKEND?.replace(/\/+$/, "");

type BackendLogin = {
  token: string;
  user: { id: string; email: string; role: string; businessProfile?: { businessName?: string } | null };
};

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

function withBackend(token: JWT, login: BackendLogin): JWT {
  token.backend = {
    token: login.token,
    expiresAt: tokenExpiry(login.token),
    userId: login.user.id,
    businessName: login.user.businessProfile?.businessName,
  };
  delete token.backendError;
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
  session: { strategy: "jwt" },
  pages: { signIn: "/signin" },
  callbacks: {
    async jwt({ token, account, user }) {
      if (account?.provider === "credentials" && user?.backendLogin) {
        return withBackend(token, user.backendLogin);
      }
      if (account?.provider === "google") {
        // Exchange Google's id_token for a backend session once, at sign-in.
        try {
          return withBackend(token, await backendAuth("/api/auth/google", { credential: account.id_token }));
        } catch (error) {
          token.backendError = error instanceof Error ? error.message : "Gagal masuk ke backend.";
          delete token.backend;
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
        error: token.backendError,
      };
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

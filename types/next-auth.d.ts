import "next-auth";
import "next-auth/jwt";

type BackendLoginResult = {
  token: string;
  user: { id: string; email: string; role: string; businessProfile?: { businessName?: string } | null };
};

declare module "next-auth" {
  interface User {
    backendLogin?: BackendLoginResult;
  }

  interface Session {
    backend: {
      connected: boolean;
      expired: boolean;
      businessName?: string;
      error?: string;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    backend?: {
      token: string;
      expiresAt?: number;
      userId: string;
      businessName?: string;
    };
    backendError?: string;
  }
}

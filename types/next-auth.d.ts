import "next-auth";
import "next-auth/jwt";

type BackendLoginResult = {
  token: string;
  user: {
    id: string;
    email: string;
    role: string;
    businessProfile?: { businessName?: string; category?: string } | null;
  };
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
      /** Google sign-up still has the placeholder profile; <CompleteProfileDialog> asks for it. */
      needsProfile: boolean;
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
      needsProfile?: boolean;
    };
  }
}

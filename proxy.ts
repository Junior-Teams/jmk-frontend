import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

const AUTH_PAGES = ["/signin", "/signup"];

/**
 * Route guard for the dashboard, built on the next-auth session cookie.
 * A user only counts as signed in while the backend JWT inside it is valid,
 * since every dashboard request needs that token. Incomplete Google profiles
 * are handled inside the dashboard by <CompleteProfileDialog>.
 */
export async function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const backend = token?.backend;
  const signedIn = Boolean(backend) && !(backend?.expiresAt && backend.expiresAt <= Date.now());

  const redirect = (path: string) => NextResponse.redirect(new URL(path, req.url));

  if (pathname.startsWith("/dashboard") && !signedIn) {
    return redirect(`/signin?callbackUrl=${encodeURIComponent(pathname + search)}`);
  }

  // Signed-in users don't need the login/register pages. Only page loads
  // (GET) are redirected, so the register Server Action POST is untouched.
  if (AUTH_PAGES.includes(pathname) && signedIn && req.method === "GET") {
    return redirect("/dashboard");
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/signin", "/signup"],
};

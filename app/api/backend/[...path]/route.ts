import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

const BACKEND_URL = process.env.BASE_URL_BACKEND?.replace(/\/+$/, "");
const TIMEOUT_MS = 30_000;

function error(status: number, message: string, extra: Record<string, unknown> = {}) {
  return Response.json({ ok: false, error: message, ...extra }, { status });
}

/**
 * Forwards /api/backend/<path> to <BASE_URL_BACKEND>/api/<path> with the
 * user's backend JWT, which never leaves the server-side session cookie.
 */
async function proxy(req: NextRequest, ctx: RouteContext<"/api/backend/[...path]">) {
  if (!BACKEND_URL) return error(500, "BASE_URL_BACKEND belum diisi di .env frontend.");

  const { path } = await ctx.params;
  if (path.some((segment) => segment === ".." || segment === ".")) return error(400, "Path tidak valid.");

  const session = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const backend = session?.backend;
  if (!backend || (backend.expiresAt && backend.expiresAt <= Date.now())) {
    return error(401, session?.backendError ?? "Sesi berakhir. Silakan masuk ulang.", { reauth: true });
  }

  const target = new URL(`/api/${path.map(encodeURIComponent).join("/")}`, BACKEND_URL);
  target.search = req.nextUrl.search;

  const headers = new Headers({ authorization: `Bearer ${backend.token}`, accept: "application/json" });
  const contentType = req.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);

  let res: Response;
  try {
    res = await fetch(target, {
      method: req.method,
      headers,
      body: req.method === "GET" || req.method === "HEAD" ? undefined : await req.arrayBuffer(),
      redirect: "manual",
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (cause) {
    const timedOut = cause instanceof Error && cause.name === "TimeoutError";
    return error(timedOut ? 504 : 502, timedOut ? "Backend tidak merespons." : "Tidak dapat terhubung ke backend.");
  }

  // fetch already decoded the body, so only content-type and filename headers are passed on.
  const out = new Headers();
  for (const name of ["content-type", "content-disposition", "x-poster-gaya", "x-poster-bg-removed", "x-poster-copy-source"]) {
    const value = res.headers.get(name);
    if (value) out.set(name, value);
  }
  return new Response(res.body, { status: res.status, headers: out });
}

export { proxy as GET, proxy as POST, proxy as PUT, proxy as PATCH, proxy as DELETE };

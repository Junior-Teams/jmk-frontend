"use server"

import { registerSchema, type RegisterInput } from "./schemas"

const BACKEND_URL = process.env.BASE_URL_BACKEND?.replace(/\/+$/, "")

export type RegisterResult =
  | { ok: true }
  | { ok: false; error: string; field?: keyof RegisterInput }

/**
 * POST <BASE_URL_BACKEND>/api/auth/register
 * Body (JSON): { email, password, businessName, category }
 * 201 → { ok, token, user } · 400 validasi · 409 email sudah terdaftar
 *
 * The token is not returned to the browser: the form signs in afterwards
 * through next-auth, which keeps the backend token in the httpOnly session.
 */
export async function registerAccount(input: RegisterInput): Promise<RegisterResult> {
  // Server Actions are public endpoints, so validate again here.
  const parsed = registerSchema.safeParse(input)
  if (!parsed.success) {
    const issue = parsed.error.issues[0]
    return {
      ok: false,
      error: issue.message,
      field: issue.path[0] as keyof RegisterInput | undefined,
    }
  }
  if (!BACKEND_URL) {
    return { ok: false, error: "BASE_URL_BACKEND belum diisi di .env frontend." }
  }

  const { email, password, businessName, category } = parsed.data

  let res: Response
  try {
    res = await fetch(`${BACKEND_URL}/api/auth/register`, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ email, password, businessName, category }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    })
  } catch (cause) {
    const timedOut = cause instanceof Error && cause.name === "TimeoutError"
    return {
      ok: false,
      error: timedOut ? "Server tidak merespons. Coba lagi." : "Tidak dapat terhubung ke server.",
    }
  }

  const data = await res.json().catch(() => ({}))
  if (res.ok && data?.ok !== false) return { ok: true }

  const message: string = data?.error ?? `Pendaftaran gagal (HTTP ${res.status}).`
  if (res.status === 409) return { ok: false, error: message, field: "email" }
  return { ok: false, error: message }
}

/** Error code put on /signin?error= when Google works but the backend refuses. */
export const GOOGLE_BACKEND_ERROR = "GoogleBackend"

// next-auth v4 sends these codes to /signin?error=<code> (pages.error).
const SIGNIN_ERRORS: Record<string, string> = {
  [GOOGLE_BACKEND_ERROR]:
    "Login Google berhasil, tapi server Marketify menolak akun ini. Coba lagi atau masuk dengan email.",
  OAuthSignin: "Tidak dapat membuka login Google. Coba lagi.",
  OAuthCallback: "Login Google dibatalkan atau gagal. Coba lagi.",
  OAuthAccountNotLinked: "Email ini sudah terdaftar dengan cara login lain.",
  AccessDenied: "Akses ditolak.",
  SessionRequired: "Silakan masuk terlebih dahulu.",
}

/** Friendly message for a ?error= code; unknown codes get a generic one. */
export function signInErrorMessage(code: string | null) {
  if (!code || code === "CredentialsSignin") return null
  return SIGNIN_ERRORS[code] ?? "Gagal masuk. Silakan coba lagi."
}

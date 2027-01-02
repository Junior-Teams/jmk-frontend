import { z } from "zod"

// Mirrors backend-app/src/routes/auth.js so the form catches what the API
// would reject (email, password 8–200, businessName 1–120, category 1–80).

const email = z
  .string()
  .trim()
  .min(1, "Email wajib diisi.")
  .pipe(z.email("Format email tidak valid."))

const password = z
  .string()
  .min(1, "Password wajib diisi.")
  .min(8, "Password minimal 8 karakter.")
  .max(200, "Password maksimal 200 karakter.")

const businessName = z
  .string()
  .trim()
  .min(1, "Nama usaha wajib diisi.")
  .max(120, "Nama usaha maksimal 120 karakter.")

const category = z
  .string()
  .trim()
  .min(1, "Kategori usaha wajib dipilih.")
  .max(80, "Kategori usaha maksimal 80 karakter.")

export const loginSchema = z.object({ email, password })

/** PUT /api/auth/profile/setup — completes a Google sign-up's placeholder profile. */
export const profileSchema = z.object({ businessName, category })

export const registerSchema = z
  .object({
    businessName,
    category,
    email,
    password,
    confirmPassword: z.string().min(1, "Konfirmasi password wajib diisi."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    error: "Konfirmasi password tidak sama.",
  })

export type LoginValues = z.infer<typeof loginSchema>
export type ProfileValues = z.infer<typeof profileSchema>
export type RegisterInput = z.input<typeof registerSchema>
export type RegisterValues = z.output<typeof registerSchema>

export const BUSINESS_CATEGORIES = [
  "Makanan dan Minuman",
  "Fashion dan Aksesoris",
  "Kecantikan dan Perawatan",
  "Kerajinan Tangan",
  "Pertanian dan Perikanan",
  "Elektronik dan Gadget",
  "Jasa",
  "Lainnya",
] as const

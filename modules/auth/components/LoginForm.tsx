"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Loader2 } from "lucide-react"
import { cn } from "cn"
import { signIn } from "next-auth/react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { signInErrorMessage } from "../errors"
import { loginSchema, type LoginValues } from "../schemas"
import { PasswordInput } from "./PasswordInput"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get("callbackUrl") ?? "/dashboard"
  // e.g. Google sign-in refused by the backend (/signin?error=GoogleBackend).
  const redirectError = signInErrorMessage(searchParams.get("error"))
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })

  // next-auth's credentials provider calls POST <BASE_URL_BACKEND>/api/auth/login.
  const onSubmit = handleSubmit(async ({ email, password }) => {
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    })
    if (result?.error) {
      setError("root.server", {
        message:
          result.error === "CredentialsSignin"
            ? "Email atau password salah."
            : result.error,
      })
      return
    }
    router.push(callbackUrl)
  })

  return (
    <form
      className={cn("flex flex-col gap-8", className)}
      onSubmit={onSubmit}
      noValidate
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Halo Marketers, Selamat Datang.</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Masukkan email Anda di bawah ini untuk login ke akun Anda
          </p>
        </div>
        <Field data-invalid={Boolean(errors.email)}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="m@example.com"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          <FieldError errors={[errors.email]} />
        </Field>
        <Field data-invalid={Boolean(errors.password)}>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <a
              href="#"
              className="ml-auto text-sm underline-offset-4 hover:underline text-primary font-medium"
            >
              Lupa Password?
            </a>
          </div>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
            {...register("password")}
          />
          <FieldError errors={[errors.password]} />
        </Field>
        <Field>
          <FieldError errors={[errors.root?.server ?? (redirectError ? { message: redirectError } : undefined)]} />
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="animate-spin" />}
            Login
          </Button>
          <p className="text-center text-xs leading-5 text-muted-foreground">
           Dengan menggunakan marketify, Anda menyetujui{" "}
            <Link
              href="/terms-and-conditions"
              className="font-medium text-primary underline-offset-4 underline"
            >
              Syarat & Ketentuan
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-primary underline-offset-4 underline"
            >
              Kebijakan Privasi
            </Link>
            .
          </p>
        </Field>
        <FieldSeparator>Atau lanjutkan dengan</FieldSeparator>
        <Field>
          <Button
            variant="outline"
            type="button"
            onClick={() => signIn("google", { callbackUrl })}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                              <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84c-.21 1.12-.84 2.07-1.8 2.71v2.26h2.92c1.71-1.58 2.7-3.9 2.7-6.61z"></path>
                              <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.17l-2.92-2.26c-.81.55-1.86.88-3.04.88-2.34 0-4.32-1.58-5.03-3.72H.99v2.33C2.47 15.78 5.48 18 9 18z"></path>
                              <path fill="#FBBC05" d="M3.97 10.73c-.18-.54-.28-1.12-.28-1.73s.1-1.19.28-1.73V4.94H.99C.36 6.23 0 7.59 0 9s.36 2.77.99 4.06l2.98-2.33z"></path>
                              <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.43 1.33l2.57-2.57C13.46.98 11.42 0 9 0 5.48 0 2.47 2.22.99 4.94l2.98 2.33C4.68 5.16 6.66 3.58 9 3.58z"></path>
                            </svg>
           Login menggunakan Google
          </Button>
          <FieldDescription className="text-center">
           Belum punya akun?{" "}
            <Link href="/signup" className="underline underline-offset-4 text-primary font-medium hover:text-primary/80">
              Daftar
            </Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  )
}

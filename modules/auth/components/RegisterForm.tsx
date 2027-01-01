"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"
import { cn } from "cn"
import { signIn } from "next-auth/react"
import { Controller, useForm } from "react-hook-form"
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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { registerAccount } from "../actions"
import {
  BUSINESS_CATEGORIES,
  registerSchema,
  type RegisterInput,
  type RegisterValues,
} from "../schemas"
import { PasswordInput } from "./PasswordInput"

const CATEGORY_ITEMS = BUSINESS_CATEGORIES.map((category) => ({
  label: category,
  value: category,
}))

export function RegisterForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const router = useRouter()
  const {
    control,
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput, unknown, RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      businessName: "",
      category: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  })

  const onSubmit = handleSubmit(async (values) => {
    const result = await registerAccount(values)
    if (!result.ok) {
      if (result.field) {
        setError(result.field, { message: result.error }, { shouldFocus: true })
      } else {
        setError("root.server", { message: result.error })
      }
      return
    }

    // Account exists now; open a session through the same login flow.
    const login = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
    })
    if (login?.error) {
      router.push("/signin")
      return
    }
    router.push("/dashboard")
  })

  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      onSubmit={onSubmit}
      noValidate
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Buat akun Marketify</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Isi data usaha Anda di bawah ini untuk mulai menggunakan Marketify
          </p>
        </div>
        <Field data-invalid={Boolean(errors.businessName)}>
          <FieldLabel htmlFor="businessName">Nama Usaha</FieldLabel>
          <Input
            id="businessName"
            type="text"
            autoComplete="organization"
            placeholder="Kedai Kopi Senja"
            aria-invalid={Boolean(errors.businessName)}
            {...register("businessName")}
          />
          <FieldError errors={[errors.businessName]} />
        </Field>
        <Field data-invalid={Boolean(errors.category)}>
          <FieldLabel htmlFor="category">Kategori Usaha</FieldLabel>
          <Controller
            control={control}
            name="category"
            render={({ field }) => (
              <Select
                items={CATEGORY_ITEMS}
                value={field.value || null}
                onValueChange={(value) => field.onChange(value ?? "")}
              >
                <SelectTrigger
                  id="category"
                  ref={field.ref}
                  onBlur={field.onBlur}
                  aria-invalid={Boolean(errors.category)}
                  className="h-12 w-full rounded-[4px] bg-background pr-3 pl-4 text-base data-[size=default]:h-12"
                >
                  <SelectValue placeholder="Pilih kategori usaha" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {CATEGORY_ITEMS.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          />
          <FieldError errors={[errors.category]} />
        </Field>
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
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <PasswordInput
            id="password"
            autoComplete="new-password"
            aria-invalid={Boolean(errors.password)}
            {...register("password")}
          />
          {errors.password ? (
            <FieldError errors={[errors.password]} />
          ) : (
            <FieldDescription>Minimal 8 karakter.</FieldDescription>
          )}
        </Field>
        <Field data-invalid={Boolean(errors.confirmPassword)}>
          <FieldLabel htmlFor="confirmPassword">Konfirmasi Password</FieldLabel>
          <PasswordInput
            id="confirmPassword"
            autoComplete="new-password"
            aria-invalid={Boolean(errors.confirmPassword)}
            {...register("confirmPassword")}
          />
          <FieldError errors={[errors.confirmPassword]} />
        </Field>
        <Field>
          <FieldError errors={[errors.root?.server]} />
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="animate-spin" />}
            Buat Akun
          </Button>
        </Field>
        <FieldSeparator>Or continue with</FieldSeparator>
        <Field>
          <Button
            variant="outline"
            type="button"
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                fill="#4285F4"
                d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84c-.21 1.12-.84 2.07-1.8 2.71v2.26h2.92c1.71-1.58 2.7-3.9 2.7-6.61z"
              />
              <path
                fill="#34A853"
                d="M9 18c2.43 0 4.47-.8 5.96-2.17l-2.92-2.26c-.81.55-1.86.88-3.04.88-2.34 0-4.32-1.58-5.03-3.72H.99v2.33C2.47 15.78 5.48 18 9 18z"
              />
              <path
                fill="#FBBC05"
                d="M3.97 10.73c-.18-.54-.28-1.12-.28-1.73s.1-1.19.28-1.73V4.94H.99C.36 6.23 0 7.59 0 9s.36 2.77.99 4.06l2.98-2.33z"
              />
              <path
                fill="#EA4335"
                d="M9 3.58c1.32 0 2.5.45 3.43 1.33l2.57-2.57C13.46.98 11.42 0 9 0 5.48 0 2.47 2.22.99 4.94l2.98 2.33C4.68 5.16 6.66 3.58 9 3.58z"
              />
            </svg>
            Sign up with Google
          </Button>
          <FieldDescription className="px-6 text-center">
            Already have an account? <Link href="/signin" className="text-primary text-sm font-medium">Sign in</Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  )
}

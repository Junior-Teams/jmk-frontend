"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"
import { signOut, useSession } from "next-auth/react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { api, ApiError } from "@/lib/api"
import { profileSchema, type ProfileValues } from "../schemas"
import { CategorySelect } from "./CategorySelect"

/**
 * Asks a Google sign-up for the business data Google doesn't provide. The
 * backend starts those accounts with placeholder values; completion is always
 * re-checked against GET /api/auth/me through the session update.
 */
export function CompleteProfileDialog() {
  const router = useRouter()
  const { data: session, status, update } = useSession()
  const flagged = status === "authenticated" && session.backend.needsProfile
  const [verified, setVerified] = useState(false)
  const syncing = useRef(false)

  // The flag may be stale (profile completed on another device): confirm with
  // the backend once before interrupting the user.
  useEffect(() => {
    if (!flagged || verified || syncing.current) return
    syncing.current = true
    void update({ syncProfile: true }).finally(() => setVerified(true))
  }, [flagged, verified, update])

  const {
    control,
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { businessName: "", category: "" },
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      await api("/auth/profile/setup", { method: "PUT", json: values })
    } catch (error) {
      if (error instanceof ApiError && error.reauth) return
      setError("root.server", {
        message: error instanceof Error ? error.message : "Gagal menyimpan profil usaha.",
      })
      return
    }
    // Re-reads the profile from the backend; needsProfile clears and the dialog closes.
    await update({ syncProfile: true })
    router.refresh()
  })

  return (
    <Dialog open={flagged && verified} disablePointerDismissal>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Lengkapi profil usaha</DialogTitle>
          <DialogDescription>
            Anda masuk dengan Google
            {session?.user?.email ? (
              <>
                {" "}sebagai <span className="font-medium text-foreground">{session.user.email}</span>
              </>
            ) : null}
            . Isi nama dan kategori usaha agar agen bisa menyesuaikan rekomendasinya.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} noValidate>
          <FieldGroup className="gap-5">
            <Field data-invalid={Boolean(errors.businessName)}>
              <FieldLabel htmlFor="profile-businessName">Nama Usaha</FieldLabel>
              <Input
                id="profile-businessName"
                type="text"
                autoComplete="organization"
                placeholder="Kedai Kopi Senja"
                aria-invalid={Boolean(errors.businessName)}
                {...register("businessName")}
              />
              <FieldError errors={[errors.businessName]} />
            </Field>
            <Field data-invalid={Boolean(errors.category)}>
              <FieldLabel htmlFor="profile-category">Kategori Usaha</FieldLabel>
              <Controller
                control={control}
                name="category"
                render={({ field }) => (
                  <CategorySelect
                    id="profile-category"
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    ref={field.ref}
                    invalid={Boolean(errors.category)}
                  />
                )}
              />
              <FieldError errors={[errors.category]} />
            </Field>

            <FieldError errors={[errors.root?.server]} />

            <div className="flex flex-col gap-3 pt-1">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="animate-spin" />}
                Simpan profil
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="text-muted-foreground"
                disabled={isSubmitting}
                onClick={() => signOut({ callbackUrl: "/signin" })}
              >
                Bukan akun Anda? Keluar
              </Button>
            </div>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  )
}

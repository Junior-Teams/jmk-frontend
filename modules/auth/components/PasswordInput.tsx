"use client"

import { Eye, EyeOff } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { usePasswordVisibility } from "../hooks/use-password-visibility"

export function PasswordInput(props: Omit<React.ComponentProps<typeof Input>, "type">) {
  const { isVisible, toggleVisibility, inputType } = usePasswordVisibility()

  return (
    <div className="relative">
      <Input {...props} type={inputType} className="pr-12" />
      <Button
        type="button"
        variant="ghost"
        size="icon-lg"
        className="absolute right-1 top-1/2 -translate-y-1/2 active:not-aria-[haspopup]:-translate-y-1/2"
        onClick={toggleVisibility}
        aria-label={isVisible ? "Sembunyikan password" : "Tampilkan password"}
        aria-pressed={isVisible}
      >
        {isVisible ? <EyeOff /> : <Eye />}
      </Button>
    </div>
  )
}

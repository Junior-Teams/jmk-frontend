"use client"

import { useCallback, useState } from "react"

export function usePasswordVisibility() {
  const [isVisible, setIsVisible] = useState(false)

  const toggleVisibility = useCallback(() => {
    setIsVisible((visible) => !visible)
  }, [])

  return {
    isVisible,
    toggleVisibility,
    inputType: isVisible ? "text" : "password",
  } as const
}

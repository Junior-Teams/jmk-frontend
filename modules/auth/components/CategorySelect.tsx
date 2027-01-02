"use client"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { BUSINESS_CATEGORIES } from "../schemas"

const CATEGORY_ITEMS = BUSINESS_CATEGORIES.map((category) => ({
  label: category,
  value: category,
}))

type CategorySelectProps = {
  id: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  invalid?: boolean
  ref?: React.Ref<HTMLButtonElement>
}

/** Business category dropdown, wired for react-hook-form's <Controller>. */
export function CategorySelect({ id, value, onChange, onBlur, invalid, ref }: CategorySelectProps) {
  return (
    <Select
      items={CATEGORY_ITEMS}
      value={value || null}
      onValueChange={(next) => onChange(next ?? "")}
    >
      <SelectTrigger
        id={id}
        ref={ref}
        onBlur={onBlur}
        aria-invalid={invalid}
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
  )
}

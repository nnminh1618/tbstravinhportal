import { cn } from "@/lib/utils"

export function BrandMark({ className }: { className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}logo-mark.webp`}
      alt="TBS"
      className={cn("size-8 object-contain", className)}
      draggable={false}
    />
  )
}

export function BrandLogo({ className }: { className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}logo-tbs.webp`}
      alt="TBS Group"
      className={cn("h-9 w-auto object-contain", className)}
      draggable={false}
    />
  )
}

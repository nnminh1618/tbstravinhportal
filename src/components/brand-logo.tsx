import { cn } from "@/lib/utils"

/** decorative: ảnh trang trí, ẩn khỏi trình đọc màn hình */
export function BrandMark({ className, decorative }: { className?: string; decorative?: boolean }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}logo-mark.webp`}
      alt={decorative ? "" : "TBS"}
      aria-hidden={decorative || undefined}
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

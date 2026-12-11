import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"

/** Tiêu đề trang con: ô icon thương hiệu + tiêu đề */
export function PageHeader({ title, icon: Icon, action }: { title: string; icon: LucideIcon; action?: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
        <Icon className="size-5" />
      </span>
      <h1 className="flex-1 text-2xl font-semibold tracking-tight">{title}</h1>
      {action}
    </div>
  )
}

/** Ô icon nhỏ đặt cạnh tiêu đề thẻ */
export function CardIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
      <Icon className="size-4" />
    </span>
  )
}

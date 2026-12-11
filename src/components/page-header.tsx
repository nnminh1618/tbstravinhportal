import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"

import { BrandMark } from "@/components/brand-logo"

/** Khối đầu trang con: cùng nền xanh TBS với khối lời chào ở trang chủ */
export function PageHeader({ title, icon: Icon, action }: { title: string; icon: LucideIcon; action?: ReactNode }) {
  return (
    <section className="relative overflow-hidden rounded-xl bg-gradient-to-br from-brand-green to-brand-green-2 p-5 text-primary-foreground shadow-md md:p-6">
      <div className="pointer-events-none absolute -top-16 -left-12 size-44 rounded-full bg-brand-lime/15 blur-3xl" />
      <BrandMark decorative className="pointer-events-none absolute -right-5 -bottom-7 size-28 opacity-20 md:size-32" />
      <div className="relative flex items-center gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-foreground/10 text-brand-lime ring-1 ring-primary-foreground/15">
          <Icon className="size-6" />
        </span>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {action && <div className="ml-auto">{action}</div>}
      </div>
    </section>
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

import type { LucideIcon } from "lucide-react"

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

/** Trạng thái trống: icon gradient xanh TBS trong các vòng toả nhẹ */
export function ComingSoon({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon
  title: string
  description: string
}) {
  return (
    <Empty className="relative overflow-hidden border border-dashed bg-card py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <EmptyHeader className="relative">
        <EmptyMedia className="relative mb-4 size-24">
          <span className="absolute inset-0 animate-pulse rounded-full bg-primary/5" />
          <span className="absolute inset-3 rounded-full bg-primary/10" />
          <span className="relative flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-leaf to-brand-green text-brand-lime shadow-lg shadow-brand-green/25">
            <Icon className="size-7" />
          </span>
        </EmptyMedia>
        <EmptyTitle className="text-base">{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}

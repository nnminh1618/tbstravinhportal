import { Card, EmptyState } from "@heroui/react"

import type { Icon } from "@/data/nav"

/** Nội dung trống: icon tròn + một dòng chữ */
export function Empty({ icon: Icon, message }: { icon: Icon; message: string }) {
  return (
    <EmptyState className="flex flex-col items-center gap-3 py-12 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-accent-soft text-accent-soft-foreground">
        <Icon className="size-6" aria-hidden />
      </span>
      {message}
    </EmptyState>
  )
}

/** Thẻ cho trang chưa có nội dung */
export function EmptyCard(props: { icon: Icon; message: string }) {
  return (
    <Card>
      <Empty {...props} />
    </Card>
  )
}

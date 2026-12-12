import { Bell } from "@gravity-ui/icons"
import { EmptyState } from "@heroui/react"
import type { ReactNode } from "react"

import type { Icon } from "@/data/nav"

type NoticeProps = { children: ReactNode } & ({ icon: Icon; visual?: never } | { visual: ReactNode; icon?: never })

/** Trạng thái trống: icon trong vòng tròn nhạt, hoặc hình minh họa riêng (cảnh 3D), + nội dung ngắn */
export function Notice({ icon: Icon, visual, children }: NoticeProps) {
  return (
    <EmptyState className="flex flex-col items-center gap-2 py-6 text-center">
      {Icon ? (
        <span className="grid size-14 place-items-center rounded-full bg-default">
          <Icon className="size-6" aria-hidden />
        </span>
      ) : (
        visual
      )}
      {children}
    </EmptyState>
  )
}

/** Bảng thông báo trống – dùng ở trang chủ và trang Thông báo */
export function NoNotices() {
  return <Notice icon={Bell}>Chưa có thông báo</Notice>
}

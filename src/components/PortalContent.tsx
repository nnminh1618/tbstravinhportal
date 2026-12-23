import { CloudSlash } from "@gravity-ui/icons"
import { Button, Skeleton } from "@heroui/react"
import type { ReactNode } from "react"

import type { PortalData } from "@shared/model"

import { usePortal } from "@/data/portal"

import { Notice } from "./Notice"

/** Phần cần dữ liệu: khung chờ khi đang tải, nút thử lại khi lỗi */
export function PortalContent({ children }: { children: (data: PortalData) => ReactNode }) {
  const { data, error, reload } = usePortal()
  if (data) return children(data)
  if (error) {
    return (
      <Notice icon={CloudSlash}>
        <span role="alert">{error}</span>
        <Button size="sm" variant="secondary" className="mt-2" onPress={reload}>
          Thử lại
        </Button>
      </Notice>
    )
  }
  return (
    <div role="status" aria-label="Đang tải" className="flex flex-col gap-3 py-2">
      <Skeleton className="h-5 w-2/3 rounded-lg" />
      <Skeleton className="h-5 w-full rounded-lg" />
      <Skeleton className="h-5 w-1/2 rounded-lg" />
    </div>
  )
}

import { Typography } from "@heroui/react"
import type { ReactNode } from "react"

/** Tiêu đề trang (h1) */
export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <Typography.Heading level={1} className="mb-6 tracking-tight">
      {children}
    </Typography.Heading>
  )
}

import { Bell } from "lucide-react"

import { ComingSoon } from "@/components/coming-soon"
import { PageHeader } from "@/components/page-header"

export function NotificationsPage() {
  return (
    <div className="flex flex-col gap-4 p-4 md:gap-6 md:p-6">
      <PageHeader title="Thông báo" icon={Bell} />
      <ComingSoon
        icon={Bell}
        title="Chưa có thông báo"
        description="Thông báo mới sẽ hiển thị tại đây."
      />
    </div>
  )
}

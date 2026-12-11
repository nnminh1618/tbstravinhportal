import { Bell } from "lucide-react"

import { ComingSoon } from "@/components/coming-soon"
import { PageHeader } from "@/components/page-header"

export function NotificationsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-6 md:px-8 md:py-10">
      <PageHeader title="Thông báo" description="Tin tức và thông báo nội bộ" />
      <ComingSoon
        icon={Bell}
        title="Chưa có thông báo"
        description="Thông báo từ ban lãnh đạo và các phòng ban sẽ được cập nhật tại đây."
      />
    </div>
  )
}

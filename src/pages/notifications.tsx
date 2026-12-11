import { Bell } from "lucide-react"

import { ComingSoon } from "@/components/coming-soon"
import { PageHeader } from "@/components/page-header"

export function NotificationsPage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-4 px-4 py-5 md:space-y-6 md:px-8 md:py-8">
      <PageHeader title="Thông báo" icon={Bell} />
      <ComingSoon
        icon={Bell}
        title="Chưa có thông báo"
        description="Thông báo mới sẽ hiển thị tại đây."
      />
    </div>
  )
}

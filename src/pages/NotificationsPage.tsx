import { Card } from "@heroui/react"

import { NoNotices } from "@/components/Notice"
import { PageTitle } from "@/components/PageTitle"

export function NotificationsPage() {
  return (
    <>
      <PageTitle>Thông báo</PageTitle>
      <Card className="motion-safe:animate-rise">
        <NoNotices />
      </Card>
    </>
  )
}

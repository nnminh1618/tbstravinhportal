import { Bell } from "@gravity-ui/icons"

import { EmptyCard } from "@/components/EmptyCard"
import { PageHeader } from "@/components/PageHeader"
import { Reveal } from "@/components/Reveal"

export function NotificationsPage() {
  return (
    <div className="flex flex-col gap-6">
      <Reveal>
        <PageHeader title="Thông báo" icon={Bell} />
      </Reveal>
      <Reveal order={1}>
        <EmptyCard icon={Bell} message="Chưa có thông báo" />
      </Reveal>
    </div>
  )
}

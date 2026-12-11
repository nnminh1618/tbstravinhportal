import { Card, EmptyState } from "@mantine/core"
import type { Icon } from "@tabler/icons-react"

/** Thẻ trống cho mục chưa có nội dung */
export function EmptyCard({ icon: Icon, message }: { icon: Icon; message: string }) {
  return (
    <Card padding="xl">
      <EmptyState variant="light" icon={<Icon size={22} stroke={1.75} />} title={message} py="xl" />
    </Card>
  )
}

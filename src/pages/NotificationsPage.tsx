import { Container } from "@mantine/core"
import { IconBell } from "@tabler/icons-react"

import { EmptyCard } from "@/components/EmptyCard"
import { PageBanner } from "@/components/PageBanner"
import { Reveal } from "@/components/Reveal"

export function NotificationsPage() {
  return (
    <>
      <PageBanner title="Thông báo" />
      <Container size="lg" py="xl">
        <Reveal>
          <EmptyCard icon={IconBell} message="Chưa có thông báo" />
        </Reveal>
      </Container>
    </>
  )
}

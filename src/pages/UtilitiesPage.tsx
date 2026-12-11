import { Container } from "@mantine/core"
import { IconSparkles } from "@tabler/icons-react"

import { EmptyCard } from "@/components/EmptyCard"
import { PageBanner } from "@/components/PageBanner"
import { Reveal } from "@/components/Reveal"

export function UtilitiesPage() {
  return (
    <>
      <PageBanner title="Tiện ích" />
      <Container size="lg" py="xl">
        <Reveal>
          <EmptyCard icon={IconSparkles} message="Tiện ích sắp ra mắt" />
        </Reveal>
      </Container>
    </>
  )
}

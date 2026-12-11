import { Container } from "@mantine/core"

import { AppGrid } from "@/components/AppCard"
import { PageBanner } from "@/components/PageBanner"
import { Reveal } from "@/components/Reveal"
import { APPS } from "@/data/apps"

export function AppsPage() {
  return (
    <>
      <PageBanner title="Ứng dụng" />
      <Container size="lg" py="xl">
        <Reveal>
          <AppGrid apps={APPS} />
        </Reveal>
      </Container>
    </>
  )
}

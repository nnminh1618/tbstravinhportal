import { Sparkles } from "@gravity-ui/icons"
import { Card } from "@heroui/react"

import { Notice } from "@/components/Notice"
import { PageTitle } from "@/components/PageTitle"

export function UtilitiesPage() {
  return (
    <>
      <PageTitle>Tiện ích</PageTitle>
      <Card className="motion-safe:animate-rise">
        <Notice icon={Sparkles}>Sắp ra mắt</Notice>
      </Card>
    </>
  )
}

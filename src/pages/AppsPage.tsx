import { Card } from "@heroui/react"

import { AppGrid } from "@/components/AppGrid"
import { PageTitle } from "@/components/PageTitle"

export function AppsPage() {
  return (
    <>
      <PageTitle>Apps</PageTitle>
      <Card className="motion-safe:animate-rise">
        <Card.Content>
          <AppGrid />
        </Card.Content>
      </Card>
    </>
  )
}

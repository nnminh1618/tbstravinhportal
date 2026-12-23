import { Card } from "@heroui/react"
import { useSearchParams } from "react-router-dom"

import { LEVELS } from "@shared/model"

import { AppsByLevel } from "@/components/AppsByLevel"
import { PageTitle } from "@/components/PageTitle"
import { PortalContent } from "@/components/PortalContent"

export function AppsPage() {
  const [params, setParams] = useSearchParams()
  const level = LEVELS.find(({ id }) => id === params.get("level"))?.id ?? null

  return (
    <>
      <PageTitle>Apps</PageTitle>
      <Card className="motion-safe:animate-rise">
        <Card.Content>
          <PortalContent>
            {(data) => <AppsByLevel grouped data={data} level={level} onLevelChange={(next) => setParams(next ? { level: next } : {}, { replace: true })} />}
          </PortalContent>
        </Card.Content>
      </Card>
    </>
  )
}

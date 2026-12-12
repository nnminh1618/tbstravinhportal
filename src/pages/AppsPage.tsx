import { Card } from "@heroui/react"
import { ArrowUpRightFromSquare, LayoutCellsLarge } from "@gravity-ui/icons"

import { AppIcon } from "@/components/AppIcon"
import { PageHeader } from "@/components/PageHeader"
import { Reveal } from "@/components/Reveal"
import { APPS } from "@/data/apps"

export function AppsPage() {
  return (
    <div className="flex flex-col gap-6">
      <Reveal>
        <PageHeader title="Ứng dụng" icon={LayoutCellsLarge} />
      </Reveal>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {APPS.map((app, i) => (
          <Reveal key={app.id} order={i + 1}>
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <Card className="h-full transition duration-200 group-hover:shadow-lg motion-safe:group-hover:-translate-y-1">
                <div className="flex items-start justify-between">
                  <AppIcon app={app} />
                  <ArrowUpRightFromSquare aria-hidden className="size-4 text-muted transition-colors group-hover:text-foreground" />
                </div>
                <Card.Header className="mt-2">
                  <Card.Title className="font-bold">{app.name}</Card.Title>
                  <Card.Description className="line-clamp-2">{app.fullName}</Card.Description>
                </Card.Header>
              </Card>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

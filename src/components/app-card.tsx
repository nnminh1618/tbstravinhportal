import { Link } from "react-router-dom"
import { ChevronRight, ExternalLink } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import type { PortalApp } from "@/lib/apps"
import { cn } from "@/lib/utils"

/** Ô ứng dụng nhỏ dạng lưới (Trang chủ) */
export function AppTile({ app }: { app: PortalApp }) {
  const Icon = app.icon
  return (
    <AppLink app={app} className="group block outline-none">
      <Card className="h-full gap-3 p-4 transition-all group-hover:border-brand-leaf/50 group-hover:shadow-md group-focus-visible:ring-[3px] group-focus-visible:ring-ring/50 group-active:scale-[0.98]">
        <div className={cn("flex size-12 items-center justify-center rounded-2xl", app.tone)}>
          <Icon className="size-6" />
        </div>
        <div className="min-w-0">
          <div className="truncate font-semibold">{app.name}</div>
          <div className="line-clamp-2 text-xs text-muted-foreground">{app.fullName}</div>
        </div>
      </Card>
    </AppLink>
  )
}

/** Thẻ ứng dụng dạng danh sách (trang App) */
export function AppCard({ app }: { app: PortalApp }) {
  const Icon = app.icon
  return (
    <AppLink app={app} className="group block outline-none">
      <Card className="flex-row items-center gap-4 p-4 transition-all group-hover:border-brand-leaf/50 group-hover:shadow-md group-focus-visible:ring-[3px] group-focus-visible:ring-ring/50 group-active:scale-[0.99]">
        <div className={cn("flex size-14 shrink-0 items-center justify-center rounded-2xl", app.tone)}>
          <Icon className="size-7" />
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold">{app.name}</span>
            {!app.embeddable && (
              <Badge variant="secondary" className="gap-1">
                <ExternalLink />
                Tab mới
              </Badge>
            )}
          </div>
          <div className="text-sm font-medium text-foreground/80">{app.fullName}</div>
          <p className="line-clamp-2 text-xs text-muted-foreground">{app.description}</p>
        </div>
        {app.embeddable ? (
          <ChevronRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
        ) : (
          <ExternalLink className="size-5 shrink-0 text-muted-foreground" />
        )}
      </Card>
    </AppLink>
  )
}

function AppLink({
  app,
  className,
  children,
}: {
  app: PortalApp
  className?: string
  children: React.ReactNode
}) {
  if (app.embeddable) {
    return (
      <Link to={`/app/${app.id}`} className={className}>
        {children}
      </Link>
    )
  }
  return (
    <a href={app.url} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}

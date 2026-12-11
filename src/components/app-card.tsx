import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import type { PortalApp } from "@/lib/apps"
import { cn } from "@/lib/utils"

/**
 * Icon ứng dụng kiểu màn hình chính điện thoại, dựng trên shadcn `Button`.
 * Bấm vào luôn mở link gốc của ứng dụng trong tab mới.
 */
export function AppIcon({ app }: { app: PortalApp }) {
  const Icon = app.icon
  return (
    <Button
      asChild
      variant="ghost"
      className="group h-auto w-full flex-col justify-start gap-2 rounded-xl px-1 py-3 whitespace-normal select-none"
    >
      <a href={app.url} target="_blank" rel="noopener noreferrer" aria-label={app.fullName} title={app.fullName}>
        <span
          className={cn(
            "flex size-14 items-center justify-center rounded-2xl shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5 group-active:scale-95",
            app.tone
          )}
        >
          <Icon className="size-7!" strokeWidth={1.75} />
        </span>
        <span className="line-clamp-2 w-full text-center text-xs leading-tight font-medium">{app.name}</span>
      </a>
    </Button>
  )
}

/** Ứng dụng dạng dòng (shadcn `Item`) */
export function AppItem({ app }: { app: PortalApp }) {
  const Icon = app.icon
  return (
    <Item asChild variant="outline" className="transition-colors hover:border-primary/30 hover:bg-primary/5">
      <a href={app.url} target="_blank" rel="noopener noreferrer" aria-label={app.fullName}>
        <ItemMedia className={cn("size-10 rounded-lg", app.tone)}>
          <Icon className="size-5" />
        </ItemMedia>
        <ItemContent className="min-w-0">
          <ItemTitle>{app.name}</ItemTitle>
          <ItemDescription className="line-clamp-1">{app.fullName}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-primary" />
        </ItemActions>
      </a>
    </Item>
  )
}

/** Lưới icon ứng dụng */
export function AppGrid({ apps, className }: { apps: PortalApp[]; className?: string }) {
  return (
    <div className={cn("grid grid-cols-4 items-start gap-2 sm:grid-cols-6 lg:grid-cols-8", className)}>
      {apps.map((app) => (
        <AppIcon key={app.id} app={app} />
      ))}
    </div>
  )
}

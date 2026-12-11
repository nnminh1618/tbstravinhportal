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
      className="group h-auto w-full flex-col justify-start gap-2 rounded-xl px-1 py-2 whitespace-normal select-none hover:bg-transparent dark:hover:bg-transparent"
    >
      <a
        href={app.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={app.fullName}
        title={app.fullName}
      >
        <span
          className={cn(
            "relative flex size-16 items-center justify-center overflow-hidden rounded-[1.25rem] shadow-lg shadow-brand-green/25 ring-1 ring-black/5 transition-transform duration-150",
            "group-hover:-translate-y-0.5 group-active:scale-95",
            app.tone
          )}
        >
          <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-primary-foreground/25 to-transparent" />
          <Icon className="relative size-8!" strokeWidth={1.75} />
        </span>
        <span className="line-clamp-2 w-full text-center text-xs leading-tight font-semibold text-foreground">
          {app.name}
        </span>
      </a>
    </Button>
  )
}

/** Ứng dụng dạng dòng (shadcn `Item`): icon, tên, mô tả và dấu mở tab mới */
export function AppItem({ app }: { app: PortalApp }) {
  const Icon = app.icon
  return (
    <Item asChild variant="outline" className="bg-card shadow-xs hover:bg-accent/60 [a]:hover:bg-accent/60">
      <a
        href={app.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={app.fullName}
      >
        <ItemMedia className={cn("size-11 rounded-xl shadow-sm", app.tone)}>
          <Icon className="size-5" strokeWidth={2} />
        </ItemMedia>
        <ItemContent className="min-w-0">
          <ItemTitle>{app.name}</ItemTitle>
          <ItemDescription className="line-clamp-2 sm:line-clamp-1">{app.fullName}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5" />
        </ItemActions>
      </a>
    </Item>
  )
}

/** Lưới icon ứng dụng */
export function AppGrid({ apps, className }: { apps: PortalApp[]; className?: string }) {
  return (
    <div className={cn("grid grid-cols-4 items-start gap-x-2 gap-y-3 sm:grid-cols-6", className)}>
      {apps.map((app) => (
        <AppIcon key={app.id} app={app} />
      ))}
    </div>
  )
}

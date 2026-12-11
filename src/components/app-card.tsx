import { Button } from "@/components/ui/button"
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
      className="group h-auto w-full flex-col gap-2 rounded-xl px-1 py-2 whitespace-normal select-none hover:bg-transparent dark:hover:bg-transparent"
    >
      <a
        href={app.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${app.name} – ${app.fullName} (mở trong tab mới)`}
        title={app.fullName}
      >
        <span
          className={cn(
            "flex size-14 items-center justify-center rounded-2xl shadow-sm transition-transform duration-150",
            "group-hover:-translate-y-0.5 group-active:scale-95",
            app.tone
          )}
        >
          <Icon className="size-7!" strokeWidth={1.75} />
        </span>
        <span className="line-clamp-2 w-full text-center text-xs leading-tight font-medium text-foreground">
          {app.name}
        </span>
      </a>
    </Button>
  )
}

/** Lưới icon ứng dụng */
export function AppGrid({ apps, className }: { apps: PortalApp[]; className?: string }) {
  return (
    <div className={cn("grid grid-cols-4 gap-x-2 gap-y-3 sm:grid-cols-6", className)}>
      {apps.map((app) => (
        <AppIcon key={app.id} app={app} />
      ))}
    </div>
  )
}

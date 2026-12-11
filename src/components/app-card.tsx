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
      className="group h-auto w-full flex-col gap-1.5 rounded-2xl p-1 whitespace-normal select-none hover:bg-transparent dark:hover:bg-transparent"
    >
      <a
        href={app.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${app.name} – ${app.fullName}`}
        title={app.fullName}
      >
        <span
          className={cn(
            "relative flex aspect-square w-full max-w-[4.25rem] items-center justify-center overflow-hidden rounded-[1.35rem] shadow-md ring-1 ring-black/5 transition-transform duration-150",
            "group-hover:-translate-y-0.5 group-hover:shadow-lg group-active:scale-90",
            app.tone
          )}
        >
          {/* Ánh sáng nhẹ phía trên cho cảm giác icon bóng */}
          <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent" />
          <Icon className="relative size-[45%]! drop-shadow-sm" strokeWidth={2} />
        </span>
        <span className="line-clamp-2 w-full text-center text-[11.5px] leading-tight font-medium text-foreground/90">
          {app.name}
        </span>
      </a>
    </Button>
  )
}

/** Lưới icon ứng dụng */
export function AppGrid({ apps, className }: { apps: PortalApp[]; className?: string }) {
  return (
    <div className={cn("grid grid-cols-4 gap-x-3 gap-y-4 sm:grid-cols-6 lg:grid-cols-8", className)}>
      {apps.map((app) => (
        <AppIcon key={app.id} app={app} />
      ))}
    </div>
  )
}

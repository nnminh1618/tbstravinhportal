import type { PortalApp } from "@/data/apps"

const TONE = {
  green: "bg-tbs-green text-white",
  lime: "bg-tbs-lime text-tbs-green",
} as const

/** Ô icon ứng dụng theo màu thương hiệu */
export function AppIcon({ app, size = "md" }: { app: PortalApp; size?: "sm" | "md" }) {
  const Icon = app.icon
  return (
    <span className={`grid shrink-0 place-items-center rounded-xl ${TONE[app.tone]} ${size === "md" ? "size-12" : "size-10"}`}>
      <Icon aria-hidden className={size === "md" ? "size-6" : "size-5"} />
    </span>
  )
}

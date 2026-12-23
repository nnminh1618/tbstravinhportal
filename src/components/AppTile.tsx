import { useState } from "react"

import type { ColorKey, IconKey } from "@shared/model"

import { APP_COLORS, APP_ICONS } from "@/data/appIcons"

type AppTileProps = { icon: IconKey; color: ColorKey; logoUrl?: string | null; className?: string }

/** Ô logo app: ảnh theo link trên nền trắng, hoặc icon trên nền gradient (cả khi ảnh không tải được) */
export function AppTile({ icon, color, logoUrl, className = "size-14 sm:size-16" }: AppTileProps) {
  const [broken, setBroken] = useState<string | null>(null)
  const image = logoUrl && logoUrl !== broken ? logoUrl : null
  const Icon = APP_ICONS[icon]
  return (
    <span
      className={`${className} ${image ? "bg-white" : `bg-linear-to-b text-white ${APP_COLORS[color].tile}`} grid shrink-0 place-items-center overflow-hidden rounded-2xl shadow-sm`}
    >
      {image ? <img src={image} alt="" className="size-full object-contain" onError={() => setBroken(image)} /> : <Icon className="size-1/2" aria-hidden />}
    </span>
  )
}

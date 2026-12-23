import { Link } from "@heroui/react"

import type { PortalApp } from "@shared/model"

import { AppTile } from "./AppTile"

/** Lưới icon ứng dụng như màn hình điện thoại; bấm mở link gốc ở tab mới */
export function AppGrid({ apps }: { apps: PortalApp[] }) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,5.5rem)] justify-between gap-y-5 sm:justify-start sm:gap-x-4">
      {apps.map(({ id, name, description, url, ...tile }) => (
        <li key={id}>
          <Link
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={description ? `${name} – ${description}` : name}
            className="group flex flex-col items-center gap-2 rounded-2xl p-1 text-foreground no-underline"
          >
            <span className="motion-safe:transition-transform motion-safe:duration-200 group-active:scale-95">
              <AppTile {...tile} />
            </span>
            <span className="line-clamp-2 text-center text-xs font-medium">{name}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

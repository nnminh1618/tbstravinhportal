import { Link } from "@heroui/react"

import { APPS } from "@/data/apps"

/** Lưới icon ứng dụng như màn hình điện thoại; bấm mở link gốc ở tab mới */
export function AppGrid() {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,5.5rem)] justify-between gap-y-5 sm:justify-start sm:gap-x-4">
      {APPS.map(({ id, name, description, url, icon: Icon, tile }) => (
        <li key={id}>
          <Link
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} – ${description}`}
            className="group flex flex-col items-center gap-2 rounded-2xl p-1 text-foreground no-underline"
          >
            <span
              className={`${tile} grid size-14 place-items-center rounded-2xl bg-linear-to-b text-white shadow-sm ring-1 ring-white/25 ring-inset motion-safe:transition-transform motion-safe:duration-200 group-active:scale-95 sm:size-16`}
            >
              <Icon className="size-7" aria-hidden />
            </span>
            <span className="line-clamp-2 text-center text-xs font-medium">{name}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

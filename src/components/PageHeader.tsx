import { typographyVariants } from "@heroui/styles"

import type { Icon } from "@/data/nav"

/** Tiêu đề trang con: ô icon xanh + tên trang */
export function PageHeader({ title, icon: Icon }: { title: string; icon: Icon }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground">
        <Icon className="size-5" aria-hidden />
      </span>
      <h1 className={typographyVariants({ type: "h2" }).base()}>{title}</h1>
    </div>
  )
}

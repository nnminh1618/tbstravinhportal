import type { ReactNode } from "react"

import type { Category } from "@shared/model"

type ByCategoryProps<T> = { items: T[]; categories: Category[]; children: (items: T[]) => ReactNode }

/** Chia app hoặc tài liệu theo danh mục; bỏ danh mục trống, mục chưa có danh mục nằm ở "Khác" */
export function ByCategory<T extends { categoryId: number | null }>({ items, categories, children }: ByCategoryProps<T>) {
  const sections = [...categories, { id: null, name: "Khác" }]
    .map(({ id, name }) => ({ id, name, items: items.filter((item) => item.categoryId === id) }))
    .filter((section) => section.items.length)
  return (
    <div className="flex flex-col gap-7">
      {sections.map(({ id, name, items }) => (
        <section key={id} aria-label={name}>
          <h2 className="mb-3 text-sm font-medium text-muted">{name}</h2>
          {children(items)}
        </section>
      ))}
    </div>
  )
}

import { Tabs } from "@heroui/react"
import type { ReactNode } from "react"

type FilterTabsProps<T extends string> = {
  label: string
  options: readonly { id: T; label: string }[]
  /** null = tab "Tất cả" */
  value: T | null
  onChange: (value: T | null) => void
  children: (value: T | null) => ReactNode
}

/** Hàng tab lọc nội dung: "Tất cả" + từng lựa chọn, luôn hiện đủ kể cả khi tab trống */
export function FilterTabs<T extends string>({ label, options, value, onChange, children }: FilterTabsProps<T>) {
  const tabs = [{ id: "all", label: "Tất cả" }, ...options]
  return (
    <Tabs className="w-full" selectedKey={value ?? "all"} onSelectionChange={(key) => onChange(key === "all" ? null : (key as T))}>
      <Tabs.ListContainer className="w-full sm:w-fit">
        <Tabs.List aria-label={label} className="w-full">
          {tabs.map((tab) => (
            <Tabs.Tab key={tab.id} id={tab.id} className="px-2 whitespace-nowrap sm:px-4">
              {tab.label}
              <Tabs.Indicator />
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs.ListContainer>
      <Tabs.Panel id={value ?? "all"} className="pt-5">
        {children(value)}
      </Tabs.Panel>
    </Tabs>
  )
}

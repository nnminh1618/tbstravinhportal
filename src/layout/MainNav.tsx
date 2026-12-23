import { Tabs } from "@heroui/react"
import { useLocation } from "react-router-dom"

import { NAV_ITEMS } from "@/data/nav"

/**
 * Điều hướng chính bằng Tabs của HeroUI (kiểu mặc định: nền chỉ báo trượt theo trang) (mỗi tab là một link, không có panel – trang hiện qua <Outlet/>).
 * Dọc trong sidebar máy tính, ngang ở thanh dưới điện thoại.
 */
export function MainNav({ orientation }: { orientation: "vertical" | "horizontal" }) {
  const path = useLocation().pathname
  // Trang con (/notifications/12) vẫn sáng mục cha. Trang không khớp mục nào (404, đăng nhập): khóa rỗng. Không dùng null – Tabs của react-aria khi đó tự chọn lại liên tục.
  const current = NAV_ITEMS.find(({ to }) => (to === "/" ? path === "/" : `${path}/`.startsWith(`${to}/`)))?.to ?? ""
  const vertical = orientation === "vertical"

  return (
    <nav aria-label="Điều hướng chính">
      <Tabs
        orientation={orientation}
        align={vertical ? "start" : "center"}
        className="w-full"
        selectedKey={current}
      >
        {/* Bỏ nền khung của Tabs: sidebar/bottom bar đã là Surface riêng */}
        <Tabs.ListContainer className="w-full bg-transparent">
          <Tabs.List aria-label="Trang" className={vertical ? "w-full p-0" : "w-full"}>
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <Tabs.Tab
                key={to}
                id={to}
                href={to}
                aria-current={to === current ? "page" : undefined}
                className={vertical ? "justify-start gap-3 py-2" : "h-auto flex-1 flex-col gap-1 rounded-2xl px-0 py-2 text-[0.6875rem] whitespace-nowrap"}
              >
                <Icon className={vertical ? "size-4" : "size-5"} aria-hidden />
                {label}
                <Tabs.Indicator />
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </Tabs.ListContainer>
      </Tabs>
    </nav>
  )
}

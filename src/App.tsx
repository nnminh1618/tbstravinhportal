import { Route, Routes, useNavigate } from "react-router-dom"
import { RouterProvider } from "@heroui/react"

import { AppShell } from "@/layout/AppShell"
import { AppsPage } from "@/pages/AppsPage"
import { HomePage } from "@/pages/HomePage"
import { NotFoundPage } from "@/pages/NotFoundPage"
import { NotificationsPage } from "@/pages/NotificationsPage"
import { UtilitiesPage } from "@/pages/UtilitiesPage"

export function App() {
  const navigate = useNavigate()

  // Link/Tab có href của HeroUI điều hướng qua router, không tải lại trang.
  // Không truyền useHref: hook đó biến URL ngoài (link app) thành đường dẫn tương đối.
  return (
    <RouterProvider navigate={navigate}>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="apps" element={<AppsPage />} />
          <Route path="utilities" element={<UtilitiesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </RouterProvider>
  )
}

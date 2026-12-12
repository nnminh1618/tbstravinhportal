import { Route, Routes, useHref, useNavigate } from "react-router-dom"
import { RouterProvider } from "@heroui/react"

import { AppLayout } from "@/layout/AppLayout"
import { AppsPage } from "@/pages/AppsPage"
import { HomePage } from "@/pages/HomePage"
import { NotFoundPage } from "@/pages/NotFoundPage"
import { NotificationsPage } from "@/pages/NotificationsPage"
import { UtilitiesPage } from "@/pages/UtilitiesPage"

export function App() {
  const navigate = useNavigate()

  // Link/Button có href của HeroUI điều hướng qua router, không tải lại trang
  return (
    <RouterProvider navigate={navigate} useHref={useHref}>
      <Routes>
        <Route element={<AppLayout />}>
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

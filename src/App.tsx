import { Route, Routes, useNavigate } from "react-router-dom"
import { RouterProvider, Toast } from "@heroui/react"

import { PortalProvider } from "@/data/portal"
import { AppShell } from "@/layout/AppShell"
import { AppsPage } from "@/pages/AppsPage"
import { DocumentsPage } from "@/pages/DocumentsPage"
import { HomePage } from "@/pages/HomePage"
import { LoginPage } from "@/pages/LoginPage"
import { NotFoundPage } from "@/pages/NotFoundPage"
import { NotificationsPage } from "@/pages/NotificationsPage"
import { PostPage } from "@/pages/PostPage"
import { UtilitiesPage } from "@/pages/UtilitiesPage"

export function App() {
  const navigate = useNavigate()

  // Link/Tab có href của HeroUI điều hướng qua router, không tải lại trang.
  // Không truyền useHref: hook đó biến URL ngoài (link app) thành đường dẫn tương đối.
  return (
    <RouterProvider navigate={navigate}>
      <PortalProvider>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<HomePage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="notifications/:id" element={<PostPage />} />
            <Route path="apps" element={<AppsPage />} />
            <Route path="documents" element={<DocumentsPage />} />
            <Route path="utilities" element={<UtilitiesPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </PortalProvider>
      <Toast.Provider />
    </RouterProvider>
  )
}

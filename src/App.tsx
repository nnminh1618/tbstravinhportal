import { HashRouter, Navigate, Route, Routes } from "react-router-dom"

import { AppShell } from "@/components/layout/app-shell"
import { AppViewerPage } from "@/pages/app-viewer"
import { AppsPage } from "@/pages/apps"
import { HomePage } from "@/pages/home"
import { NotificationsPage } from "@/pages/notifications"
import { UtilitiesPage } from "@/pages/utilities"

export default function App() {
  return (
    // HashRouter: chạy được trên mọi hosting tĩnh (GitHub Pages, IIS, thư mục nội bộ...) không cần cấu hình rewrite
    <HashRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="thong-bao" element={<NotificationsPage />} />
          <Route path="app" element={<AppsPage />} />
          <Route path="app/:id" element={<AppViewerPage />} />
          <Route path="tien-ich" element={<UtilitiesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

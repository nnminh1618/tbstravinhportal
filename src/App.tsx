import { BrowserRouter, Route, Routes } from "react-router-dom"

import { AppShell } from "@/components/layout/app-shell"
import { AppsPage } from "@/pages/apps"
import { HomePage } from "@/pages/home"
import { NotFoundPage } from "@/pages/not-found"
import { NotificationsPage } from "@/pages/notifications"
import { UtilitiesPage } from "@/pages/utilities"

export default function App() {
  return (
    // BrowserRouter: URL sạch (/apps). Hosting phải rewrite mọi đường dẫn về index.html (xem vercel.json).
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="apps" element={<AppsPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="utilities" element={<UtilitiesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

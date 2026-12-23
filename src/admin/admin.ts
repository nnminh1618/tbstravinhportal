import { createContext, use } from "react"

import type { AdminData } from "@shared/model"

export type Method = "GET" | "POST" | "PUT" | "DELETE"

export type Admin = {
  data: AdminData
  call: (method: Method, path: string, body?: unknown) => Promise<unknown>
  /** Tải lại sau khi ghi xong rồi báo kết quả; tải lại hỏng không có nghĩa là chưa ghi */
  refresh: (message: string) => Promise<void>
}

export const AdminContext = createContext<Admin | null>(null)

export function useAdmin() {
  const admin = use(AdminContext)
  if (!admin) throw new Error("useAdmin phải nằm trong AdminApp")
  return admin
}

import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

import { devApi } from "./server/dev.ts"

export default defineConfig({
  plugins: [react(), tailwindcss(), devApi()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
      "@shared": path.resolve(import.meta.dirname, "./shared"),
    },
  },
  build: {
    // Hai trang độc lập: cổng thông tin và quản trị
    rolldownOptions: { input: ["index.html", "admin.html"] },
  },
  server: { watch: { ignored: ["**/.data/**"] } },
})

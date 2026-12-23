import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { Toast } from "@heroui/react"

import "@fontsource-variable/inter"
import "../styles.css"

import { AdminApp } from "./AdminApp"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AdminApp />
    <Toast.Provider />
  </StrictMode>
)

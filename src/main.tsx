import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { MantineProvider } from "@mantine/core"

import "@fontsource-variable/inter"
import "@mantine/core/styles.css"
import "@mantine/spotlight/styles.css"
import "./global.css"

import { App } from "./App"
import { theme } from "./theme/theme"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MantineProvider theme={theme} forceColorScheme="light">
      {/* BrowserRouter: URL sạch. Hosting phải rewrite mọi đường dẫn về index.html (xem vercel.json) */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MantineProvider>
  </StrictMode>
)

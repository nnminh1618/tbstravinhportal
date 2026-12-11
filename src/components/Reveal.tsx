import type { CSSProperties, ReactNode } from "react"
import { Box } from "@mantine/core"

import classes from "./Reveal.module.css"

/** Bọc một khối để nó hiện dần; `order` càng lớn càng hiện sau */
export function Reveal({ order = 0, children }: { order?: number; children: ReactNode }) {
  return (
    <Box className={classes.root} style={{ "--reveal-delay": `${order * 70}ms` } as CSSProperties}>
      {children}
    </Box>
  )
}

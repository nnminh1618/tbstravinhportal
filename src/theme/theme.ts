import { Card, NavLink, createTheme, type MantineColorsTuple } from "@mantine/core"

/** Xanh TBS — bậc 9 là màu chữ "TBS" trong logo (#013D27) */
const tbsGreen: MantineColorsTuple = [
  "#e8f5ee",
  "#c9e7d7",
  "#97d0b3",
  "#62b78c",
  "#3a9f6c",
  "#1f8a56",
  "#117447",
  "#0a5f3a",
  "#054d30",
  "#013d27",
]

/** Lime TBS — bậc 6 là màu lá trong logo (#8CC111), bậc 8 là xanh lá (#4B960D) */
const tbsLime: MantineColorsTuple = [
  "#f4fbe6",
  "#e6f5c8",
  "#cdeb93",
  "#b4e05c",
  "#a1d636",
  "#94cd1e",
  "#8cc111",
  "#6fae0e",
  "#4b960d",
  "#3a7a08",
]

const fontFamily = '"Inter Variable", Inter, system-ui, -apple-system, "Segoe UI", sans-serif'

export const theme = createTheme({
  colors: { tbsGreen, tbsLime },
  primaryColor: "tbsGreen",
  primaryShade: 9,
  autoContrast: true,
  fontFamily,
  headings: { fontFamily, fontWeight: "650" },
  defaultRadius: "md",
  cursorType: "pointer",
  respectReducedMotion: true,
  components: {
    Card: Card.extend({ defaultProps: { radius: "lg", withBorder: true } }),
    NavLink: NavLink.extend({ styles: { root: { borderRadius: "var(--mantine-radius-md)" } } }),
  },
})

import { useOs } from "@mantine/hooks"

/** Nhãn phím tắt mở Tìm nhanh: ⌘ K trên Mac/iOS, Ctrl + K ở nơi khác */
export function useSearchShortcut() {
  const os = useOs()
  return os === "macos" || os === "ios" ? "⌘ K" : "Ctrl + K"
}

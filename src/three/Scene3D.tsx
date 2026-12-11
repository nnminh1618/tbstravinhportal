import { Component, Suspense, type ReactNode } from "react"

/** Bọc cảnh 3D tải lười: lỗi tải chunk hay WebGL chỉ làm mất cảnh, không làm hỏng trang */
export class Scene3D extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : <Suspense fallback={null}>{this.props.children}</Suspense>
  }
}

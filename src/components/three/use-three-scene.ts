import { useEffect, useRef } from "react"
import * as THREE from "three"

export type ScenePointer = { x: number; y: number }

export type SceneContext = {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  /** Đọc màu từ CSS token (vd "--brand-lime") để không hard-code mã màu */
  token: (name: string) => THREE.Color
}

export type SceneHandle = {
  /** t: giây kể từ khi bắt đầu; pointer: -1..1, đã làm mượt */
  update: (t: number, pointer: ScenePointer) => void
  /** Gọi khi khung đổi kích thước (aspect = rộng / cao) */
  resize?: (aspect: number) => void
}

/** Chuyển một màu CSS bất kỳ (kể cả oklch) sang THREE.Color bằng cách vẽ 1 pixel */
function cssTokenToColor(name: string, el: Element): THREE.Color {
  const value = getComputedStyle(el).getPropertyValue(name).trim() || "black"
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true })
  if (!ctx) return new THREE.Color(0x000000)
  ctx.fillStyle = value
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace)
}

/**
 * Dựng một canvas three.js trong phần tử được trỏ tới:
 * tự co giãn theo khung, giới hạn DPR, dừng khi khuất màn hình hoặc tab ẩn,
 * đứng yên khi người dùng bật "giảm chuyển động", và giải phóng GPU khi rời trang.
 */
export function useThreeScene<T extends HTMLElement>(
  setup: (ctx: SceneContext) => SceneHandle,
  { fov = 40, z = 10 }: { fov?: number; z?: number } = {}
) {
  const ref = useRef<T>(null)
  const setupRef = useRef(setup)
  setupRef.current = setup

  useEffect(() => {
    const host = ref.current
    if (!host) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.style.display = "block"
    renderer.domElement.style.width = "100%"
    renderer.domElement.style.height = "100%"
    renderer.domElement.setAttribute("aria-hidden", "true")
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 100)
    camera.position.set(0, 0, z)

    const handle = setupRef.current({ scene, camera, token: (n) => cssTokenToColor(n, host) })

    const target: ScenePointer = { x: 0, y: 0 }
    const pointer: ScenePointer = { x: 0, y: 0 }
    const onPointer = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))
      target.y = Math.max(-1, Math.min(1, -(((e.clientY - r.top) / r.height) * 2 - 1)))
    }
    if (!reducedMotion) window.addEventListener("pointermove", onPointer, { passive: true })

    const resize = () => {
      const { width, height } = host.getBoundingClientRect()
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      handle.resize?.(camera.aspect)
      if (reducedMotion) render(0)
    }

    const clock = new THREE.Clock()
    const render = (t: number) => {
      pointer.x += (target.x - pointer.x) * 0.05
      pointer.y += (target.y - pointer.y) * 0.05
      handle.update(t, pointer)
      renderer.render(scene, camera)
    }

    let visible = true
    const loop = () => {
      if (visible && !document.hidden) render(clock.getElapsedTime())
    }

    const ro = new ResizeObserver(resize)
    ro.observe(host)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(host)
    resize()

    if (reducedMotion) render(0)
    else renderer.setAnimationLoop(loop)

    return () => {
      renderer.setAnimationLoop(null)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener("pointermove", onPointer)
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
          obj.geometry.dispose()
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
          mats.forEach((m) => {
            if ("map" in m && m.map instanceof THREE.Texture) m.map.dispose()
            m.dispose()
          })
        }
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [fov, z])

  return ref
}

/** Thanh nghiêng kiểu "lá" trong logo TBS: hình bình hành được đùn khối, bo cạnh */
export function createSlatGeometry(width = 0.55, height = 2.4, slant = 0.45, depth = 0.16) {
  const shape = new THREE.Shape()
  shape.moveTo(-width / 2 - slant / 2, -height / 2)
  shape.lineTo(width / 2 - slant / 2, -height / 2)
  shape.lineTo(width / 2 + slant / 2, height / 2)
  shape.lineTo(-width / 2 + slant / 2, height / 2)
  shape.closePath()
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.05,
    bevelSegments: 3,
  })
  geo.center()
  return geo
}

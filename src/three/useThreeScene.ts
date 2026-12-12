import { useEffect, useRef } from "react"
import * as THREE from "three"

type ScenePointer = { x: number; y: number }

export type SceneHandle = {
  /** t: giây kể từ khi bắt đầu; pointer: -1..1, đã làm mượt */
  update: (t: number, pointer: ScenePointer) => void
}

/** Màu thương hiệu lấy từ biến CSS của theme (styles.css) */
export function brandColor(name: "tbs-lime" | "tbs-lime-light") {
  return new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim())
}

/** Dải màu 3 bậc cho chất liệu hoạt hình (toon) */
export function toonGradient() {
  const tex = new THREE.DataTexture(new Uint8Array([90, 170, 255]), 3, 1, THREE.RedFormat)
  tex.minFilter = tex.magFilter = THREE.NearestFilter
  tex.needsUpdate = true
  return tex
}

/** Giải phóng mọi geometry, material và texture trong cảnh */
function disposeScene(scene: THREE.Scene) {
  scene.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh || obj instanceof THREE.Line)) return
    obj.geometry.dispose()
    for (const material of [obj.material].flat()) {
      for (const value of Object.values(material)) if (value instanceof THREE.Texture) value.dispose()
      material.dispose()
    }
  })
}

/**
 * Dựng canvas three.js trong phần tử được trỏ tới: co giãn theo khung, giới hạn DPR,
 * dừng khi khuất màn hình/tab ẩn, đứng yên khi "giảm chuyển động", giải phóng GPU khi rời trang.
 * Máy không có WebGL thì bỏ qua cảnh. `setup` chỉ chạy một lần.
 */
export function useThreeScene(setup: (scene: THREE.Scene, camera: THREE.PerspectiveCamera) => SceneHandle) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.style.display = "block"
    renderer.domElement.setAttribute("aria-hidden", "true")
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.add(new THREE.HemisphereLight(0xffffff, 0xffffff, 1.4))
    const key = new THREE.DirectionalLight(0xffffff, 2.2)
    key.position.set(3, 5, 6)
    scene.add(key)
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    const handle = setup(scene, camera)

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const target: ScenePointer = { x: 0, y: 0 }
    const pointer: ScenePointer = { x: 0, y: 0 }
    const onPointer = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))
      target.y = Math.max(-1, Math.min(1, -(((e.clientY - r.top) / r.height) * 2 - 1)))
    }

    const render = (t: number) => {
      pointer.x += (target.x - pointer.x) * 0.05
      pointer.y += (target.y - pointer.y) * 0.05
      handle.update(t, pointer)
      renderer.render(scene, camera)
    }

    // Giảm chuyển động: một khung tĩnh theo vị trí chuột hiện tại (không làm mượt, t = 0)
    const drawStill = () => {
      pointer.x = target.x
      pointer.y = target.y
      handle.update(0, pointer)
      renderer.render(scene, camera)
    }

    let size = ""
    const resize = () => {
      const { width, height } = host.getBoundingClientRect()
      if (!width || !height || size === `${width}x${height}`) return
      size = `${width}x${height}`
      renderer.setSize(width, height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      if (reducedMotion) drawStill()
    }

    let visible = true
    const timer = new THREE.Timer()
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      // Giảm chuyển động: hiện lại thì vẽ ngay theo vị trí chuột mới nhất
      if (visible && reducedMotion) drawStill()
    })
    io.observe(host)
    resize()

    // Giảm chuyển động: không chạy vòng lặp (không lơ lửng, không tự vẫy), nhưng vẫn quay theo con trỏ –
    // chuyển động do người dùng chủ động – vẽ lại một khung mỗi lần chuột di chuyển.
    let frame = 0
    const onPointerStill = (e: PointerEvent) => {
      onPointer(e)
      if (frame || !visible) return
      frame = requestAnimationFrame(() => {
        frame = 0
        drawStill()
      })
    }
    const pointerListener = reducedMotion ? onPointerStill : onPointer
    window.addEventListener("pointermove", pointerListener, { passive: true })

    if (!reducedMotion) {
      renderer.setAnimationLoop((time) => {
        timer.update(time)
        if (visible && !document.hidden) render(timer.getElapsed())
      })
    }

    return () => {
      renderer.setAnimationLoop(null)
      ro.disconnect()
      io.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", pointerListener)
      disposeScene(scene)
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
    // Cảnh dựng một lần khi gắn vào trang
  }, [])

  return ref
}

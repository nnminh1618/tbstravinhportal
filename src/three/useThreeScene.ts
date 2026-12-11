import { useEffect, useRef } from "react"
import * as THREE from "three"

export type ScenePointer = { x: number; y: number }

export type SceneHandle = {
  /** t: giây kể từ khi bắt đầu; pointer: -1..1, đã làm mượt */
  update: (t: number, pointer: ScenePointer) => void
}

/** Giải phóng mọi geometry, material và texture (kể cả gradientMap) trong cảnh */
function disposeScene(scene: THREE.Scene) {
  scene.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points)) return
    obj.geometry.dispose()
    const materials = Array.isArray(obj.material) ? obj.material : [obj.material]
    for (const material of materials) {
      for (const value of Object.values(material)) if (value instanceof THREE.Texture) value.dispose()
      material.dispose()
    }
  })
}

/**
 * Dựng một canvas three.js trong phần tử được trỏ tới:
 * tự co giãn theo khung, giới hạn DPR, dừng khi khuất màn hình hoặc tab ẩn,
 * đứng yên khi người dùng bật "giảm chuyển động", và giải phóng GPU khi rời trang.
 * `setup` chỉ chạy một lần khi gắn vào trang.
 */
export function useThreeScene(setup: (scene: THREE.Scene, camera: THREE.PerspectiveCamera) => SceneHandle) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current
    if (!host) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" })
    } catch {
      return // Máy không hỗ trợ WebGL: bỏ qua cảnh 3D, trang vẫn dùng được
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.style.display = "block"
    renderer.domElement.setAttribute("aria-hidden", "true")
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    const handle = setup(scene, camera)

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

    let size = ""
    const resize = () => {
      const { width, height } = host.getBoundingClientRect()
      if (!width || !height || size === `${width}x${height}`) return
      size = `${width}x${height}`
      renderer.setSize(width, height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      if (reducedMotion) render(0)
    }

    let visible = true
    const timer = new THREE.Timer()
    const loop = (time: number) => {
      timer.update(time)
      if (visible && !document.hidden) render(timer.getElapsed())
    }

    const ro = new ResizeObserver(resize)
    ro.observe(host)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(host)
    resize()

    if (!reducedMotion) {
      window.addEventListener("pointermove", onPointer, { passive: true })
      renderer.setAnimationLoop(loop)
    }

    return () => {
      renderer.setAnimationLoop(null)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener("pointermove", onPointer)
      disposeScene(scene)
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
    // Cảnh dựng một lần khi gắn vào trang; setup không đổi trong vòng đời component
  }, [])

  return ref
}

/** Dải màu 3 bậc cho chất liệu hoạt hình (toon) */
export function toonGradient() {
  const tex = new THREE.DataTexture(new Uint8Array([90, 170, 255]), 3, 1, THREE.RedFormat)
  tex.minFilter = tex.magFilter = THREE.NearestFilter
  tex.needsUpdate = true
  return tex
}

/** Đèn cơ bản dùng chung: ánh sáng nền + đèn chính chéo từ trên */
export function addLights(scene: THREE.Scene, color: THREE.ColorRepresentation) {
  scene.add(new THREE.HemisphereLight(color, color, 1.4))
  const key = new THREE.DirectionalLight(color, 2.2)
  key.position.set(3, 5, 6)
  scene.add(key)
}

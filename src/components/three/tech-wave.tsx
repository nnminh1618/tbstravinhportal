import * as THREE from "three"

import { cn } from "@/lib/utils"
import { useThreeScene } from "./use-three-scene"

const NX = 56
const NZ = 26
const GAP = 0.42

/** Chấm tròn mềm làm sprite cho điểm sáng */
function dotTexture() {
  const c = document.createElement("canvas")
  c.width = c.height = 64
  const g = c.getContext("2d")!
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grd.addColorStop(0, "rgba(255,255,255,1)")
  grd.addColorStop(0.35, "rgba(255,255,255,0.8)")
  grd.addColorStop(1, "rgba(255,255,255,0)")
  g.fillStyle = grd
  g.fillRect(0, 0, 64, 64)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/**
 * Trang chủ: "địa hình dữ liệu" — lưới điểm sáng và đường kẻ lượn sóng kiểu công nghệ,
 * mờ dần về phía xa, nghiêng nhẹ theo con trỏ. Nền trong suốt để giữ màu thẻ phía sau.
 */
export default function TechWave({ className }: { className?: string }) {
  const ref = useThreeScene<HTMLDivElement>(
    ({ scene, camera, token }) => {
      const lime = token("--brand-lime")
      const green = token("--brand-green")

      // Sương mù cùng màu nền thẻ: các điểm xa tan vào nền
      scene.fog = new THREE.Fog(green, 4, 13)
      camera.position.set(0, 1.5, 4.6)
      camera.lookAt(0, 0.2, -3)

      const count = NX * NZ
      const positions = new Float32Array(count * 3)
      for (let z = 0; z < NZ; z++) {
        for (let x = 0; x < NX; x++) {
          const i = (z * NX + x) * 3
          positions[i] = (x - (NX - 1) / 2) * GAP
          positions[i + 2] = -z * GAP + 2
        }
      }
      const geo = new THREE.BufferGeometry()
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3))

      const tex = dotTexture()
      const points = new THREE.Points(
        geo,
        new THREE.PointsMaterial({
          color: lime,
          size: 0.16,
          map: tex,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          fog: true,
        })
      )

      // Đường kẻ ngang nối các điểm cùng hàng (dùng chung bộ đỉnh)
      const idx: number[] = []
      for (let z = 0; z < NZ; z++) for (let x = 0; x < NX - 1; x++) idx.push(z * NX + x, z * NX + x + 1)
      const lineGeo = new THREE.BufferGeometry()
      lineGeo.setAttribute("position", geo.getAttribute("position"))
      lineGeo.setIndex(idx)
      const lines = new THREE.LineSegments(
        lineGeo,
        new THREE.LineBasicMaterial({ color: lime, transparent: true, opacity: 0.32, fog: true })
      )

      const terrain = new THREE.Group()
      terrain.position.y = -0.45
      terrain.add(lines, points)
      scene.add(terrain)

      const pos = geo.getAttribute("position") as THREE.BufferAttribute
      return {
        update: (t, p) => {
          for (let i = 0; i < count; i++) {
            const x = positions[i * 3]
            const z = positions[i * 3 + 2]
            positions[i * 3 + 1] =
              Math.sin(x * 0.55 + t * 0.9) * 0.28 + Math.cos(z * 0.7 - t * 0.6) * 0.22 + Math.sin((x + z) * 0.3 + t * 0.4) * 0.12
          }
          pos.needsUpdate = true
          terrain.rotation.y = p.x * 0.12
          terrain.rotation.x = -p.y * 0.05
        },
      }
    },
    { fov: 50, z: 6.5 }
  )

  return <div ref={ref} className={cn("pointer-events-none", className)} />
}

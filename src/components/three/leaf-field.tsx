import * as THREE from "three"

import { cn } from "@/lib/utils"
import { createSlatGeometry, useThreeScene } from "./use-three-scene"

/**
 * Trang chủ: các thanh "lá" nghiêng như logo TBS bay lơ lửng,
 * xoay chậm và nghiêng theo con trỏ. Nền trong suốt để thấy màu thẻ phía sau.
 */
export default function LeafField({ className }: { className?: string }) {
  const ref = useThreeScene<HTMLDivElement>(({ scene, token }) => {
    const lime = token("--brand-lime")
    const leaf = token("--brand-leaf")
    const green2 = token("--brand-green-2")

    scene.add(new THREE.AmbientLight(0xffffff, 1.1))
    const key = new THREE.DirectionalLight(0xffffff, 2.2)
    key.position.set(4, 6, 8)
    scene.add(key)
    const rim = new THREE.PointLight(lime, 30, 20)
    rim.position.set(-4, -2, 4)
    scene.add(rim)

    const geo = createSlatGeometry()
    const materials = [lime, leaf, green2].map(
      (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.15 })
    )

    const group = new THREE.Group()
    scene.add(group)

    // Bố trí cố định (không ngẫu nhiên) để giao diện ổn định giữa các lần tải
    const slats = Array.from({ length: 13 }, (_, i) => {
      const mesh = new THREE.Mesh(geo, materials[i % 3])
      const col = (i % 5) - 2
      const row = Math.floor(i / 5) - 1
      const base = new THREE.Vector3(col * 1.25 + row * 0.5, row * 2.1 + (col % 2) * 0.5, -((i * 7) % 5) * 0.6)
      const scale = 0.55 + ((i * 37) % 10) / 20
      mesh.scale.setScalar(scale)
      mesh.rotation.set(0.2, -0.35 + (i % 4) * 0.12, -0.1)
      group.add(mesh)
      return { mesh, base, phase: i * 0.9, spin: 0.15 + (i % 3) * 0.08 }
    })

    // Khung nhìn tại z = 0: nửa chiều cao = tan(fov/2) * z (fov 40°, z 10)
    const halfH = Math.tan(THREE.MathUtils.degToRad(20)) * 10
    let offsetX = 0
    return {
      resize: (aspect) => {
        const halfW = halfH * aspect
        // Cụm lá cao ~7 đơn vị: co cho vừa chiều cao khung, nhỏ hơn trên màn hẹp
        const scale = ((halfH * 2) / 7.5) * (aspect < 2.6 ? 0.8 : 1)
        group.scale.setScalar(scale)
        // Dồn sang mép phải, chừa chỗ cho chữ bên trái
        offsetX = halfW - 3.6 * scale
      },
      update: (t, p) => {
        group.position.x = offsetX
        group.rotation.y = -0.35 + p.x * 0.25
        group.rotation.x = 0.1 - p.y * 0.15
        for (const s of slats) {
          s.mesh.position.set(s.base.x, s.base.y + Math.sin(t * 0.8 + s.phase) * 0.18, s.base.z)
          s.mesh.rotation.y = -0.35 + Math.sin(t * s.spin + s.phase) * 0.35
          s.mesh.rotation.z = -0.1 + Math.cos(t * 0.5 + s.phase) * 0.06
        }
      },
    }
  })

  return <div ref={ref} className={cn("pointer-events-none", className)} />
}

import * as THREE from "three"

import { cn } from "@/lib/utils"
import { createSlatGeometry, useThreeScene } from "./use-three-scene"

/**
 * Trang 404: khối cầu đa diện xanh TBS với lưới lime bao ngoài,
 * các thanh "lá" bay quanh như bị lạc quỹ đạo.
 */
export default function LostOrb({ className }: { className?: string }) {
  const ref = useThreeScene<HTMLDivElement>(
    ({ scene, token }) => {
      const lime = token("--brand-lime")
      const leaf = token("--brand-leaf")
      const green = token("--brand-green")
      const green2 = token("--brand-green-2")

      scene.add(new THREE.AmbientLight(0xffffff, 1))
      const key = new THREE.DirectionalLight(0xffffff, 2.4)
      key.position.set(5, 6, 8)
      scene.add(key)
      const glow = new THREE.PointLight(lime, 40, 25)
      glow.position.set(-3, 2, 5)
      scene.add(glow)

      const orb = new THREE.Group()
      scene.add(orb)

      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.6, 0),
        new THREE.MeshStandardMaterial({ color: green2, roughness: 0.3, metalness: 0.2, flatShading: true })
      )
      orb.add(core)

      const cage = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.3, 1)),
        new THREE.LineBasicMaterial({ color: lime, transparent: true, opacity: 0.7 })
      )
      orb.add(cage)

      const geo = createSlatGeometry(0.45, 1.6, 0.35, 0.14)
      const mats = [lime, leaf, green].map(
        (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.15 })
      )
      const orbiters = Array.from({ length: 9 }, (_, i) => {
        const mesh = new THREE.Mesh(geo, mats[i % 3])
        mesh.scale.setScalar(0.6 + (i % 3) * 0.15)
        scene.add(mesh)
        return {
          mesh,
          radius: 3.2 + (i % 3) * 0.55,
          speed: 0.25 + (i % 4) * 0.07,
          phase: (i / 9) * Math.PI * 2,
          tilt: ((i % 5) - 2) * 0.22,
        }
      })

      return {
        update: (t, p) => {
          orb.rotation.y = t * 0.25 + p.x * 0.4
          orb.rotation.x = Math.sin(t * 0.3) * 0.2 - p.y * 0.3
          cage.rotation.z = -t * 0.15
          orb.position.y = Math.sin(t * 0.9) * 0.15
          for (const o of orbiters) {
            const a = t * o.speed + o.phase
            o.mesh.position.set(Math.cos(a) * o.radius, Math.sin(a * 1.3) * o.tilt * 3, Math.sin(a) * o.radius * 0.6)
            o.mesh.rotation.set(a * 0.7, a, a * 0.4)
          }
        },
      }
    },
    { fov: 45, z: 11 }
  )

  return <div ref={ref} className={cn("pointer-events-none", className)} />
}

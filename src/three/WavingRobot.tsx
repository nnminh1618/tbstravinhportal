import * as THREE from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"
import { useMantineTheme } from "@mantine/core"

import { addLights, useThreeScene } from "./useThreeScene"

/** Chu kỳ vẫy tay (giây): vẫy trong WAVE_FOR giây đầu, rồi hạ tay nghỉ */
const CYCLE = 6
const WAVE_FOR = 3.2
const ARM_UP = -2.5
const ARM_DOWN = -0.15

/**
 * Trang chủ: robot TBS lơ lửng, vẫy tay chào, đầu nhìn theo con trỏ,
 * mắt chớp và đèn ăng-ten nhấp nháy.
 */
export default function WavingRobot() {
  const { colors, white } = useMantineTheme()

  const ref = useThreeScene((scene, camera) => {
    const shell = new THREE.Color(white)
    const trim = new THREE.Color(colors.gray[3])
    const visorColor = new THREE.Color(colors.dark[7])
    const green = new THREE.Color(colors.tbsGreen[7])
    const glow = new THREE.Color(colors.tbsLime[4])

    camera.position.set(0, 0.2, 6.9)
    camera.lookAt(0, 0.1, 0)
    addLights(scene, white)

    const plastic = (color: THREE.Color) => new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.05 })
    const light = (color: THREE.Color) => new THREE.MeshBasicMaterial({ color })

    const robot = new THREE.Group()
    scene.add(robot)

    // Thân + mặt ngực có "lá" TBS
    const body = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.25, 1.05, 6, 0.32), plastic(shell))
    body.position.y = -0.95
    robot.add(body)
    const badge = new THREE.Mesh(new THREE.CircleGeometry(0.26, 32), plastic(green))
    badge.position.set(0, -0.85, 0.53)
    robot.add(badge)
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), light(glow))
    leaf.scale.set(1, 0.55, 0.3)
    leaf.rotation.z = 0.6
    leaf.position.set(0, -0.85, 0.56)
    robot.add(leaf)

    // Cổ
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.2, 20), plastic(trim))
    neck.position.y = -0.22
    robot.add(neck)

    // Đầu: vỏ trắng, kính đen, mắt và miệng phát sáng, tai xanh
    const head = new THREE.Group()
    head.position.y = 0.62
    robot.add(head)
    head.add(new THREE.Mesh(new RoundedBoxGeometry(1.9, 1.4, 1.3, 6, 0.38), plastic(shell)))
    const visor = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.86, 0.12, 4, 0.06), plastic(visorColor))
    visor.position.z = 0.62
    head.add(visor)

    const eyes = new THREE.Group()
    eyes.position.set(0, 0.08, 0.7)
    head.add(eyes)
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.14, 6, 12), light(glow))
      eye.position.x = side * 0.36
      eyes.add(eye)
    }
    const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.028, 8, 24, Math.PI), light(glow))
    mouth.position.set(0, -0.2, 0.7)
    mouth.rotation.z = Math.PI
    head.add(mouth)

    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.16, 24), plastic(green))
      ear.rotation.z = Math.PI / 2
      ear.position.x = side * 1.0
      head.add(ear)
    }

    // Ăng-ten với bóng đèn nhấp nháy
    const antenna = new THREE.Group()
    antenna.position.y = 0.7
    head.add(antenna)
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.42, 10), plastic(trim))
    rod.position.y = 0.21
    antenna.add(rod)
    const bulbMaterial = new THREE.MeshStandardMaterial({ color: glow, emissive: glow, emissiveIntensity: 0.6 })
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 16), bulbMaterial)
    bulb.position.y = 0.48
    antenna.add(bulb)

    // Tay: trục ở vai; tay phải (bên trái màn hình) vẫy
    const makeArm = (side: number) => {
      const shoulder = new THREE.Group()
      shoulder.position.set(side * 0.86, -0.55, 0)
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.62, 6, 12), plastic(shell))
      arm.position.y = -0.42
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 16), plastic(green))
      hand.position.y = -0.86
      shoulder.add(arm, hand)
      robot.add(shoulder)
      return shoulder
    }
    const waveArm = makeArm(-1)
    const restArm = makeArm(1)
    waveArm.rotation.z = ARM_UP
    restArm.rotation.z = -ARM_DOWN

    // Bóng dưới chân
    const shadowMaterial = new THREE.MeshBasicMaterial({ color: green, transparent: true, opacity: 0.16, depthWrite: false })
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(1.2, 40), shadowMaterial)
    shadow.rotation.x = -Math.PI / 2
    shadow.position.y = -2.2
    scene.add(shadow)

    return {
      update: (t, p) => {
        // Lơ lửng
        const float = Math.sin(t * 1.6) * 0.12
        robot.position.y = float
        shadow.scale.setScalar(1 - float * 0.8)
        shadowMaterial.opacity = 0.16 - float * 0.25

        // Vẫy tay theo chu kỳ, nâng/hạ tay mượt
        const waving = t % CYCLE < WAVE_FOR
        const goal = waving ? ARM_UP + Math.sin(t * 9) * 0.38 : ARM_DOWN
        waveArm.rotation.z += (goal - waveArm.rotation.z) * 0.15
        restArm.rotation.z = -ARM_DOWN - Math.sin(t * 1.6) * 0.05

        // Cả người và đầu quay theo con trỏ, nghiêng đầu khi vẫy
        robot.rotation.y = p.x * 0.35
        head.rotation.y = p.x * 0.25
        head.rotation.x = -p.y * 0.15
        head.rotation.z = waving ? Math.sin(t * 4.5) * 0.06 : 0

        // Chớp mắt ở cuối mỗi chu kỳ 4 giây (t = 0 mắt mở)
        eyes.scale.y = t % 4 > 3.85 ? 0.15 : 1

        // Đèn ăng-ten nhấp nháy, ăng-ten lắc nhẹ
        bulbMaterial.emissiveIntensity = 0.5 + Math.sin(t * 4) * 0.35
        antenna.rotation.z = Math.sin(t * 3) * 0.08
      },
    }
  })

  return <div ref={ref} style={{ width: "100%", height: "100%", pointerEvents: "none" }} />
}

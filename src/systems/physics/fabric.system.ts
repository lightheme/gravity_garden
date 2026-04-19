import { PlanetProps } from '../../entities/Planet/Planet.types'

interface fabricConfig {
    dt: number
}

export default function fabricSystem(
    sphere: PlanetProps,
    config: fabricConfig
) {
    const { dt } = config
    if (!sphere.rigidBody) return
    const rigidBody = sphere.rigidBody.current
    if (!rigidBody) return
    const p = rigidBody.translation()
    const v = rigidBody.linvel()
    const m = rigidBody.mass()

    const penetration = 0.5 * sphere.radius - p.y
    if (penetration > 0) {
        const stiffness = 100 * m
        const damping = 1

        rigidBody.applyImpulse(
            {
                x: 0,
                y: (penetration * stiffness - v.y * damping) * dt,
                z: 0
            },
            true
        )
    }
}

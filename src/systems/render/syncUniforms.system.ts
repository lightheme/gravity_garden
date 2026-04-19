import { ShaderMaterial } from 'three'
import { PlanetProps } from '../../entities/Planet/Planet.types'

export default function syncUniforms(
    spheres: PlanetProps[],
    config: { dt: number; sphereCount: number; uGravity: number },
    fabricMaterial: ShaderMaterial
) {
    const { dt, sphereCount, uGravity } = config
    const uniforms = fabricMaterial.uniforms
    uniforms.uTime.value += dt
    uniforms.uSphereCount.value = sphereCount

    for (let i = 0; i < sphereCount; i++) {
        const sphere = spheres[i]
        if (!sphere) continue

        const pos = sphere.rigidBody?.current?.translation()
        if (!pos) continue

        const uPos = uniforms.uSpherePositions.value[i]
        if (!uPos) continue

        uPos.set(pos.x, -pos.z, pos.y)

        const uProps = uniforms.uSphereProps.value[i]
        if (!uProps) continue

        uProps.set(sphere.radius, sphere.mass)

        uniforms.uGravity.value = uGravity
    }

    return uniforms
}

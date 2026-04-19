import { useFrame } from '@react-three/fiber'
import { PlanetProps } from '../entities/Planet/Planet.types'
import gravitySystem from '../systems/physics/gravity.system'
import fabricSystem from '../systems/physics/fabric.system'
import syncUniforms from '../systems/render/syncUniforms.system'
import { Mesh, ShaderMaterial } from 'three'
import { Ref } from 'react'
import { PhysicsControls } from './usePhysicsControls'
import { plane } from 'three/examples/jsm/Addons.js'

export default function usePhysicsFrame(
    planets: PlanetProps[],
    controls: PhysicsControls,
    fabricRef: Ref<Mesh>,
    paused: boolean
) {
    const {
        gravityEnabled,
        gravityConstant,
        damping,
        maxForce,
        minVelocity,
        uSphereCount
    } = controls

    useFrame((state, delta) => {
        if (paused) {
            for (const planet of planets) {
                const rigidBody = planet.rigidBody?.current
                if (!rigidBody) continue
                rigidBody.resetForces(true)
                rigidBody.resetTorques(true)
            }
            return
        }
        const dt = Math.min(delta, 0.016)
        gravitySystem(planets, { G: gravityConstant, dt, maxForce })

        if (!fabricRef || !('current' in fabricRef) || !fabricRef.current)
            return
        const fabric = fabricRef.current.material
        if (!fabric || !(fabric as ShaderMaterial).isShaderMaterial) return
        const material = fabric as ShaderMaterial
        syncUniforms(
            planets,
            { dt, sphereCount: uSphereCount, uGravity: gravityConstant },
            material
        )

        for (let planet of planets) {
            console.log(planet.rigidBody?.current?.mass())
            fabricSystem(planet, { dt })
        }
    })
}

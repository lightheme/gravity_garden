import { RapierRigidBody } from '@react-three/rapier'
import { PlanetProps } from '../../entities/Planet/Planet.types'
import { sign } from '../../utils/math'

export interface GravityConfig {
    dt: number
    G: number
    maxForce: number
}

function applyGravity(
    force: { x: number; y: number },
    iRigidBody: RapierRigidBody,
    jRigidBody: RapierRigidBody,
    config: GravityConfig
) {
    const { dt, G, maxForce } = config

    const xForce =
        sign(force.x) * Math.min(Math.abs(force.x) * dt * G, maxForce)
    const zForce =
        sign(force.y) * Math.min(Math.abs(force.y) * dt * G, maxForce)

    iRigidBody.applyImpulse(
        {
            x: xForce,
            y: 0,
            z: zForce
        },
        true
    )

    jRigidBody.applyImpulse(
        {
            x: -xForce,
            y: 0,
            z: -zForce
        },
        true
    )
}

export default function gravitySystem(
    spheres: PlanetProps[],
    config: GravityConfig
) {
    const length = spheres.length

    for (let i = 0; i < length; i++) {
        const iSphere = spheres[i]
        if (!iSphere || !iSphere.rigidBody || !iSphere.rigidBody.current)
            continue
        const iRigidBody = iSphere.rigidBody.current
        const iPoint = iRigidBody.translation()
        const iMass = iRigidBody.mass()

        //const force = { x: 0, y: 0 }
        for (let j = i + 1; j < length; j++) {
            const jSphere = spheres[j]
            if (!jSphere || !jSphere.rigidBody || !jSphere.rigidBody.current)
                continue
            const jRigidBody = jSphere.rigidBody.current
            const jPoint = jRigidBody.translation()
            const jMass = jRigidBody.mass()

            const dx = jPoint.x - iPoint.x
            const dy = jPoint.z - iPoint.z
            const distanceSq = dx * dx + dy * dy
            const inv = 1 / (distanceSq * Math.sqrt(distanceSq) + 0.01)

            //force.x += dx * iMass * jMass * inv
            //force.y += dy * iMass * jMass * inv
            const force = {
                x: dx * iMass * jMass * inv,
                y: dy * iMass * jMass * inv
            }

            applyGravity(force, iRigidBody, jRigidBody, config)
        }
    }
}

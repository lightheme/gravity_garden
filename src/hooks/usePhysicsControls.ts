import { useControls } from 'leva'
import { useSceneStore } from '../scene/useSceneStore'
import { useEffect } from 'react'

export interface PhysicsControls {
    gravityEnabled: boolean
    gravityConstant: number
    damping: number
    maxForce: number
    minVelocity: number
    uSphereCount: number
}

export function usePhysicsControls() {
    const addPlanet = useSceneStore((s) => s.addPlanet)

    const {
        gravityEnabled,
        gravityConstant,
        damping,
        maxForce,
        minVelocity,
        uSphereCount
    } = useControls('Physics', {
        gravityEnabled: true,
        gravityConstant: { value: 0.1, min: 0, max: 50, step: 0.001 },
        damping: { value: 0.98, min: 0.8, max: 1 },
        maxForce: { value: 100, min: 10, max: 1000 },
        minVelocity: { value: 0.001, min: 0, max: 0.1 },
        uSphereCount: {
            value: 1,
            min: 0,
            max: 8,
            step: 1
        }
    })

    useEffect(() => {
        if (uSphereCount === 1) return
        const radius = Math.random() + 0.2
        addPlanet({
            id: uSphereCount - 1,
            mesh: { current: null },
            rigidBody: { current: null },
            radius,
            mass: 4 * Math.pow(radius, 3),
            position: [(Math.random() - 0.5) * 8, 2, (Math.random() - 0.5) * 8],
            color: `hsl(${Math.random() * 360}, 100%, 75%)`
        })
    }, [uSphereCount])

    return {
        gravityEnabled,
        gravityConstant,
        damping,
        maxForce,
        minVelocity,
        uSphereCount
    }
}

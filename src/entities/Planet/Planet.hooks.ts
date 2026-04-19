import { useRef, useEffect } from 'react'
import { useSceneStore } from '../../scene/useSceneStore'
import type { PlanetProps } from './Planet.types'

export function usePlanet(props: PlanetProps) {
    const addPlanet = useSceneStore((s) => s.addPlanet)

    const rigidBody = useRef(null)
    const mesh = useRef(null)

    useEffect(() => {
        addPlanet({
            id: props.id,
            rigidBody,
            mesh,
            mass: props.mass,
            radius: props.radius,
            position: props.position,
            color: props.color
        })
    }, [])

    return {
        rigidBody,
        mesh
    }
}

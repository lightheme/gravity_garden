import { OrbitControls } from '@react-three/drei'
import { Physics } from '@react-three/rapier'
import SpatialFabric from './SpatialFabric'
import { usePhysicsControls } from '../hooks/usePhysicsControls'
import { useSceneStore } from './useSceneStore'
import Planet from '../entities/Planet/Planet'
import { usePlanet } from '../entities/Planet/Planet.hooks'
import { PlanetProps } from '../entities/Planet/Planet.types'
import { useRef, useState } from 'react'
import { Mesh } from 'three'
import PhysicsSystem from '../entities/PhysicsSystem/PhysicsSystem'
import useScreenTrack from '../hooks/useScreenTrack.hooks'

export default function Experience({ paused }: { paused: boolean }) {
    useScreenTrack()
    const controls = usePhysicsControls()
    const fabric = useRef<Mesh>(null)

    const radius = Math.random() + 0.2
    const planetProps: PlanetProps = {
        id: 0,
        radius,
        mass: 50,
        position: [(Math.random() - 0.5) * 8, 5, (Math.random() - 0.5) * 8],
        color: `hsl(${Math.random() * 360}, 100%, 75%)`
    }
    usePlanet(planetProps)

    const planets = useSceneStore((s) => s.planets)
    return (
        <>
            <OrbitControls makeDefault enabled={!paused} />
            <color args={['#0d0d0c']} attach="background" />
            <Physics gravity={[0, -9.8, 0]} paused={paused}>
                <PhysicsSystem
                    planets={planets}
                    controls={controls}
                    fabric={fabric}
                    paused={paused}
                />
                <SpatialFabric ref={fabric} />
                {planets.map((planet) => (
                    <Planet id={planet.id} key={planet.id} />
                ))}
            </Physics>
        </>
    )
}

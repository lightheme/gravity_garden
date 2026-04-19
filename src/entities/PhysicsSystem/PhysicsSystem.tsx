import { Ref } from 'react'
import usePhysicsFrame from '../../hooks/usePhysicsFrame'
import { PlanetProps } from '../Planet/Planet.types'
import { Mesh } from 'three'
import { PhysicsControls } from '../../hooks/usePhysicsControls'

export default function PhysicsSystem({
    planets,
    controls,
    fabric,
    paused
}: {
    planets: PlanetProps[]
    controls: PhysicsControls
    fabric: Ref<Mesh>
    paused: boolean
}) {
    usePhysicsFrame(planets, controls, fabric, paused)
    return null
}

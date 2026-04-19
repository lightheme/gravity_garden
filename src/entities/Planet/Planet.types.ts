import type { MeshRef, RigidBodyRef, Vec3List } from '../../types/common'

export interface PlanetProps {
    id: number
    radius: number
    mass: number
    position: Vec3List
    color: string
    rigidBody?: RigidBodyRef
    mesh?: MeshRef
}

import type {
    Vec4,
    Vec3List,
    RigidBodyRef,
    MeshRef,
    Vec3,
    Vec2
} from './common'

/** Сфера (сущность) в runtime: связывает React, Rapier и физику */
export type SphereEntity = {
    id: number
    rigidBody: RigidBodyRef
    mesh?: MeshRef
    position: Vec3List
    radius: number
    mass: number
    color: string
}

/** Настройки физики (можно взять под leva) */
export type PhysicsConfig = {
    gravityConstant: number
    damping: number
    maxForce: number
    minVelocity: number
    gravityEnabled: boolean
}

/** Контекст, передаваемый во все системы */
export type PhysicsContext = {
    dt: number // дельта времени
    spheres: SphereEntity[] // все сферы (runtime)
    sampler: FabricSampler
    config: PhysicsConfig
}

export type Num = number

/** Tuple для позиции/расстановки в React-подобном стиле */
export type Vec3List = [Num, Num, Num]

/** Объектный вектор для физических величин (силы, скорость) */

export type Vec2 = { x: Num; y: Num }
export type Vec3 = { x: Num; y: Num; z: Num }
export type Vec4 = { x: Num; y: Num; z: Num; w: Num }

/** Универсальный тип ref для React и Rapier объектов */
export type Ref<T> = { current: T | null }

/** Типы Rapier и Three */
import type { RapierRigidBody } from '@react-three/rapier'
import type * as THREE from 'three'
export type RigidBodyRef = Ref<RapierRigidBody | null>
export type MeshRef = Ref<THREE.Mesh | null>

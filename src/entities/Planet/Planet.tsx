import { useThree, ThreeEvent } from '@react-three/fiber'
import { useSceneStore } from '../../scene/useSceneStore'
import DraggableRigidBody, {
    DraggableRigidBodyProps,
    DraggableRigidBodyRef
} from '../DraggableRigidBody/DraggableRigidBody'
import { useRef } from 'react'
import { Vector3 } from 'three'
import { BallCollider } from '@react-three/rapier'

const draggableRigidBodyProps: Omit<
    DraggableRigidBodyProps,
    'visibleMesh' | 'radius' | 'position' | 'mass'
> = {
    rigidBodyProps: {
        gravityScale: 3.5,
        linearDamping: 5,
        angularDamping: 0.2
    },
    dragControlsProps: {
        preventOverlap: true
    }
}

export default function Planet(props: { id: number }) {
    const planet = useSceneStore((s) => s.findPlanet)(props.id)
    if (!planet) return <></>
    const { rigidBody, mesh, position, radius, color, mass } = planet

    const { camera, size } = useThree()
    const selectPlanet = useSceneStore((s) => s.selectPlanet)

    const setRef = (instance: DraggableRigidBodyRef) => {
        if (!instance) return

        const rb = instance.getRigidBody()
        const m = instance.getVisibleMesh()

        if (rb) rigidBody.current = rb
        if (m && mesh) mesh.current = m
    }

    const down = useRef<Vector3 | null>(null)

    const click = (e: ThreeEvent<PointerEvent>) => {
        if (!mesh) return
        e.stopPropagation()
        const v = e.point.clone().project(camera)
        const x = (v.x * 0.5 + 0.5) * size.width
        const y = (-v.y * 0.5 + 0.5) * size.height
        selectPlanet(props.id, mesh, x, y)
    }

    const onPointerDown = (e: ThreeEvent<PointerEvent>) => {
        down.current = e.point.clone()
    }

    const onPointerUp = (e: ThreeEvent<PointerEvent>) => {
        if (!down.current) return

        const d = down.current.distanceTo(e.point)

        down.current = null

        if (d < 0.05) {
            click(e)
        }
    }

    return (
        <DraggableRigidBody
            ref={setRef}
            position={position}
            mass={mass}
            radius={radius}
            {...draggableRigidBodyProps}
            enableSpringJoint
            visibleMesh={
                <mesh onPointerUp={onPointerUp} onPointerDown={onPointerDown}>
                    <sphereGeometry args={[radius, 32, 16]} />
                    <meshBasicMaterial visible={true} color={color} />
                </mesh>
            }
        />
    )
}

import { useFrame, useThree } from '@react-three/fiber'
import { useSceneStore } from '../scene/useSceneStore'
import { Vector3 } from 'three'

export default function useScreenTrack() {
    const { camera, size } = useThree()

    useFrame(() => {
        const state = useSceneStore.getState()
        const ref = state.selectedRef?.current

        if (!ref) return

        const v = ref.getWorldPosition(new Vector3())
        v.project(camera)

        state.screenPos.current.x = (v.x * 0.5 + 0.5) * size.width
        state.screenPos.current.y = (-v.y * 0.5 + 0.5) * size.height
    })
}

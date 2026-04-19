import { Canvas } from '@react-three/fiber'
import Experience from '../scene/Experience'
import Interface from '../entities/Interface/Interface'
import { useSceneStore } from '../scene/useSceneStore'

const cameraProps = {
    fov: 45,
    near: 0.1,
    far: 2000,
    position: [-3, 1.5, 4] as [number, number, number]
}

export default function App() {
    const paused = useSceneStore((s) => s.paused)

    return (
        <>
            <Canvas camera={cameraProps}>
                <Experience paused={paused} />
            </Canvas>
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    pointerEvents: 'none',
                    zIndex: 10
                }}
            >
                <Interface />
            </div>
        </>
    )
}

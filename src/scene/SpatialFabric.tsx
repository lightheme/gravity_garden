import spatialFabricVertexShader from '../shaders/spatialFabric/vertex.glsl'
import holographicFragmentShader from '../shaders/holographic/fragment.glsl'
import * as THREE from 'three'
import { forwardRef, useMemo } from 'react'
import { Vec4 } from '../types/common'

export interface fabricUniforms {
    uSpherePositions: {
        value: Vec4[]
    }
    uTime: { value: number }
    uSphereCount: { value: number }
    uColor?: { value: THREE.Color }
}

const SpatialFabric = forwardRef<THREE.Mesh>((_, ref) => {
    const material = useMemo(
        () =>
            new THREE.ShaderMaterial({
                uniforms: {
                    uSpherePositions: {
                        value: Array.from(
                            { length: 8 },
                            () => new THREE.Vector3(0, 0, 2)
                        )
                    },
                    uSphereProps: {
                        value: Array.from(
                            { length: 8 },
                            () => new THREE.Vector2(0.5, 1)
                        )
                    },
                    uGravity: new THREE.Uniform(0.1),
                    uTime: new THREE.Uniform(0),
                    uColor: new THREE.Uniform(new THREE.Color('#70c1ff')),
                    uSphereCount: { value: 0 }
                },
                vertexShader: spatialFabricVertexShader,
                fragmentShader: holographicFragmentShader,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
                transparent: true,
                side: THREE.DoubleSide,
                wireframe: false
            }),
        []
    )

    return (
        <mesh
            position={[0, 0, 0]}
            rotation={[-0.5 * Math.PI, 0, 0]}
            material={material}
            ref={ref}
        >
            <planeGeometry args={[40, 40, 256, 256]} />
        </mesh>
    )
})

export default SpatialFabric

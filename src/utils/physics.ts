import { Vec2, Vec3 } from '../types/common'

export function sampleDeformZ(
    px: number,
    py: number,
    spherePosition: Vec3[],
    sphereProps: Vec2[],
    count: number,
    excludeIdx = -1,
    gravity = 0.1
) {
    const eps = 1e-6
    let offset = 0
    for (let i = 0; i < count; i++) {
        if (i === excludeIdx) continue
        const sPos = spherePosition[i]
        const { y: mass } = sphereProps[i]

        const length = Math.sqrt(
            Math.pow(sPos.x - px, 2) + Math.pow(sPos.y - py, 2)
        )
        if (length < eps) continue

        offset -= (gravity * mass) / length
    }

    return offset
}

import type { Vec3, Vec3List } from '../types/common'

export const vec3 = (x = 0, y = 0, z = 0): Vec3 => ({ x, y, z })

export const add = (a: Vec3, b: Vec3): Vec3 => ({
    x: a.x + b.x,
    y: a.y + b.y,
    z: a.z + b.z
})

export const subList = (a: Vec3List, b: Vec3List): Vec3 => ({
    x: a[0] - b[0],
    y: a[1] - b[1],
    z: a[2] - b[2]
})

export const length = (v: Vec3): number =>
    Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z)

export const normalize = (v: Vec3): Vec3 => {
    const len = length(v)
    if (len === 0) return vec3()
    return {
        x: v.x / len,
        y: v.y / len,
        z: v.z / len
    }
}

export const scale = (v: Vec3, s: number): Vec3 => ({
    x: v.x * s,
    y: v.y * s,
    z: v.z * s
})

export const sign = (num: number) => (num >= 0 ? 1 : -1)

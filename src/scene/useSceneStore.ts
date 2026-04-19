import { create } from 'zustand'
import type { SphereEntity } from '../types/physics'
import { MeshRef } from '../types/common'
import { RefObject } from 'react'

type SceneState = {
    planets: SphereEntity[]
    paused: boolean

    selectedId: number | null
    selectedRef: MeshRef | null
    screenPos: RefObject<{ x: number; y: number }>

    addPlanet: (p: SphereEntity) => void
    findPlanet: (id: number) => SphereEntity | undefined
    setPaused: (paused: boolean) => void

    selectPlanet: (id: number, ref: MeshRef, x: number, y: number) => void
    editPlanet: (id: number, patch: Partial<SphereEntity>) => void
    deselectPlanet: () => void
}

export const useSceneStore = create<SceneState>((set, get) => ({
    planets: [],
    paused: false,

    selectedId: null,
    selectedRef: null,
    screenPos: { current: { x: 0, y: 0 } },

    addPlanet: (p) =>
        set((s) => ({
            planets: [...s.planets, p]
            /* обновить стор планеты */
        })),

    findPlanet: (id) => get().planets.find((p) => p.id === id),
    editPlanet: (id, patch) =>
        set((state) => ({
            planets: state.planets.map((p) =>
                p.id === id ? { ...p, ...patch } : p
            )
        })),
    setPaused: (paused) => set({ paused }),

    selectPlanet: (id, ref, x, y) => {
        if (id !== get().selectedId) {
            set({
                selectedId: id,
                selectedRef: ref,
                screenPos: { current: { x, y } }
            })
        } else {
            get().deselectPlanet()
        }
    },
    deselectPlanet: () => set({ selectedId: null })
}))

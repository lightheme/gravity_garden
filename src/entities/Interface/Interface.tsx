import { useSceneStore } from '../../scene/useSceneStore'
import PlayPauseButton from './PlayPauseButton'
import { SphereInspector } from './SpherePanel'

export default function Interface() {
    const selectedId = useSceneStore((s) => s.selectedId)
    const editPlanet = useSceneStore((s) => s.editPlanet)
    const planet = useSceneStore((s) => s.findPlanet(s.selectedId ?? -1))

    return (
        <>
            <div
                style={{
                    position: 'absolute',
                    bottom: '32px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    pointerEvents: 'auto' // ← без этого клики заблокированы родителем
                }}
            >
                <PlayPauseButton />
            </div>
            {planet && (
                <SphereInspector
                    radius={planet.radius}
                    mass={planet.mass}
                    isOpen={selectedId !== null}
                    onClose={() => useSceneStore.getState().deselectPlanet()}
                    onUpdate={(props) => {
                        editPlanet(planet.id, props)
                    }}
                />
            )}
        </>
    )
}

import { useEffect, useRef, useState, useCallback, RefObject } from 'react'
import { useSceneStore } from '../../scene/useSceneStore'

const DIAG_DX = 65
const DIAG_DY = 52
const HORIZ_LEN = 85
const PANEL_W = 210
const MARGIN = 8

const SI = {
    bgSurface: 'var(--si-bg-surface,  #171716)',
    bgElevated: 'var(--si-bg-elevated, #1e1e1c)',
    bgInput: 'var(--si-bg-input,    #252523)',
    border: 'var(--si-border, rgba(255,255,255,0.07))',
    textPrimary: 'var(--si-text-primary,   #e8e6e1)',
    textMuted: 'var(--si-text-secondary, #888780)',
    accent: 'var(--si-accent,     #7F77DD)',
    accentDim: 'var(--si-accent-dim, #534AB7)',
    accentDeep: '#3C3489',
    radius: 'var(--si-radius-lg,  14px)',
    font: "var(--si-font, 'JetBrains Mono', monospace)"
}

const CANVAS_COLORS = {
    line: '#7F77DD',
    dotMid: '#534AB7',
    dotEnd: '#3C3489',
    lineWeak: 'rgba(127,119,221,0.3)',
    anchor: '#7F77DD'
}

interface SpringState {
    x: number
    y: number
    vx: number
    vy: number
}

function makeSpring(x = 0, y = 0): SpringState {
    return { x, y, vx: 0, vy: 0 }
}

function stepSpring(
    s: SpringState,
    tx: number,
    ty: number,
    k: number,
    d: number
) {
    s.vx = s.vx * d + (tx - s.x) * k
    s.vy = s.vy * d + (ty - s.y) * k
    s.x += s.vx
    s.y += s.vy
}

export interface SphereInspectorProps {
    radius: number
    mass: number
    isOpen: boolean
    onClose: () => void
    onUpdate: (p: {
        radius?: number
        mass?: number
        restitution?: number
    }) => void
}

export function SphereInspector({
    radius: initRadius,
    mass: initMass,
    isOpen,
    onClose,
    onUpdate
}: SphereInspectorProps) {
    const [radius, setRadius] = useState(initRadius)
    const [mass, setMass] = useState(initMass)
    const [progress, setProgress] = useState(0)

    const rafRef = useRef<number>(0)
    const dirRef = useRef<number>(0)
    const cvRef = useRef<HTMLCanvasElement>(null)
    const panelRef = useRef<HTMLDivElement>(null)
    const titleRef = useRef<HTMLDivElement>(null)

    const s0 = useRef(makeSpring())
    const s1 = useRef(makeSpring())
    const s2 = useRef(makeSpring())
    const dirSpring = useRef({ dx: 1, dy: 1 })
    const animRef = useRef<number>(0)

    // открытие/закрытие
    const animate = useCallback((dir: number) => {
        cancelAnimationFrame(rafRef.current)
        dirRef.current = dir
        const step = () => {
            setProgress((prev) => {
                const next = Math.max(
                    0,
                    Math.min(1, prev + 0.028 * dirRef.current)
                )
                if (next > 0 && next < 1)
                    rafRef.current = requestAnimationFrame(step)
                return next
            })
        }
        rafRef.current = requestAnimationFrame(step)
    }, [])

    useEffect(() => {
        animate(isOpen ? 1 : -1)
    }, [isOpen])
    useEffect(() => {
        setRadius(initRadius)
    }, [initRadius])
    useEffect(() => {
        setMass(initMass)
    }, [initMass])

    // spring loop — только когда открыт
    useEffect(() => {
        if (progress <= 0) return
        let screenPosRef = useSceneStore.getState().screenPos
        let screenX = screenPosRef.current.x
        let screenY = screenPosRef.current.y
        // инициализируем пружины на позицию шара
        if (s0.current.x === 0 && s0.current.y === 0) {
            s0.current = makeSpring(screenX, screenY)
            s1.current = makeSpring(screenX, screenY)
            s2.current = makeSpring(screenX, screenY)
        }

        function loop() {
            screenPosRef = useSceneStore.getState().screenPos
            screenX = screenPosRef.current.x
            screenY = screenPosRef.current.y
            const win = { w: window.innerWidth, h: window.innerHeight }
            const dx = screenX < win.w / 2 ? 1 : -1
            const dy = screenY < win.h / 2 ? 1 : -1
            dirSpring.current = { dx, dy }

            // s0 — корень, тянется к шару
            stepSpring(s0.current, screenX, screenY, 0.18, 0.72)

            // s1 — излом, тянется к концу диагонали от s0
            const t1x = s0.current.x + DIAG_DX * dx
            const t1y = s0.current.y + DIAG_DY * dy
            stepSpring(s1.current, t1x, t1y, 0.09, 0.7)

            // s2 — конец, тянется к горизонтали от s1
            const t2x = s1.current.x + HORIZ_LEN * dx
            const t2y = s1.current.y
            stepSpring(s2.current, t2x, t2y, 0.06, 0.68)

            // позиция панели — s2 попадает в середину тайтла
            const titleH = titleRef.current?.offsetHeight ?? 34
            const panelH = panelRef.current?.offsetHeight ?? 160

            let rawPx = dx > 0 ? s2.current.x + 6 : s2.current.x - PANEL_W - 6
            let rawPy = s2.current.y - titleH / 2

            // зажимаем панель внутри экрана
            const px = Math.max(
                MARGIN,
                Math.min(win.w - PANEL_W - MARGIN, rawPx)
            )
            const py = Math.max(
                MARGIN,
                Math.min(win.h - panelH - MARGIN, rawPy)
            )

            if (panelRef.current) {
                panelRef.current.style.left = px + 'px'
                panelRef.current.style.top = py + 'px'
            }

            // якорь — середина тайтла с учётом зажима
            const anchorX = px + PANEL_W / 2
            const anchorY = py + titleH / 2

            // рисуем линии
            const canvas = cvRef.current
            if (!canvas) {
                animRef.current = requestAnimationFrame(loop)
                return
            }
            canvas.width = win.w
            canvas.height = win.h
            const c = canvas.getContext('2d')!
            c.clearRect(0, 0, win.w, win.h)

            const alpha = Math.min(1, progress * 3)
            c.globalAlpha = alpha

            c.strokeStyle = CANVAS_COLORS.line
            c.lineWidth = 1.5
            c.lineCap = 'round'

            // s0 → s1
            c.beginPath()
            c.moveTo(s0.current.x, s0.current.y)
            c.lineTo(s1.current.x, s1.current.y)
            c.stroke()

            c.beginPath()
            c.arc(s1.current.x, s1.current.y, 3, 0, Math.PI * 2)
            c.fillStyle = CANVAS_COLORS.dotMid
            c.fill()

            // s1 → s2
            c.beginPath()
            c.moveTo(s1.current.x, s1.current.y)
            c.lineTo(s2.current.x, s2.current.y)
            c.stroke()

            c.beginPath()
            c.arc(s2.current.x, s2.current.y, 4, 0, Math.PI * 2)
            c.fillStyle = CANVAS_COLORS.dotEnd
            c.fill()

            // s2 → якорь тайтла (компенсация зажима)
            c.beginPath()
            c.moveTo(s2.current.x, s2.current.y)
            c.lineTo(anchorX, anchorY)
            c.strokeStyle = CANVAS_COLORS.lineWeak
            c.lineWidth = 1
            c.stroke()

            c.beginPath()
            c.arc(anchorX, anchorY, 3, 0, Math.PI * 2)
            c.fillStyle = CANVAS_COLORS.anchor
            c.fill()

            c.globalAlpha = 1
            animRef.current = requestAnimationFrame(loop)
        }

        animRef.current = requestAnimationFrame(loop)
        return () => cancelAnimationFrame(animRef.current)
    }, [progress, screenX, screenY])

    if (progress <= 0) return null

    const easeOut = (t: number) => 1 - (1 - t) * (1 - t)
    const ep = easeOut(Math.min(1, progress * 1.4))

    const fields = [
        {
            label: 'radius',
            value: radius,
            min: 0.1,
            max: 5,
            step: 0.1,
            id: 'r',
            onChange: (v: number) => {
                setRadius(v)
                onUpdate({ radius: v })
            }
        },
        {
            label: 'mass',
            value: mass,
            min: 0.1,
            max: 100,
            step: 0.1,
            id: 'm',
            onChange: (v: number) => {
                setMass(v)
                onUpdate({ mass: v })
            }
        }
    ]

    return (
        <>
            {/* canvas на весь экран для линий */}
            <canvas
                ref={cvRef}
                style={{
                    position: 'fixed',
                    inset: 0,
                    pointerEvents: 'none',
                    zIndex: 99
                }}
            />

            {/* панель */}
            <div
                ref={panelRef}
                style={{
                    position: 'fixed',
                    width: PANEL_W,
                    background: SI.bgSurface,
                    border: `0.5px solid ${SI.border}`,
                    borderRadius: SI.radius,
                    overflow: 'hidden',
                    opacity: Math.min(1, ep * 1.5),
                    transform: `scale(${0.85 + 0.15 * ep})`,
                    transformOrigin: 'left top',
                    pointerEvents: ep > 0.8 ? 'all' : 'none',
                    fontFamily: SI.font,
                    zIndex: 100
                }}
            >
                {/* тайтл — якорь точки */}
                <div
                    ref={titleRef}
                    style={{
                        padding: '10px 14px',
                        borderBottom: `0.5px solid ${SI.border}`,
                        background: SI.bgElevated,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                    }}
                >
                    <span
                        style={{
                            fontSize: 10,
                            color: SI.textMuted,
                            letterSpacing: '.1em',
                            textTransform: 'uppercase'
                        }}
                    >
                        sphere props
                    </span>
                    <button
                        onClick={() => {
                            animate(-1)
                            onClose()
                        }}
                        style={{
                            width: 18,
                            height: 18,
                            borderRadius: '50%',
                            background: SI.bgInput,
                            border: `0.5px solid ${SI.border}`,
                            cursor: 'pointer',
                            fontSize: 10,
                            color: SI.textMuted,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        ✕
                    </button>
                </div>

                <div
                    style={{
                        padding: 14,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 14
                    }}
                >
                    {fields.map((f) => (
                        <div
                            key={f.id}
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 5
                            }}
                        >
                            <div
                                style={{
                                    fontSize: 10,
                                    color: SI.textMuted,
                                    display: 'flex',
                                    justifyContent: 'space-between'
                                }}
                            >
                                <span>{f.label}</span>
                                <span
                                    style={{
                                        fontSize: 13,
                                        fontWeight: 500,
                                        color: SI.textPrimary
                                    }}
                                >
                                    {f.value.toFixed(2)}
                                </span>
                            </div>
                            <input
                                type="range"
                                min={f.min}
                                max={f.max}
                                step={f.step}
                                value={f.value}
                                onChange={(e) =>
                                    f.onChange(parseFloat(e.target.value))
                                }
                                style={{
                                    width: '100%',
                                    accentColor: SI.accent
                                }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

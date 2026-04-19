import { type MouseEvent } from 'react'
import { useSceneStore } from '../../scene/useSceneStore'

const PlayPauseButton = () => {
    const paused = useSceneStore((s) => s.paused)
    const setPaused = useSceneStore((s) => s.setPaused)
    const handleClick = (e: MouseEvent<HTMLButtonElement>): void => {
        const btn = e.currentTarget
        const rect = btn.getBoundingClientRect()
        const ripple = document.createElement('span')
        const size = Math.max(rect.width, rect.height)

        ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${e.clientX - rect.left - size / 2}px;
      top: ${e.clientY - rect.top - size / 2}px;
      border-radius: 50%;
      background: rgba(255,255,255,0.12);
      transform: scale(0);
      animation: ppb-ripple 0.5s ease-out forwards;
      pointer-events: none;
    `

        btn.appendChild(ripple)
        setTimeout(() => ripple.remove(), 500)
        setPaused(!paused)
    }

    return (
        <button
            onClick={handleClick}
            style={buttonStyle}
            aria-label={paused ? 'Play' : 'Pause'}
            className="ppb-btn"
        >
            <span style={glassLayerStyle} />
            <span style={iconWrapStyle}>
                {paused ? <PlayIcon /> : <PauseIcon />}
            </span>
            <style>{css}</style>
        </button>
    )
}

const PlayIcon = () => (
    <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
    >
        <path
            d="M7 4.5L20 12L7 19.5V4.5Z"
            fill="rgba(255,255,255,0.92)"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="0.5"
            strokeLinejoin="round"
        />
    </svg>
)

const PauseIcon = () => (
    <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
    >
        <rect
            x="5"
            y="4"
            width="4.5"
            height="16"
            rx="1.5"
            fill="rgba(255,255,255,0.92)"
        />
        <rect
            x="14.5"
            y="4"
            width="4.5"
            height="16"
            rx="1.5"
            fill="rgba(255,255,255,0.92)"
        />
    </svg>
)

const buttonStyle: React.CSSProperties = {
    position: 'relative',
    width: '56px',
    height: '56px',
    borderRadius: '16px',
    border: '1px solid rgba(255,255,255,0.12)',
    background: 'rgba(20, 20, 25, 0.65)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    transition:
        'transform 0.15s ease, border-color 0.2s ease, background 0.2s ease',
    outline: 'none',
    boxShadow:
        '0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)'
}

const glassLayerStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    borderRadius: '16px',
    background:
        'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 60%)',
    pointerEvents: 'none'
}

const iconWrapStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    zIndex: 1
}

const css = `
  @keyframes ppb-ripple {
    to { transform: scale(2.8); opacity: 0; }
  }
  .ppb-btn:hover {
    background: rgba(30, 30, 38, 0.8) !important;
    border-color: rgba(255,255,255,0.22) !important;
    transform: scale(1.05);
  }
  .ppb-btn:active {
    transform: scale(0.94);
  }
`

export default PlayPauseButton

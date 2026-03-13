import { useEffect, useRef } from 'react'
import { DIMENSIONS } from '../utils/constants'

export default function DimensionShift({ dimIndex }) {
  const prev = useRef(dimIndex)
  const ref = useRef(null)

  useEffect(() => {
    if (prev.current === dimIndex || !ref.current) return
    prev.current = dimIndex

    const el = ref.current
    el.style.opacity = '1'
    el.style.transform = 'translateY(0)'

    setTimeout(() => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(-20px)'
    }, 1800)
  }, [dimIndex])

  return (
    <div
      ref={ref}
      style={{
        position: 'fixed',
        bottom: 40,
        left: '50%',
        transform: 'translateX(-50%) translateY(20px)',
        opacity: 0,
        transition: 'all 0.8s cubic-bezier(.16,1,.3,1)',
        fontFamily: "'Courier New', monospace",
        fontSize: 10,
        letterSpacing: '0.5em',
        color: 'rgba(255,255,255,0.3)',
        textTransform: 'uppercase',
        pointerEvents: 'none',
        zIndex: 20,
      }}
    >
      dimension {dimIndex + 1} — {DIMENSIONS[dimIndex].name}
    </div>
  )
}
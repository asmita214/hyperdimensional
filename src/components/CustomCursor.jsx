import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dot = useRef(null)
  const ring1 = useRef(null)
  const ring2 = useRef(null)
  const ring3 = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const delayed1 = useRef({ x: 0, y: 0 })
  const delayed2 = useRef({ x: 0, y: 0 })
  const delayed3 = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const move = e => { pos.current = { x: e.clientX, y: e.clientY } }
    window.addEventListener('mousemove', move)

    let raf
    function animate() {
      const { x, y } = pos.current

      if (dot.current) {
        dot.current.style.left = x + 'px'
        dot.current.style.top = y + 'px'
      }

      delayed1.current.x += (x - delayed1.current.x) * 0.18
      delayed1.current.y += (y - delayed1.current.y) * 0.18
      if (ring1.current) {
        ring1.current.style.left = delayed1.current.x + 'px'
        ring1.current.style.top = delayed1.current.y + 'px'
      }

      delayed2.current.x += (x - delayed2.current.x) * 0.1
      delayed2.current.y += (y - delayed2.current.y) * 0.1
      if (ring2.current) {
        ring2.current.style.left = delayed2.current.x + 'px'
        ring2.current.style.top = delayed2.current.y + 'px'
      }

      delayed3.current.x += (x - delayed3.current.x) * 0.05
      delayed3.current.y += (y - delayed3.current.y) * 0.05
      if (ring3.current) {
        ring3.current.style.left = delayed3.current.x + 'px'
        ring3.current.style.top = delayed3.current.y + 'px'
      }

      raf = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  const base = {
    position: 'fixed',
    borderRadius: '50%',
    pointerEvents: 'none',
    transform: 'translate(-50%, -50%)',
    zIndex: 9999,
  }

  return (
    <>
      <div ref={dot} style={{ ...base, width: 8, height: 8, background: '#fff', mixBlendMode: 'difference' }} />
      <div ref={ring1} style={{ ...base, width: 40, height: 40, border: '1px solid rgba(255,255,255,0.4)', mixBlendMode: 'difference' }} />
      <div ref={ring2} style={{ ...base, width: 80, height: 80, border: '0.5px solid rgba(255,255,255,0.15)' }} />
      <div ref={ring3} style={{ ...base, width: 140, height: 140, border: '0.5px solid rgba(255,255,255,0.05)' }} />
    </>
  )
}
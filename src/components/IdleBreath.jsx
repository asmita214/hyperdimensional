import { useEffect, useRef } from 'react'

export default function IdleBreath({ isIdle, W, H }) {
  const ref = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    canvas.width = W
    canvas.height = H

    if (!isIdle) {
      ctx.clearRect(0, 0, W, H)
      cancelAnimationFrame(rafRef.current)
      return
    }

    let t = 0
    const animate = () => {
      ctx.clearRect(0, 0, W, H)
      const beat = Math.sin(t * 0.025)
      const alpha = Math.max(0, beat) * 0.12
      const radius = 300 + beat * 80

      const grad = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, radius)
      grad.addColorStop(0, `rgba(100,0,255,${alpha})`)
      grad.addColorStop(0.5, `rgba(0,100,255,${alpha * 0.5})`)
      grad.addColorStop(1, `rgba(0,0,0,0)`)
      ctx.beginPath()
      ctx.arc(W / 2, H / 2, radius, 0, Math.PI * 2)
      ctx.fillStyle = grad
      ctx.fill()

      ctx.beginPath()
      ctx.arc(W / 2, H / 2, radius * 0.3, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(255,255,255,${alpha * 0.8})`
      ctx.lineWidth = 0.5
      ctx.stroke()

      t++
      rafRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => cancelAnimationFrame(rafRef.current)
  }, [isIdle, W, H])

  return (
    <canvas
      ref={ref}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 4, opacity: isIdle ? 1 : 0, transition: 'opacity 1.5s ease' }}
    />
  )
}
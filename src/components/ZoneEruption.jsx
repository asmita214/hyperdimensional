import { useEffect, useRef } from 'react'
import { hslString, randomBetween } from '../utils/mathHelpers'

export default function ZoneEruption({ zone, W, H }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!zone || !ref.current) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    canvas.width = W
    canvas.height = H

    const cx = zone.x * W
    const cy = zone.y * H
    let t = 0

    const particles = Array.from({ length: 80 }, () => {
      const angle = Math.random() * Math.PI * 2
      const speed = randomBetween(1, 6)
      return {
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: randomBetween(0.008, 0.02),
        r: randomBetween(1, 5),
        hue: randomBetween(0, 360),
      }
    })

    let raf
    const animate = () => {
      ctx.clearRect(0, 0, W, H)

      const radius = 40 + Math.sin(t * 0.1) * 20
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 3)
      grad.addColorStop(0, `rgba(255,255,255,0.08)`)
      grad.addColorStop(1, `rgba(0,0,0,0)`)
      ctx.beginPath()
      ctx.arc(cx, cy, radius * 3, 0, Math.PI * 2)
      ctx.fillStyle = grad
      ctx.fill()

      for (let ring = 0; ring < 4; ring++) {
        const rr = radius * (1 + ring * 0.4)
        ctx.beginPath()
        ctx.arc(cx, cy, rr, 0, Math.PI * 2)
        ctx.strokeStyle = hslString((t * 3 + ring * 40) % 360, 100, 65, 0.3 - ring * 0.06)
        ctx.lineWidth = 1
        ctx.stroke()
      }

      particles.forEach(p => {
        if (p.life <= 0) { p.x = cx; p.y = cy; p.life = 1; return }
        p.x += p.vx; p.y += p.vy
        p.vx *= 0.97; p.vy *= 0.97
        p.life -= p.decay
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2)
        ctx.fillStyle = hslString(p.hue, 100, 70, p.life * 0.8)
        ctx.fill()
      })

      t++
      raf = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(raf)
      ctx.clearRect(0, 0, W, H)
    }
  }, [zone, W, H])

  return (
    <canvas
      ref={ref}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 5 }}
    />
  )
}
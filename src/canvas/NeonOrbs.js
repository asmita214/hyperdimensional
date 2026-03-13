import { ORBS } from '../utils/constants'
import { hslString } from '../utils/mathHelpers'

export function createOrbs(W, H) {
  return Array.from({ length: ORBS.count }, (_, i) => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * ORBS.speed,
    vy: (Math.random() - 0.5) * ORBS.speed,
    r: ORBS.minRadius + Math.random() * (ORBS.maxRadius - ORBS.minRadius),
    hue: i * (360 / ORBS.count),
    pulse: Math.random() * Math.PI * 2,
  }))
}

export function drawOrbs(ctx, orbs, W, H, t, isIdle, CX, CY) {
  orbs.forEach(o => {
    o.pulse += 0.03

    if (isIdle) {
      o.x += (CX - o.x) * 0.003
      o.y += (CY - o.y) * 0.003
    } else {
      o.x += o.vx
      o.y += o.vy
      if (o.x < -120 || o.x > W + 120) o.vx *= -1
      if (o.y < -120 || o.y > H + 120) o.vy *= -1
    }

    const pr = o.r * (0.8 + Math.sin(o.pulse) * 0.2)
    const hue = (o.hue + t * 0.3) % 360

    for (let layer = 4; layer >= 0; layer--) {
      const lr = pr * (1 + layer * 0.5)
      const alpha = isIdle
        ? (0.015 - layer * 0.002) * (0.5 + Math.sin(t * 0.02) * 0.5)
        : 0.03 - layer * 0.005
      const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, lr)
      grad.addColorStop(0, hslString(hue, 100, 70, alpha * 3))
      grad.addColorStop(0.3, hslString(hue, 100, 50, alpha))
      grad.addColorStop(1, hslString(hue, 100, 30, 0))
      ctx.beginPath()
      ctx.arc(o.x, o.y, lr, 0, Math.PI * 2)
      ctx.fillStyle = grad
      ctx.fill()
    }

    ctx.beginPath()
    ctx.arc(o.x, o.y, pr * 0.15, 0, Math.PI * 2)
    ctx.fillStyle = hslString(hue, 100, 90, 0.9)
    ctx.fill()
  })
}
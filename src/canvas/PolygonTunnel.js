import { TUNNEL, DIMENSIONS } from '../utils/constants'
import { hslString } from '../utils/mathHelpers'

export function createRings() {
  return Array.from({ length: TUNNEL.rings }, (_, i) => ({
    z: i * (1000 / TUNNEL.rings),
    rot: Math.random() * Math.PI * 2,
    sides: [3, 4, 5, 6, 8][Math.floor(Math.random() * 5)],
    scale: 0.8 + Math.random() * 0.4,
    hue: i * (360 / TUNNEL.rings),
  }))
}

function polyPath(ctx, cx, cy, r, sides, rot) {
  ctx.beginPath()
  for (let i = 0; i <= sides; i++) {
    const a = rot + (i / sides) * Math.PI * 2
    i === 0
      ? ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r)
      : ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r)
  }
}

export function drawTunnel(ctx, rings, W, H, mx, my, t, dimIndex, isIdle) {
  const CX = W / 2, CY = H / 2
  const dx = (mx - CX) / CX
  const dy = (my - CY) / CY
  const dim = DIMENSIONS[dimIndex]
  const speed = isIdle ? 0.6 : dim.tunnelSpeed

  rings.forEach(ring => {
    ring.z -= speed + dx * 2
    ring.rot += isIdle ? 0.001 : 0.004
    if (ring.z < 10) ring.z += 1000

    const depth = ring.z
    const scale = (TUNNEL.fov / (TUNNEL.fov + depth)) * ring.scale
    const rx = CX + dx * depth * 0.08
    const ry = CY + dy * depth * 0.08
    const r = Math.max(5, (1 - depth / 1000) * TUNNEL.maxRadius) * scale
    if (r < 3) return

    const hue = (ring.hue + t * 0.4 + dim.hueShift) % 360
    const alpha = Math.min(0.9, (1 - depth / 900) * 1.2)
    const lum = 50 + Math.sin(t * 0.02 + ring.rot) * 15

    const sides = dim.sides[Math.floor(ring.hue / 45) % dim.sides.length]

    polyPath(ctx, rx, ry, r, sides, ring.rot)
    ctx.strokeStyle = hslString(hue, 100, lum, alpha * 0.7)
    ctx.lineWidth = Math.max(0.3, (1 - depth / 1000) * 2)
    ctx.stroke()

    polyPath(ctx, rx, ry, r * 0.7, sides, ring.rot + 0.1)
    ctx.strokeStyle = hslString((hue + 40) % 360, 100, 80, alpha * 0.2)
    ctx.lineWidth = 0.5
    ctx.stroke()
  })
}
import { hslString, randomBetween } from '../utils/mathHelpers'

export function createBurst(x, y) {
  return Array.from({ length: 60 }, () => {
    const angle = Math.random() * Math.PI * 2
    const speed = randomBetween(2, 12)
    return {
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: randomBetween(0.012, 0.03),
      r: randomBetween(1, 4),
      hue: randomBetween(0, 360),
    }
  })
}

export function drawParticles(ctx, particles, setParticles) {
  const alive = []
  particles.forEach(p => {
    p.x += p.vx
    p.y += p.vy
    p.vy += 0.15
    p.vx *= 0.98
    p.life -= p.decay
    if (p.life <= 0) return

    ctx.beginPath()
    ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2)
    ctx.fillStyle = hslString(p.hue, 100, 65, p.life)
    ctx.fill()
    alive.push(p)
  })
  if (alive.length !== particles.length) setParticles(alive)
}
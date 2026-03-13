export function createShockwave(x, y) {
  return { x, y, r: 0, maxR: 600, alpha: 1, born: performance.now() }
}

export function drawShockwaves(ctx, waves, setWaves) {
  const alive = []
  waves.forEach(w => {
    w.r += 18
    w.alpha = Math.max(0, 1 - w.r / w.maxR)
    if (w.alpha <= 0) return

    for (let ring = 0; ring < 3; ring++) {
      const rr = w.r - ring * 24
      if (rr < 0) continue
      ctx.beginPath()
      ctx.arc(w.x, w.y, rr, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(255,255,255,${w.alpha * (0.6 - ring * 0.15)})`
      ctx.lineWidth = 2 - ring * 0.5
      ctx.stroke()
    }
    alive.push(w)
  })
  if (alive.length !== waves.length) setWaves(alive)
}
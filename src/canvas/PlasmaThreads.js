import { PLASMA } from '../utils/constants'
import { hslString } from '../utils/mathHelpers'

export function createThreads() {
  return Array.from({ length: PLASMA.threads }, (_, i) => ({
    phase: (i / PLASMA.threads) * Math.PI * 2,
    amp: 60 + Math.random() * 120,
    freq: 0.5 + Math.random() * 2,
    speed: 0.01 + Math.random() * 0.02,
    hue: Math.random() * 360,
    width: 0.5 + Math.random() * 1.5,
  }))
}

export function drawPlasma(ctx, threads, W, H, mx, my, t, isIdle) {
  threads.forEach(th => {
    th.phase += isIdle ? th.speed * 0.2 : th.speed
    ctx.beginPath()
    for (let s = 0; s <= PLASMA.steps; s++) {
      const prog = s / PLASMA.steps
      const px = prog * W
      const wave1 = Math.sin(prog * Math.PI * th.freq * 2 + th.phase) * th.amp
      const wave2 = Math.sin(prog * Math.PI * th.freq * 3.7 + th.phase * 1.3) * th.amp * 0.4
      const gravPull = (1 - Math.min(1, Math.abs(px - mx) / 300)) * ((my - H / 2) * 0.3)
      const py = H / 2 + wave1 + wave2 + gravPull
      s === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
    }
    const hShift = (th.hue + t * 0.5) % 360
    ctx.strokeStyle = hslString(hShift, 100, 65, isIdle ? 0.05 : 0.18)
    ctx.lineWidth = th.width
    ctx.stroke()
  })
}
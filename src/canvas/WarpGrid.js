import { GRID } from '../utils/constants'

export function drawWarpGrid(ctx, W, H, mx, my) {
  const gw = W / GRID.cols
  const gh = H / GRID.rows

  for (let gx = 0; gx <= GRID.cols; gx++) {
    ctx.beginPath()
    for (let gy = 0; gy <= GRID.rows; gy++) {
      const px = gx * gw, py = gy * gh
      const dx = px - mx, dy = py - my
      const d = Math.sqrt(dx * dx + dy * dy) || 1
      const warp = Math.max(0, 1 - d / GRID.warpRadius) * GRID.warpStrength
      const wx = px + (dx / d) * (-warp)
      const wy = py + (dy / d) * (-warp)
      gy === 0 ? ctx.moveTo(wx, wy) : ctx.lineTo(wx, wy)
    }
    ctx.strokeStyle = GRID.color || 'rgba(0,200,255,0.04)'
    ctx.lineWidth = 0.5
    ctx.stroke()
  }

  for (let gy = 0; gy <= GRID.rows; gy++) {
    ctx.beginPath()
    for (let gx = 0; gx <= GRID.cols; gx++) {
      const px = gx * gw, py = gy * gh
      const dx = px - mx, dy = py - my
      const d = Math.sqrt(dx * dx + dy * dy) || 1
      const warp = Math.max(0, 1 - d / GRID.warpRadius) * GRID.warpStrength
      const wx = px + (dx / d) * (-warp)
      const wy = py + (dy / d) * (-warp)
      gx === 0 ? ctx.moveTo(wx, wy) : ctx.lineTo(wx, wy)
    }
    ctx.strokeStyle = GRID.color || 'rgba(0,200,255,0.04)'
    ctx.lineWidth = 0.5
    ctx.stroke()
  }
}
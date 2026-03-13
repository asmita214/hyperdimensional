import { useEffect, useRef, useState, useCallback } from 'react'
import { createRings, drawTunnel } from './PolygonTunnel'
import { drawWarpGrid } from './WarpGrid'
import { createThreads, drawPlasma } from './PlasmaThreads'
import { createOrbs, drawOrbs } from './NeonOrbs'
import { createShockwave, drawShockwaves } from './Shockwave'
import { createBurst, drawParticles } from './ClickParticles'
import { hslString } from '../utils/mathHelpers'

export default function MainCanvas({ dimIndex, isIdle, onClickAt }) {
  const canvasRef = useRef(null)
  const stateRef = useRef({
    rings: createRings(),
    threads: createThreads(),
    orbs: null,
    t: 0,
    mx: 0,
    my: 0,
  })
  const wavesRef = useRef([])
  const particlesRef = useRef([])
  const [, forceUpdate] = useState(0)

  const setWaves = useCallback(w => { wavesRef.current = w }, [])
  const setParts = useCallback(p => { particlesRef.current = p }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let W, H

    const resize = () => {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
      if (!stateRef.current.orbs) {
        stateRef.current.orbs = createOrbs(W, H)
      }
    }
    resize()
    window.addEventListener('resize', resize)

    const onMouse = e => {
      stateRef.current.mx = e.clientX
      stateRef.current.my = e.clientY
    }
    window.addEventListener('mousemove', onMouse)

    const onClick = e => {
      wavesRef.current = [...wavesRef.current, createShockwave(e.clientX, e.clientY)]
      particlesRef.current = [...particlesRef.current, ...createBurst(e.clientX, e.clientY)]
      onClickAt?.(e.clientX, e.clientY)
    }
    window.addEventListener('click', onClick)

    const draw = () => {
      const s = stateRef.current
      const CX = W / 2, CY = H / 2

      ctx.fillStyle = 'rgba(0,0,0,0.13)'
      ctx.fillRect(0, 0, W, H)

      drawWarpGrid(ctx, W, H, s.mx, s.my)
      drawOrbs(ctx, s.orbs || [], W, H, s.t, isIdle, CX, CY)
      drawPlasma(ctx, s.threads, W, H, s.mx, s.my, s.t, isIdle)
      drawTunnel(ctx, s.rings, W, H, s.mx, s.my, s.t, dimIndex, isIdle)
      drawShockwaves(ctx, wavesRef.current, setWaves)
      drawParticles(ctx, particlesRef.current, setParts)

      // Cursor shockwave rings
      for (let sw = 0; sw < 3; sw++) {
        const sr = 80 + Math.sin(s.t * 0.05) * 20 + sw * 30
        ctx.beginPath()
        ctx.arc(s.mx, s.my, sr, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(255,255,255,${0.03 - sw * 0.008})`
        ctx.lineWidth = 0.5
        ctx.stroke()
      }

      // Center singularity
      const sinR = 12 + Math.sin(s.t * 0.08) * 4
      const sinGrad = ctx.createRadialGradient(CX, CY, 0, CX, CY, sinR * 6)
      sinGrad.addColorStop(0, 'rgba(255,255,255,1)')
      sinGrad.addColorStop(0.15, hslString((s.t * 2) % 360, 100, 80, 0.8))
      sinGrad.addColorStop(0.5, hslString((s.t * 2 + 120) % 360, 100, 50, 0.2))
      sinGrad.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.beginPath()
      ctx.arc(CX, CY, sinR * 6, 0, Math.PI * 2)
      ctx.fillStyle = sinGrad
      ctx.fill()

      s.t++
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('click', onClick)
    }
  }, [dimIndex, isIdle, setWaves, setParts])

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', display: 'block' }}
    />
  )
}
import { useEffect, useRef, useState } from 'react'

export default function useMousePosition() {
  const [pos, setPos] = useState({ x: 0, y: 0, normX: 0, normY: 0 })
  const ref = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handler = e => {
      const x = e.clientX
      const y = e.clientY
      const normX = (x / window.innerWidth) * 2 - 1
      const normY = (y / window.innerHeight) * 2 - 1
      ref.current = { x, y, normX, normY }
      setPos({ x, y, normX, normY })
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return pos
}
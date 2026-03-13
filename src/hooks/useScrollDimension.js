import { useEffect, useState } from 'react'
import { DIMENSIONS } from '../utils/constants'

export default function useScrollDimension() {
  const [dimIndex, setDimIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handler = () => {
      const scrollY = window.scrollY
      const maxScroll = document.body.scrollHeight - window.innerHeight
      const total = Math.max(1, maxScroll)
      const raw = scrollY / total
      const idx = Math.min(
        DIMENSIONS.length - 1,
        Math.floor(raw * DIMENSIONS.length)
      )
      setDimIndex(idx)
      setProgress((raw * DIMENSIONS.length) % 1)
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return { dimension: DIMENSIONS[dimIndex], dimIndex, progress }
}
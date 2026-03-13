import { useEffect, useRef, useState } from 'react'
import { IDLE } from '../utils/constants'

export default function useIdleDetect() {
  const [isIdle, setIsIdle] = useState(false)
  const timer = useRef(null)

  useEffect(() => {
    const reset = () => {
      setIsIdle(false)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setIsIdle(true), IDLE.timeout)
    }
    reset()
    window.addEventListener('mousemove', reset)
    window.addEventListener('keydown', reset)
    window.addEventListener('click', reset)
    return () => {
      clearTimeout(timer.current)
      window.removeEventListener('mousemove', reset)
      window.removeEventListener('keydown', reset)
      window.removeEventListener('click', reset)
    }
  }, [])

  return isIdle
}
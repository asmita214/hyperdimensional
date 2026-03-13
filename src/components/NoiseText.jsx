import { useEffect, useRef } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*'

export default function NoiseText({ text, revealed, style = {} }) {
  const ref = useRef(null)
  const frame = useRef(0)
  const raf = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    if (revealed) {
      let iterations = 0
      const totalFrames = text.length * 3

      const animate = () => {
        ref.current.innerText = text
          .split('')
          .map((char, i) => {
            if (char === ' ') return ' '
            if (i < iterations / 3) return char
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          })
          .join('')

        iterations++
        if (iterations < totalFrames) raf.current = requestAnimationFrame(animate)
        else ref.current.innerText = text
      }
      animate()
    } else {
      cancelAnimationFrame(raf.current)
      ref.current.innerText = text.split('').map(() =>
        CHARS[Math.floor(Math.random() * CHARS.length)]
      ).join('')
    }
    return () => cancelAnimationFrame(raf.current)
  }, [revealed, text])

  return <span ref={ref} style={style} />
}
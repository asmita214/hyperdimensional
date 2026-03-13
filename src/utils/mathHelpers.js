export const lerp = (a, b, t) => a + (b - a) * t

export const clamp = (val, min, max) => Math.min(max, Math.max(min, val))

export const map = (val, inMin, inMax, outMin, outMax) =>
  outMin + ((val - inMin) / (inMax - inMin)) * (outMax - outMin)

export const dist = (x1, y1, x2, y2) =>
  Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)

export const easeOutCubic = x => 1 - Math.pow(1 - x, 3)

export const easeInOutQuart = x =>
  x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2

export const easeOutElastic = x => {
  const c4 = (2 * Math.PI) / 3
  return x === 0 ? 0 : x === 1 ? 1
    : Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * c4) + 1
}

export const randomBetween = (min, max) => min + Math.random() * (max - min)

export const randomInt = (min, max) => Math.floor(randomBetween(min, max + 1))

export const hslString = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`

export const hexToRgb = hex => {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return { r, g, b }
}

export const polyPoints = (cx, cy, r, sides, rot = 0) =>
  Array.from({ length: sides }, (_, i) => {
    const a = rot + (i / sides) * Math.PI * 2
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r }
  })
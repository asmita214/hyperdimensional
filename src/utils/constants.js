export const COLORS = {
  tunnel: [
    '#ff4500', '#ff6b35', '#7b2fff', '#a855f7',
    '#00d4ff', '#00ff88', '#ff0080', '#ffff00',
  ],
  plasma: ['#00d4ff', '#7b2fff', '#ff0080', '#00ff88', '#ff4500'],
  orbs: ['#ff4500', '#7b2fff', '#00d4ff', '#00ff88', '#ff0080', '#ffff00', '#ff6b35', '#a855f7'],
  grid: 'rgba(0,200,255,0.04)',
  singularity: ['#ffffff', '#00d4ff', '#7b2fff'],
}

export const TUNNEL = {
  rings: 60,
  speed: 3,
  fov: 600,
  maxRadius: 420,
}

export const PLASMA = {
  threads: 24,
  steps: 80,
}

export const ORBS = {
  count: 8,
  minRadius: 20,
  maxRadius: 80,
  speed: 0.8,
}

export const GRID = {
  cols: 20,
  rows: 14,
  warpRadius: 280,
  warpStrength: 55,
}

export const IDLE = {
  timeout: 4000,
}

export const DIMENSIONS = [
  { name: 'polygon',  sides: [3,4,5,6,8],  hueShift: 0,   tunnelSpeed: 3 },
  { name: 'hex',      sides: [6],           hueShift: 120, tunnelSpeed: 5 },
  { name: 'sphere',   sides: [12],          hueShift: 240, tunnelSpeed: 2 },
  { name: 'void',     sides: [3],           hueShift: 300, tunnelSpeed: 8 },
]

export const HOVER_ZONES = [
  { id: 'top-left',     x: 0.15, y: 0.2,  label: 'ENTER'    },
  { id: 'top-right',    x: 0.85, y: 0.2,  label: 'EXPLORE'  },
  { id: 'center',       x: 0.5,  y: 0.5,  label: 'ORIGIN'   },
  { id: 'bottom-left',  x: 0.15, y: 0.8,  label: 'DESCEND'  },
  { id: 'bottom-right', x: 0.85, y: 0.8,  label: 'ASCEND'   },
]
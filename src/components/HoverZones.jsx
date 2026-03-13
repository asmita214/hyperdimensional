import { useState } from 'react'
import { HOVER_ZONES } from '../utils/constants'
import NoiseText from './NoiseText'

export default function HoverZones({ onZoneEnter, onZoneLeave }) {
  const [active, setActive] = useState(null)

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
      {HOVER_ZONES.map(zone => (
        <div
          key={zone.id}
          onMouseEnter={() => { setActive(zone.id); onZoneEnter(zone) }}
          onMouseLeave={() => { setActive(null); onZoneLeave() }}
          style={{
            position: 'absolute',
            left: `${zone.x * 100}%`,
            top: `${zone.y * 100}%`,
            transform: 'translate(-50%, -50%)',
            width: 120,
            height: 120,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'none',
            pointerEvents: 'all',
          }}
        >
          <div style={{
            width: active === zone.id ? 80 : 40,
            height: active === zone.id ? 80 : 40,
            borderRadius: '50%',
            border: `0.5px solid rgba(255,255,255,${active === zone.id ? 0.4 : 0.1})`,
            transition: 'all 0.4s cubic-bezier(.16,1,.3,1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <div style={{
              fontFamily: "'Courier New', monospace",
              fontSize: 9,
              letterSpacing: '0.2em',
              color: `rgba(255,255,255,${active === zone.id ? 0.8 : 0})`,
              transition: 'opacity 0.3s ease',
              textAlign: 'center',
              whiteSpace: 'nowrap',
            }}>
              <NoiseText text={zone.label} revealed={active === zone.id} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
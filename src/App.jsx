import { useState, useCallback } from 'react'
import MainCanvas from './canvas/MainCanvas'
import CustomCursor from './components/CustomCursor'
import HoverZones from './components/HoverZones'
import ZoneEruption from './components/ZoneEruption'
import IdleBreath from './components/IdleBreath'
import DimensionShift from './components/DimensionShift'
import useIdleDetect from './hooks/useIdleDetect'
import useScrollDimension from './hooks/useScrollDimension'
import useLenis from './hooks/useLenis'
import NoiseText from './components/NoiseText'
import './index.css'

export default function App() {
  useLenis()
  const isIdle = useIdleDetect()
  const { dimIndex } = useScrollDimension()
  const [activeZone, setActiveZone] = useState(null)
  const W = window.innerWidth
  const H = window.innerHeight

  const handleZoneEnter = useCallback(zone => setActiveZone(zone), [])
  const handleZoneLeave = useCallback(() => setActiveZone(null), [])
  const handleClickAt = useCallback(() => {}, [])

  return (
    <>
      <MainCanvas dimIndex={dimIndex} isIdle={isIdle} onClickAt={handleClickAt} />

      <IdleBreath isIdle={isIdle} W={W} H={H} />

      {activeZone && (
        <ZoneEruption zone={activeZone} W={W} H={H} />
      )}

      <HoverZones onZoneEnter={handleZoneEnter} onZoneLeave={handleZoneLeave} />

      <DimensionShift dimIndex={dimIndex} />

      <CustomCursor />

      <div style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        pointerEvents: 'none',
        zIndex: 15,
        mixBlendMode: 'difference',
      }}>
        <div style={{
          fontFamily: 'Georgia, serif',
          fontSize: 'clamp(40px, 7vw, 80px)',
          fontWeight: 400,
          letterSpacing: '-3px',
          lineHeight: 0.9,
          color: '#fff',
        }}>
          <NoiseText text="HYPER" revealed style={{ display: 'block' }} />
          <span style={{
            display: 'block',
            fontStyle: 'italic',
            fontSize: '0.45em',
            letterSpacing: '0.15em',
            color: 'rgba(255,255,255,0.3)',
            margin: '8px 0',
          }}>
            <NoiseText text="dimensional" revealed />
          </span>
          <NoiseText text="SPACE" revealed style={{ display: 'block' }} />
        </div>
        <div style={{
          marginTop: 28,
          fontSize: 10,
          letterSpacing: '0.5em',
          color: 'rgba(255,255,255,0.18)',
          textTransform: 'uppercase',
        }}>
          move · click · scroll
        </div>
      </div>

      <div style={{
        position: 'fixed',
        top: 28,
        left: 32,
        fontFamily: "'Courier New', monospace",
        fontSize: 9,
        letterSpacing: '0.3em',
        color: 'rgba(255,255,255,0.15)',
        pointerEvents: 'none',
        zIndex: 20,
        textTransform: 'uppercase',
      }}>
        dimension {dimIndex + 1}
      </div>

      <div style={{
        position: 'fixed',
        top: 28,
        right: 32,
        fontFamily: "'Courier New', monospace",
        fontSize: 9,
        letterSpacing: '0.3em',
        color: 'rgba(255,255,255,0.15)',
        pointerEvents: 'none',
        zIndex: 20,
        textTransform: 'uppercase',
      }}>
        {isIdle ? 'sleeping' : 'active'}
      </div>
    </>
  )
}
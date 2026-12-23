import type { CameraControls } from '@react-three/drei'
import { BookOpen, ChevronDown, Mouse, Orbit, Telescope } from 'lucide-react'
import { useRef, useState } from 'react'
import { EarthScene } from '../scene/EarthScene'
import { GlobeControls } from './GlobeControls'
import { HistoricalTimeline } from './HistoricalTimeline'
import { historyStops } from './historyStops'

export function App() {
  const cameraControls = useRef<CameraControls>(null)
  const [selectedIndex, setSelectedIndex] = useState(3)
  const selected = historyStops[selectedIndex]

  return (
    <main className="pastbeam" aria-label="Pastbeam interactive Earth">
      <div className="earth-backdrop">
        <EarthScene controlsRef={cameraControls} />
      </div>

      <div className="interface">
        <header className="site-header">
          <div className="wordmark">
            <Orbit aria-hidden="true" size={23} strokeWidth={1.6} />
            Pastbeam
          </div>
          <p className="gesture-hint">
            <Mouse aria-hidden="true" size={15} />
            Drag to rotate <span aria-hidden="true">·</span> Scroll to zoom
          </p>
        </header>

        <div className="scene-overlays">
          <div className="selected-date" aria-live="polite" aria-atomic="true">
            <p className="era-label">{selected.era}</p>
            <h1 className="year">
              {selected.year} {selected.unit && <span>{selected.unit}</span>}
            </h1>
            <p className="era-caption">{selected.caption}</p>
          </div>

          <GlobeControls controlsRef={cameraControls} />

          <details className="event-panel">
            <summary>
              <span className="event-icon"><BookOpen aria-hidden="true" size={17} /></span>
              <span className="event-heading">
                <span className="overlay-label">Historical event</span>
                <span className="event-title">{selected.event}</span>
              </span>
              <ChevronDown className="event-chevron" aria-hidden="true" size={16} />
            </summary>
            <p className="event-description">{selected.description}</p>
          </details>

          <div className="light-distance">
            <Telescope aria-hidden="true" size={19} strokeWidth={1.6} />
            <div>
              <p className="overlay-label">Light-travel distance</p>
              <p>{selected.lightDistance}</p>
            </div>
          </div>
        </div>

        <HistoricalTimeline selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
      </div>
    </main>
  )
}

import type { CSSProperties } from 'react'
import { historyStops } from './historyStops'

interface HistoricalTimelineProps {
  selectedIndex: number
  onSelect: (index: number) => void
}

export function HistoricalTimeline({ selectedIndex, onSelect }: HistoricalTimelineProps) {
  const trackStyle = {
    '--stop-count': historyStops.length,
    '--track-progress': `${selectedIndex / (historyStops.length - 1) * 100}%`,
  } as CSSProperties

  return (
    <section className="timeline" aria-labelledby="timeline-title">
      <h2 id="timeline-title">Historical timeline</h2>
      <div className="timeline-stops" role="radiogroup" aria-labelledby="timeline-title" style={trackStyle}>
        {historyStops.map((stop, index) => (
          <label className="timeline-stop" key={stop.label}>
            <input
              className="sr-only"
              type="radio"
              name="historical-era"
              checked={index === selectedIndex}
              onChange={() => onSelect(index)}
            />
            <span className="timeline-marker" aria-hidden="true" />
            <span className="timeline-name">{stop.label}</span>
            <span className="timeline-year">{stop.timelineYear}</span>
          </label>
        ))}
      </div>
    </section>
  )
}

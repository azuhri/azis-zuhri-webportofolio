import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { fadeUp, revealViewport } from '../motion/variants'

export default function BriefingPanel({ lines, copy }) {
  const [playing, setPlaying] = useState(false)
  const [lineIndex, setLineIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!playing) return undefined
    if (lineIndex >= lines.length) {
      setPlaying(false)
      return undefined
    }

    const timer = window.setTimeout(() => setLineIndex((value) => value + 1), reduceMotion ? 250 : 1050)
    return () => window.clearTimeout(timer)
  }, [lineIndex, lines.length, playing, reduceMotion])

  const reset = () => {
    setPlaying(false)
    setLineIndex(0)
  }

  const progress = Math.min(lineIndex / lines.length, 1)

  return (
    <motion.article
      className="briefing-panel"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <div className="briefing-toolbar">
        <div><i /><span>{copy.toolbar}</span></div>
        <b>REC_00:4{lineIndex}</b>
      </div>

      <div className="briefing-screen">
        <div className="briefing-scan-grid" aria-hidden="true" />
        <div className="briefing-screen-label"><i /> {copy.live}</div>
        <div className="briefing-transcript" aria-live="polite">
          {lines.map((line, index) => (
            <motion.p
              key={line}
              className={index < lineIndex ? 'is-complete' : index === lineIndex && playing ? 'is-current' : ''}
              initial={false}
              animate={{ opacity: index <= lineIndex ? 1 : 0.25, x: index <= lineIndex ? 0 : 8 }}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              {line}
            </motion.p>
          ))}
          {lineIndex >= lines.length && <strong>{copy.complete}</strong>}
        </div>
      </div>

      <div className="briefing-controls">
        <button
          type="button"
          className="briefing-play"
          onClick={() => {
            if (lineIndex >= lines.length) setLineIndex(0)
            setPlaying((value) => !value)
          }}
        >
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          {playing ? copy.pause : lineIndex > 0 && lineIndex < lines.length ? copy.continue : copy.run}
        </button>
        <button type="button" className="briefing-reset" onClick={reset}><RotateCcw size={15} aria-hidden="true" /> {copy.reset}</button>
        <div className="briefing-timeline"><i style={{ transform: `scaleX(${progress})` }} /></div>
        <span>{Math.round(progress * 100)}%</span>
      </div>
    </motion.article>
  )
}

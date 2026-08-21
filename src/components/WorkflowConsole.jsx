import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Play, RotateCcw } from 'lucide-react'
import { motionEase } from '../motion/variants'

function WorkflowStagePanel({ stage, copy, running, visibleLogs, onRun, onReset, printMode }) {
  const visibleCount = printMode ? stage.logs.length : visibleLogs
  const complete = visibleCount >= stage.logs.length

  return (
    <motion.div
      className="workflow-stage"
      id={`workflow-panel-${stage.id}`}
      role="tabpanel"
      aria-labelledby={`workflow-tab-${stage.id}`}
      tabIndex={0}
      initial={printMode ? false : { opacity: 0, x: 20, rotateX: 6 }}
      animate={{ opacity: 1, x: 0, rotateX: 0 }}
      exit={printMode ? undefined : { opacity: 0, x: -20, rotateX: -6 }}
      transition={{ duration: printMode ? 0 : 0.35, ease: motionEase }}
    >
      <div className="workflow-stage-copy">
        <div className="workflow-stage-code">{stage.id} // {copy.protocol}</div>
        <h3>{stage.title}</h3>
        <p>{stage.description}</p>
        <div className="workflow-deliverables">
          <span>{copy.deliverables}</span>
          {stage.deliverables.map((item) => <div key={item}><Check size={14} aria-hidden="true" /> {item}</div>)}
        </div>
        {!printMode && (
          <button type="button" className="workflow-run" onClick={onRun} disabled={running}>
            <Play size={15} aria-hidden="true" /> {running ? copy.running : complete ? copy.runAgain : copy.run}
          </button>
        )}
      </div>

      <div className="workflow-terminal">
        <div className="workflow-terminal-head"><span>{copy.terminal}</span><b>{running && !printMode ? copy.runningState : complete ? copy.passed : copy.ready}</b></div>
        <div className="workflow-terminal-body" aria-live={printMode ? undefined : 'polite'}>
          <p>› {copy.init} {stage.id} :: {stage.short.toUpperCase()}_PROTOCOL</p>
          {stage.logs.map((log, index) => (
            <motion.p
              key={log}
              initial={false}
              animate={{ opacity: index < visibleCount ? 1 : 0.16, x: index < visibleCount ? 0 : 6 }}
            >
              › {log}
            </motion.p>
          ))}
          {complete && <strong>● {copy.status} :: {stage.id} {copy.auditPassed}</strong>}
          {!printMode && <i className={running ? 'is-running' : ''}>_</i>}
        </div>
        {!printMode && (
          <button type="button" className="workflow-reset" onClick={onReset}>
            <RotateCcw size={13} aria-hidden="true" /> {copy.clear}
          </button>
        )}
      </div>
    </motion.div>
  )
}

export default function WorkflowConsole({ stages, copy, printMode = false }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [running, setRunning] = useState(false)
  const [visibleLogs, setVisibleLogs] = useState(0)
  const reduceMotion = useReducedMotion()
  const stage = stages[activeIndex]

  useEffect(() => {
    setRunning(false)
    setVisibleLogs(0)
  }, [activeIndex])

  useEffect(() => {
    if (!running) return undefined
    if (visibleLogs >= stage.logs.length) {
      setRunning(false)
      return undefined
    }
    const timer = window.setTimeout(() => setVisibleLogs((value) => value + 1), reduceMotion ? 80 : 280)
    return () => window.clearTimeout(timer)
  }, [reduceMotion, running, stage.logs.length, visibleLogs])

  const runAudit = () => {
    if (visibleLogs >= stage.logs.length) setVisibleLogs(0)
    setRunning(true)
  }

  const resetAudit = () => {
    setRunning(false)
    setVisibleLogs(0)
  }

  const handleTabKeyDown = (event, index) => {
    let nextIndex = index
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % stages.length
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + stages.length) % stages.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = stages.length - 1
    else return

    event.preventDefault()
    setActiveIndex(nextIndex)
    event.currentTarget.parentElement
      ?.querySelectorAll('[role="tab"]')[nextIndex]
      ?.focus()
  }

  return (
    <div className={`workflow-console${printMode ? ' is-printing' : ''}`}>
      <div className="workflow-folders" role="tablist" aria-label={copy.tabsAria}>
        {stages.map((item, index) => (
          <button
            type="button"
            role="tab"
            id={`workflow-tab-${item.id}`}
            aria-controls={`workflow-panel-${item.id}`}
            aria-selected={index === activeIndex}
            tabIndex={index === activeIndex ? 0 : -1}
            key={item.id}
            className={index === activeIndex ? 'is-active' : ''}
            onClick={() => setActiveIndex(index)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
          >
            <span>{item.id}</span>
            <b>{item.short}</b>
            <i>{index < activeIndex ? <Check size={13} aria-hidden="true" /> : `${String(index + 1).padStart(2, '0')} / ${String(stages.length).padStart(2, '0')}`}</i>
          </button>
        ))}
      </div>

      {printMode ? (
        <div className="workflow-print-stack">
          {stages.map((item) => (
            <WorkflowStagePanel
              key={item.id}
              stage={item}
              copy={copy}
              running={false}
              visibleLogs={item.logs.length}
              onRun={undefined}
              onReset={undefined}
              printMode
            />
          ))}
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <WorkflowStagePanel
            key={stage.id}
            stage={stage}
            copy={copy}
            running={running}
            visibleLogs={visibleLogs}
            onRun={runAudit}
            onReset={resetAudit}
            printMode={false}
          />
        </AnimatePresence>
      )}
    </div>
  )
}

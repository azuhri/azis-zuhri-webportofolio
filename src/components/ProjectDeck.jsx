import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react'
import ProjectVisual from './ProjectVisual'
import { motionEase } from '../motion/variants'

function ProjectCaseFile({ project, copy, onNext, reduceMotion, printMode, activeImage, onSelectImage }) {
  return (
    <motion.article
      className="project-case-file"
      initial={printMode ? false : reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={printMode ? undefined : reduceMotion ? { opacity: 0 } : { opacity: 0, y: -18 }}
      transition={{ duration: printMode ? 0 : reduceMotion ? 0.12 : 0.45, ease: motionEase }}
    >
      <div className="case-file-copy">
        <div className="case-file-ribbon">
          <span>{project.id}</span>
          <span>{project.type}</span>
          <b><i /> {project.status}</b>
        </div>

        <div className="case-file-title">
          <p>{project.organization}</p>
          <h3>{project.title}</h3>
          <span>{project.period} / {project.region}</span>
        </div>

        <p className="case-file-description">{project.description}</p>

        <div className="case-file-audit">
          <span>{copy.highlights}</span>
          <ul>
            {project.highlights.map((highlight) => (
              <li key={highlight}><CheckCircle2 size={16} aria-hidden="true" /> {highlight}</li>
            ))}
          </ul>
        </div>

        <div className="case-file-contribution">
          <small>{copy.contribution}</small>
          <p>{project.contribution}</p>
        </div>

        <div className="case-file-stack">
          <small>{copy.technologies}</small>
          {project.stack.length ? (
            <div>{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
          ) : (
            <p className="case-file-stack-note">{project.stackNote}</p>
          )}
        </div>

        <div className="case-file-actions">
          {project.href ? (
            <a href={project.href} target="_blank" rel="noreferrer">
              {copy.visit} <ExternalLink size={15} aria-hidden="true" />
            </a>
          ) : (
            <span>{copy.internal}</span>
          )}
          {!printMode && <button type="button" onClick={onNext}>{copy.next} <ArrowRight size={15} aria-hidden="true" /></button>}
        </div>
      </div>

      <div className="case-file-visual-column">
        <div className="case-file-visual-head">
          <span>{copy.primary}</span>
          <span>{copy.manifest} / {project.id}</span>
        </div>
        <div className="case-file-visual">
          <ProjectVisual
            project={project}
            copy={copy}
            printMode={printMode}
            activeImage={activeImage}
            onSelectImage={onSelectImage}
          />
        </div>
        <div className="case-file-manifest">
          <div><small>{copy.architecture}</small><strong>{copy.architectureValue}</strong></div>
          <div><small>{copy.delivery}</small><strong>{copy.deliveryValue}</strong></div>
          <div><small>{copy.status}</small><strong>{copy.statusValue}</strong></div>
        </div>
        <div className="case-file-stamp">AZP<br /><span>{copy.engineered}</span></div>
      </div>
    </motion.article>
  )
}

export default function ProjectDeck({ projects, copy, printMode = false }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeImages, setActiveImages] = useState({})
  const reduceMotion = useReducedMotion()
  const project = projects[activeIndex]

  const move = (direction) => {
    setActiveIndex((current) => (current + direction + projects.length) % projects.length)
  }

  const selectImage = (projectId, imageIndex) => {
    setActiveImages((current) => ({ ...current, [projectId]: imageIndex }))
  }

  return (
    <div className={`project-deck${printMode ? ' is-printing' : ''}`}>
      <div className="project-selector">
        <span>{copy.select}</span>
        <div>
          {projects.map((item, index) => (
            <button
              type="button"
              key={item.id}
              className={activeIndex === index ? 'is-active' : ''}
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
            >
              <span>{item.id}</span>{item.title}
            </button>
          ))}
        </div>
      </div>

      {printMode ? (
        <div className="project-print-stack">
          {projects.map((item, index) => (
            <ProjectCaseFile
              key={item.id}
              project={item}
              copy={copy}
              onNext={() => setActiveIndex((index + 1) % projects.length)}
              reduceMotion={reduceMotion}
              printMode
              activeImage={activeImages[item.id] ?? 0}
              onSelectImage={(imageIndex) => selectImage(item.id, imageIndex)}
            />
          ))}
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <ProjectCaseFile
            key={project.id}
            project={project}
            copy={copy}
            onNext={() => move(1)}
            reduceMotion={reduceMotion}
            printMode={false}
            activeImage={activeImages[project.id] ?? 0}
            onSelectImage={(imageIndex) => selectImage(project.id, imageIndex)}
          />
        </AnimatePresence>
      )}

      {!printMode && (
        <div className="project-deck-controls">
          <button type="button" onClick={() => move(-1)} aria-label={copy.previousAria}><ArrowLeft size={17} aria-hidden="true" /></button>
          <span>{String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
          <button type="button" onClick={() => move(1)} aria-label={copy.nextAria}><ArrowRight size={17} aria-hidden="true" /></button>
          <i />
          <span><ArrowUpRight size={14} aria-hidden="true" /> {copy.deck}</span>
        </div>
      )}
    </div>
  )
}

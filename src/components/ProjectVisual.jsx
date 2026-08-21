import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { projectMedia } from '../data/projectMedia'

function WindowHeader({ label, recordType }) {
  return (
    <div className="visual-window-header">
      <div><i /><i /><i /></div>
      <span>{label}</span>
      <b><em>{recordType}</em> ●</b>
    </div>
  )
}

function DocumentationVisual({ record, project, copy, printMode, activeImage, onSelectImage }) {
  const [enhancedMotion, setEnhancedMotion] = useState(false)
  const stageRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], [-8, 8])
  const image = record.images[activeImage]
  const imageAlt = `${project.title} — ${copy.viewDocumentation} ${activeImage + 1}`
  const allowEnhancedMotion = enhancedMotion && !reduceMotion

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px) and (pointer: fine)')
    const update = () => setEnhancedMotion(media.matches)
    update()
    media.addEventListener?.('change', update)
    return () => media.removeEventListener?.('change', update)
  }, [])

  return (
    <div className="visual-window documentation-window">
      <WindowHeader label={record.label} recordType={copy.capture} />
      <div className="documentation-stage" ref={stageRef}>
        <motion.img
          key={image}
          src={image}
          alt={imageAlt}
          loading={printMode ? 'eager' : undefined}
          fetchPriority={printMode ? 'high' : undefined}
          initial={{ opacity: 0, scale: 1.015 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={allowEnhancedMotion ? { scale: 1.04 } : undefined}
          style={allowEnhancedMotion ? { y: imageY } : undefined}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        />
        <span>DOC / {String(activeImage + 1).padStart(2, '0')}</span>
      </div>
      <div className="documentation-strip" aria-label={copy.documentationAria}>
        {record.images.map((item, index) => (
          <button
            type="button"
            key={item}
            className={activeImage === index ? 'is-active' : ''}
            onClick={() => onSelectImage(index)}
            aria-label={`${copy.viewDocumentation} ${index + 1}: ${project.title}`}
            aria-pressed={activeImage === index}
          >
            <img
              src={item}
              alt=""
              loading={printMode ? 'eager' : 'lazy'}
              fetchPriority={printMode ? 'low' : undefined}
            />
            <span>{String(index + 1).padStart(2, '0')}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function CvRecordVisual({ project, copy }) {
  return (
    <div className="visual-window visual-cv-record">
      <WindowHeader label={`${project.id.toLowerCase()}.cv.record`} recordType={copy.cvVerified} />
      <div className="visual-cv-record-body">
        <span>{project.id} / {project.period}</span>
        <h4>{project.title}</h4>
        <p>{project.type}</p>
        <div>{project.stack.map((item) => <b key={item}>{item}</b>)}</div>
        <small>{copy.status} // {project.status}</small>
      </div>
    </div>
  )
}

export default function ProjectVisual({
  project,
  copy,
  printMode = false,
  activeImage = 0,
  onSelectImage = () => {},
}) {
  if (!project) return null

  const record = project.mediaKey ? projectMedia[project.mediaKey] : null
  return record
    ? (
        <DocumentationVisual
          record={record}
          project={project}
          copy={copy}
          printMode={printMode}
          activeImage={activeImage}
          onSelectImage={onSelectImage}
        />
      )
    : <CvRecordVisual project={project} copy={copy} />
}

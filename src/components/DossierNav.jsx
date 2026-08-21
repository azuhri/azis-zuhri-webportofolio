import { useEffect, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { BookOpen, Download, Grip, Printer } from 'lucide-react'

export default function DossierNav({ items, activeId, progress, onNavigate, onReplay, onPrint, copy, cvPath }) {
  const [canDrag, setCanDrag] = useState(false)
  const [progressPercent, setProgressPercent] = useState(0)
  const reduceMotion = useReducedMotion()

  useMotionValueEvent(progress, 'change', (latest) => {
    const nextPercent = Math.round(latest * 100)
    setProgressPercent((current) => current === nextPercent ? current : nextPercent)
  })

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1100px) and (pointer: fine)')
    const update = () => setCanDrag(media.matches && !reduceMotion)
    update()
    media.addEventListener?.('change', update)
    return () => media.removeEventListener?.('change', update)
  }, [reduceMotion])

  return (
    <motion.aside
      className="dossier-nav"
      drag={canDrag}
      dragMomentum={false}
      dragElastic={0.05}
      whileDrag={reduceMotion ? undefined : { scale: 1.05, rotate: 1.5 }}
      initial={{ opacity: 0, x: 22 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.9, duration: 0.6 }}
      aria-label={copy.aria}
    >
      <div className="dossier-nav-drag"><Grip size={14} aria-hidden="true" /> {copy.drag}</div>
      <div className="dossier-nav-head">
        <span>{copy.index}</span>
        <b>{progressPercent.toString().padStart(2, '0')}%</b>
      </div>
      <div className="dossier-progress"><motion.i style={{ scaleX: progress }} /></div>
      <nav>
        {items.map((item, index) => (
          <button
            type="button"
            key={item.id}
            className={activeId === item.id ? 'is-active' : ''}
            onClick={() => onNavigate(item.id)}
          >
            <span>0{index + 1}</span>
            <b>{item.short}</b>
            <i />
          </button>
        ))}
      </nav>
      <div className="dossier-nav-tools">
        <button type="button" onClick={onReplay}><BookOpen size={14} aria-hidden="true" /> {copy.replay}</button>
        <button type="button" onClick={onPrint}><Printer size={14} aria-hidden="true" /> {copy.print}</button>
        <a href={cvPath} download="Azis_Zuhri_Pratomo_CV_ATS.pdf"><Download size={14} aria-hidden="true" /> {copy.download}</a>
      </div>
    </motion.aside>
  )
}

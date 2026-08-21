import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, RotateCw } from 'lucide-react'
import { motionEase, revealViewport } from '../motion/variants'

const categoryOrder = [
  'all',
  'backend',
  'frontend',
  'data',
  'infrastructure',
  'networking',
  'ai',
  'mobile',
  'systems',
]

export default function SkillsMatrix({ skills, copy, printMode = false }) {
  const [filter, setFilter] = useState('all')
  const [openId, setOpenId] = useState(null)
  const categories = useMemo(
    () => categoryOrder.filter((category) => category === 'all' || skills.some((skill) => skill.category === category)),
    [skills],
  )
  const filtered = useMemo(
    () => printMode || filter === 'all' ? skills : skills.filter((skill) => skill.category === filter),
    [filter, printMode, skills],
  )

  return (
    <div className="skills-matrix">
      <div className="skills-filter" aria-label={copy.aria}>
        <span>{copy.filter}</span>
        <div>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={filter === category ? 'is-active' : ''}
              aria-pressed={filter === category}
              onClick={() => {
                setFilter(category)
                setOpenId(null)
              }}
            >
              [{copy.categories[category].toUpperCase()}]
            </button>
          ))}
        </div>
      </div>

      <motion.div className="skills-grid" layout>
        <AnimatePresence mode="popLayout">
          {filtered.map((skill, index) => {
            const open = printMode || openId === skill.id
            return (
              <motion.article
                className={`skill-spec ${open ? 'is-open' : ''}`}
                key={skill.id}
                layout
                initial={printMode ? false : { opacity: 0, y: 16 }}
                animate={printMode ? { opacity: 1, y: 0 } : undefined}
                whileInView={printMode ? undefined : { opacity: 1, y: 0 }}
                viewport={revealViewport}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ delay: Math.min(index * 0.05, 0.25), duration: 0.4, ease: motionEase }}
              >
                <button
                  type="button"
                  className="skill-spec-trigger"
                  onClick={() => setOpenId(open ? null : skill.id)}
                  aria-expanded={open}
                >
                  <div className="skill-spec-top"><span>{skill.id}</span><b>{skill.level}</b></div>
                  <h3>{skill.name}</h3>
                  <p>{skill.summary}</p>
                  <div className="skill-spec-bottom"><span>{skill.categoryLabel}</span><span><RotateCw size={13} aria-hidden="true" /> {open ? copy.close : copy.inspect}</span></div>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      className="skill-spec-detail"
                      initial={printMode ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      <div><small>{copy.context}</small><p>{skill.useCase}</p></div>
                      <span><ArrowUpRight size={14} aria-hidden="true" /> {copy.audited}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            )
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

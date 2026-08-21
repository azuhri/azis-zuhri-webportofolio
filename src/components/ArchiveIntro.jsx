import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, FastForward, FileText } from 'lucide-react'

export default function ArchiveIntro({ visible, onEnter, profile, copy }) {
  const reduceMotion = useReducedMotion()
  const dialogRef = useRef(null)
  const enterButtonRef = useRef(null)
  const previousFocusRef = useRef(null)
  const year = new Date().getFullYear()

  useEffect(() => {
    if (!visible) return undefined

    previousFocusRef.current = document.activeElement

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onEnter()
        return
      }

      if (event.key === 'Tab') {
        const focusable = [...dialogRef.current.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        )]
        if (!focusable.length) {
          event.preventDefault()
          return
        }

        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    const focusTimer = window.setTimeout(() => enterButtonRef.current?.focus(), 80)
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      const previousFocus = previousFocusRef.current
      window.setTimeout(() => {
        if (previousFocus && previousFocus !== document.body && document.contains(previousFocus)) {
          previousFocus.focus()
        } else {
          document.querySelector('.archive-brand')?.focus()
        }
      }, 0)
    }
  }, [visible, onEnter])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={dialogRef}
          className="archive-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reduceMotion ? 0.15 : 0.65, delay: reduceMotion ? 0 : 0.28 } }}
          aria-modal="true"
          role="dialog"
          aria-label={copy.dialog}
        >
          <div className="intro-desk-grid" aria-hidden="true" />
          <motion.div
            className="intro-book"
            role="button"
            tabIndex={0}
            aria-label={copy.openAria}
            onClick={onEnter}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                onEnter()
              }
            }}
            initial={{ y: 24, rotateX: 3, scale: 0.97 }}
            animate={{ y: 0, rotateX: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { y: 40, rotateX: 8, scale: 0.96 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="intro-book-edge" aria-hidden="true" />
            <motion.div
              className="intro-book-cover"
              exit={reduceMotion ? undefined : { rotateY: -112, x: -26 }}
              transition={{ duration: 0.92, ease: [0.77, 0, 0.18, 1] }}
            >
              <div className="intro-cover-top">
                <span>{copy.archive}</span>
                <span>{copy.edition} / {year}</span>
              </div>

              <div className="intro-classification">
                <i /> {copy.active}
              </div>

              <div className="intro-title-block">
                <p>{copy.subject} // {profile.dossierId}</p>
                <h1>{profile.firstName}<br /><em>{profile.lastName}</em></h1>
                <div className="intro-role">{copy.roles.map((role) => <span key={role}>{role}<br /></span>)}</div>
              </div>

              <div className="intro-cover-seal">
                <span>{profile.initials}</span>
                <div><b>{copy.verified}</b><small>{copy.builder}</small></div>
              </div>

              <div className="intro-cover-bottom">
                <span>{profile.location.toUpperCase()}</span>
                <span>DOC_REF::{profile.dossierId}</span>
              </div>
            </motion.div>

            <div className="intro-inner-page" aria-hidden="true">
              <span>{copy.notes}</span>
              <b>{copy.disciplines.map((item) => <span key={item}>{item}<br /></span>)}</b>
              <small>{copy.instruction}</small>
            </div>
          </motion.div>

          <div className="intro-controls">
            <button ref={enterButtonRef} type="button" className="intro-enter" onClick={onEnter}>
              <FileText size={17} aria-hidden="true" />
              {copy.open}
              <ArrowDown size={17} aria-hidden="true" />
            </button>
            <button type="button" className="intro-skip" onClick={onEnter}>
              <FastForward size={15} aria-hidden="true" /> {copy.skip} <kbd>ESC</kbd>
            </button>
          </div>

          <p className="intro-instruction">{copy.click}</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

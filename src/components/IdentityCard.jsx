import { Check, MapPin } from 'lucide-react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const barcode = [3, 1, 4, 2, 1, 5, 2, 4, 1, 3, 2, 5, 1, 1, 4, 2, 3, 1, 5, 2, 2, 4, 1, 3]

export default function IdentityCard({ profile, copy, active = true }) {
  const reduceMotion = useReducedMotion()
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const rotateX = useSpring(tiltX, { stiffness: 200, damping: 20 })
  const rotateY = useSpring(tiltY, { stiffness: 200, damping: 20 })

  const updateTilt = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    tiltX.set(y * -8)
    tiltY.set(x * 8)
  }

  const resetTilt = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <motion.article
      className="identity-card"
      initial={{ opacity: 0, y: 28, rotate: 1.5 }}
      animate={active ? { opacity: 1, y: 0, rotate: -1.2 } : { opacity: 0, y: 28, rotate: 1.5 }}
      transition={{ delay: active ? 0.45 : 0, duration: active ? 0.8 : 0.2, ease: [0.22, 1, 0.36, 1] }}
      whileHover={active && !reduceMotion ? { rotate: 0, y: -6 } : undefined}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={updateTilt}
      onPointerLeave={resetTilt}
    >
      <div className="identity-card-head">
        <span>{copy.profile}</span>
        <b><i /> {copy.verified}</b>
      </div>

      <div className="identity-portrait">
        <img
          className="portrait-photo"
          src="/hero/WhatsApp image_product 2026-03-17 at 15.00.05 (1) (2).jpeg"
          alt={copy.portraitAlt}
          width="960"
          height="1280"
          loading="eager"
          fetchPriority="high"
        />
        <div className="portrait-grid" aria-hidden="true" />
        <div className="portrait-reticle" aria-hidden="true"><i /><i /><i /><i /></div>
        <motion.div
          className="portrait-scan-line"
          animate={reduceMotion ? undefined : { y: ['-10%', '900%', '-10%'] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'linear' }}
          aria-hidden="true"
        />
        <span className="portrait-monogram">AZP</span>
        <span className="portrait-note">{copy.portrait}</span>
      </div>

      <div className="identity-record">
        <div><small>{copy.name}</small><strong>{profile.name.toUpperCase()}</strong></div>
        <div><small>{copy.role}</small><strong>{profile.headline.toUpperCase()}</strong></div>
        <div><small>{copy.location}</small><strong><MapPin size={12} aria-hidden="true" /> {profile.location.toUpperCase()}</strong></div>
      </div>

      <div className="identity-verification">
        <span><Check size={14} aria-hidden="true" /> {copy.builder}</span>
        <span>{profile.dossierId}</span>
      </div>

      <div className="identity-barcode" aria-hidden="true">
        {barcode.map((width, index) => <i key={`${width}-${index}`} style={{ width: `${width}px` }} />)}
      </div>
    </motion.article>
  )
}

import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react'
import { motion } from 'framer-motion'
import LinkedInIcon from './LinkedInIcon'
import { fadeUp, revealViewport } from '../motion/variants'

export default function ContactDispatch({ profile, copy }) {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', type: copy.types[0].id, message: '' })

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const submit = (event) => {
    event.preventDefault()
    const engagement = copy.types.find((item) => item.id === form.type)?.label ?? copy.types[0].label
    const subject = encodeURIComponent(`[${copy.subject}] ${engagement}`)
    const body = encodeURIComponent(
      `${copy.greeting},\n\n${copy.myName} ${form.name || '[name]'} (${form.email || '[email]'}).\n\n${copy.engagement}: ${engagement}\n\n${form.message || copy.fallbackMessage}\n\n${copy.regards},\n${form.name || '[name]'}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <div className="dispatch-layout">
      <div className="dispatch-vault">
        <div className="dispatch-vault-status"><i /> {copy.open}</div>
        <p>{copy.intro}</p>
        <a className="dispatch-email" href={`mailto:${profile.email}`}>
          <small>{copy.inbox}</small>
          <strong>{profile.email}</strong>
          <ArrowUpRight size={19} aria-hidden="true" />
        </a>
        <button type="button" className="dispatch-copy" onClick={copyEmail}>
          {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          {copied ? copy.copied : copy.copy}
        </button>
        <div className="dispatch-channels">
          <a href={profile.linkedIn} target="_blank" rel="noreferrer"><LinkedInIcon size={16} aria-hidden="true" /> LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={profile.phoneHref}><Phone size={16} aria-hidden="true" /> {profile.phone} <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={`mailto:${profile.email}`}><Mail size={16} aria-hidden="true" /> {copy.email} <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>

      <motion.form
        className="dispatch-form"
        onSubmit={submit}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
      >
        <div className="dispatch-form-head"><span>{copy.form}</span><b>FORM / AZP-01</b></div>
        <div className="dispatch-fields">
          <label>
            <span>{copy.name}</span>
            <input required value={form.name} onChange={(event) => update('name', event.target.value)} placeholder={copy.namePlaceholder} />
          </label>
          <label>
            <span>{copy.emailLabel}</span>
            <input required type="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="you@company.com" />
          </label>
        </div>
        <fieldset>
          <legend>{copy.type}</legend>
          <div className="dispatch-options">
            {copy.types.map((type) => (
              <button
                key={type.id}
                type="button"
                className={form.type === type.id ? 'is-active' : ''}
                aria-pressed={form.type === type.id}
                onClick={() => update('type', type.id)}
              >
                {type.label}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="dispatch-message">
          <span>{copy.message}</span>
          <textarea required rows="6" value={form.message} onChange={(event) => update('message', event.target.value)} placeholder={copy.messagePlaceholder} />
        </label>
        <motion.button type="submit" className="dispatch-submit" whileTap={{ scale: 0.985 }}>
          {copy.submit} <Send size={16} aria-hidden="true" />
        </motion.button>
        <small className="dispatch-note">{copy.note}</small>
      </motion.form>
    </div>
  )
}

import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Download,
  Focus,
  GraduationCap,
  Mail,
  MapPin,
  Printer,
  Radio,
  Sparkles,
  Users,
} from 'lucide-react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import { flushSync } from 'react-dom'
import ArchiveIntro from './components/ArchiveIntro'
import BriefingPanel from './components/BriefingPanel'
import ContactDispatch from './components/ContactDispatch'
import DossierNav from './components/DossierNav'
import IdentityCard from './components/IdentityCard'
import LanguageToggle from './components/LanguageToggle'
import LinkedInIcon from './components/LinkedInIcon'
import ProjectDeck from './components/ProjectDeck'
import SkillsMatrix from './components/SkillsMatrix'
import ThemeToggle from './components/ThemeToggle'
import WorkflowConsole from './components/WorkflowConsole'
import { CV_PATH, portfolioContent } from './data/content'
import { projectMedia } from './data/projectMedia'
import { supportedLanguages, uiCopy } from './i18n/copy'
import { fadeLeft, fadeUp, motionEase, revealViewport, stagger } from './motion/variants'

const heroGroup = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.06 } },
}

const heroItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.68, ease: motionEase },
  },
}

const nextLayoutFrame = () => new Promise((resolve) => window.requestAnimationFrame(resolve))

function waitForImage(image) {
  if (image.complete) {
    return image.decode?.().catch(() => undefined) ?? Promise.resolve()
  }

  return new Promise((resolve) => {
    const settle = () => {
      image.removeEventListener('load', settle)
      image.removeEventListener('error', settle)
      resolve()
    }
    image.addEventListener('load', settle, { once: true })
    image.addEventListener('error', settle, { once: true })
  })
}

async function waitForPrintAssets() {
  await nextLayoutFrame()

  const criticalImages = Array.from(document.querySelectorAll(
    '.identity-card img, .documentation-stage > img',
  ))
  const assetsReady = Promise.all([
    document.fonts?.ready ?? Promise.resolve(),
    ...criticalImages.map(waitForImage),
  ])
  let timeoutId
  const timeout = new Promise((resolve) => {
    timeoutId = window.setTimeout(resolve, 1800)
  })

  await Promise.race([assetsReady, timeout])
  window.clearTimeout(timeoutId)
  await nextLayoutFrame()
}

function getInitialLanguage() {
  if (typeof window === 'undefined') return 'en'

  const requested = new URLSearchParams(window.location.search).get('lang')
  if (supportedLanguages.includes(requested)) return requested

  try {
    const saved = window.localStorage.getItem('azp-language')
    if (supportedLanguages.includes(saved)) return saved
  } catch {
    // English remains the deterministic fallback when storage is unavailable.
  }

  return 'en'
}

function SectionHeading({ chapter, eyebrow, title, italic, description, audit }) {
  return (
    <motion.div
      className="chapter-heading"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <motion.div className="chapter-heading-top" variants={fadeUp}>
        <span>{chapter}</span>
        <i />
        <b>{audit}</b>
      </motion.div>
      <div className="chapter-heading-grid">
        <motion.div variants={fadeUp}>
          <p>{eyebrow}</p>
          <h2>{title}<br /><em>{italic}</em></h2>
        </motion.div>
        <motion.p className="chapter-description" variants={fadeUp}>{description}</motion.p>
      </div>
    </motion.div>
  )
}

function App() {
  const reduceMotion = useReducedMotion()
  const [language, setLanguage] = useState(getInitialLanguage)
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    try {
      const saved = window.localStorage.getItem('azp-theme')
      if (saved === 'dark' || saved === 'light') return saved
    } catch {
      // Continue with the system preference.
    }
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })
  const [introVisible, setIntroVisible] = useState(() => {
    if (typeof window === 'undefined') return true

    const query = new URLSearchParams(window.location.search)
    if (query.has('skipIntro') || query.get('intro') === 'skip') return false

    try {
      return window.sessionStorage.getItem('azp-intro-seen') !== '1'
    } catch {
      return true
    }
  })
  const [printMode, setPrintMode] = useState(false)
  const [activeId, setActiveId] = useState('cover')
  const { scrollYProgress } = useScroll()
  const progressScale = useSpring(scrollYProgress, { stiffness: 100, damping: 25, mass: 0.25 })
  const pointerX = useMotionValue(-600)
  const pointerY = useMotionValue(-600)
  const pointerSpringX = useSpring(pointerX, { stiffness: 120, damping: 20, mass: 0.5 })
  const pointerSpringY = useSpring(pointerY, { stiffness: 120, damping: 20, mass: 0.5 })
  const year = useMemo(() => new Date().getFullYear(), [])

  const content = portfolioContent[language]
  const copy = uiCopy[language]
  const {
    profile,
    stats,
    principles,
    briefingLines,
    skills,
    projects,
    workflowStages,
    experience,
    education,
    professionalFocus,
    leadership = [],
  } = content
  const navItems = copy.nav.items
  const overlayVisible = introVisible && !printMode
  const experienceAudit = [
    `${String(experience.length).padStart(2, '0')} ${copy.counts.careers}`,
    `${String(education.length).padStart(2, '0')} ${copy.counts.education}`,
    `${String(leadership.length).padStart(2, '0')} ${copy.counts.community}`,
  ].join(' · ')

  const enterPortfolio = useCallback(() => {
    setIntroVisible(false)
    try {
      window.sessionStorage.setItem('azp-intro-seen', '1')
    } catch {
      // The portfolio still works when session storage is unavailable.
    }
  }, [])

  const replayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
    window.setTimeout(() => setIntroVisible(true), reduceMotion ? 0 : 350)
  }, [reduceMotion])

  const navigate = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  }, [reduceMotion])

  const printPortfolio = useCallback(async () => {
    flushSync(() => setPrintMode(true))
    await waitForPrintAssets()
    window.print()
  }, [])

  useEffect(() => {
    const handlePrintShortcut = (event) => {
      if (event.repeat || !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'p') return
      event.preventDefault()
      void printPortfolio()
    }

    window.addEventListener('keydown', handlePrintShortcut)
    return () => window.removeEventListener('keydown', handlePrintShortcut)
  }, [printPortfolio])

  useEffect(() => {
    const preloaders = projects.flatMap((project) => {
      const source = project.mediaKey ? projectMedia[project.mediaKey]?.images[0] : null
      if (!source) return []
      const image = new Image()
      image.src = source
      return image
    })

    return () => preloaders.forEach((image) => image.removeAttribute('src'))
  }, [projects])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = overlayVisible ? 'hidden' : previousOverflow

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [overlayVisible])

  useEffect(() => {
    const printMedia = window.matchMedia('print')
    const enterPrintMode = () => flushSync(() => setPrintMode(true))
    const exitPrintMode = () => flushSync(() => setPrintMode(false))
    const syncPrintMedia = (event) => event.matches ? enterPrintMode() : exitPrintMode()

    window.addEventListener('beforeprint', enterPrintMode)
    window.addEventListener('afterprint', exitPrintMode)
    printMedia.addEventListener?.('change', syncPrintMedia)

    return () => {
      window.removeEventListener('beforeprint', enterPrintMode)
      window.removeEventListener('afterprint', exitPrintMode)
      printMedia.removeEventListener?.('change', syncPrintMedia)
    }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    try {
      window.localStorage.setItem('azp-theme', theme)
    } catch {
      // Theme remains active for this session when storage is unavailable.
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#080b09' : '#dedfd8',
    )
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = copy.htmlLang
    document.title = content.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.meta.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', content.meta.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', content.meta.description)
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', content.meta.ogLocale)
    try {
      window.localStorage.setItem('azp-language', language)
    } catch {
      // English remains the default on the next visit when storage is unavailable.
    }
  }, [content.meta, copy.htmlLang, language])

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActiveId(visible.target.id)
      },
      { rootMargin: '-25% 0px -58% 0px', threshold: [0.05, 0.2, 0.45, 0.7] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [navItems])

  useEffect(() => {
    if (reduceMotion || !window.matchMedia('(pointer: fine)').matches) return undefined
    const move = (event) => {
      pointerX.set(event.clientX - 240)
      pointerY.set(event.clientY - 240)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [pointerX, pointerY, reduceMotion])

  return (
    <div className={`portfolio-shell${printMode ? ' is-printing' : ''}`} aria-busy={printMode || undefined}>
      <ArchiveIntro visible={overlayVisible} onEnter={enterPortfolio} profile={profile} copy={copy.intro} />
      <div className="print-preparing-status" role="status" aria-live="polite">
        <span><i /> {copy.header.preparingPrint}</span>
      </div>
      <a className="skip-link" href="#profile" tabIndex={overlayVisible ? -1 : undefined} aria-hidden={overlayVisible || undefined}>{copy.cover.skip}</a>
      <motion.div className="global-progress" style={{ scaleX: progressScale }} aria-hidden="true" />
      <div className="global-noise" aria-hidden="true" />
      <motion.div className="pointer-light" style={{ x: pointerSpringX, y: pointerSpringY }} aria-hidden="true" />

      <header className="archive-header" inert={overlayVisible ? true : undefined} aria-hidden={overlayVisible || undefined}>
        <button type="button" className="archive-brand" onClick={() => navigate('cover')} aria-label={copy.header.home}>
          <span>AZP</span>
          <div><b>{copy.header.dossier}</b><small>{copy.header.archive} / {profile.dossierId}</small></div>
        </button>
        <div className="archive-header-center">
          <span><i /> {copy.header.active}</span>
          <span>{profile.location.toUpperCase()}</span>
        </div>
        <div className="archive-header-actions">
          <a className="header-linkedin" href={profile.linkedIn} target="_blank" rel="noreferrer" aria-label={copy.header.linkedIn}><LinkedInIcon size={16} /></a>
          <a className="header-download" href={CV_PATH} download="Azis_Zuhri_Pratomo_CV_ATS.pdf" aria-label={copy.header.download} title={copy.header.download}><Download size={16} /></a>
          <button className="header-print" type="button" onClick={printPortfolio} aria-label={copy.header.print}><Printer size={16} /></button>
          <LanguageToggle language={language} setLanguage={setLanguage} copy={copy.language} />
          <ThemeToggle theme={theme} setTheme={setTheme} labels={{ light: copy.header.lightMode, dark: copy.header.darkMode }} />
        </div>
      </header>

      <AnimatePresence>
        {!overlayVisible && (
          <DossierNav
            items={navItems}
            activeId={activeId}
            progress={progressScale}
            onNavigate={navigate}
            onReplay={replayIntro}
            onPrint={printPortfolio}
            copy={copy.nav}
            cvPath={CV_PATH}
          />
        )}
      </AnimatePresence>

      <motion.main inert={overlayVisible ? true : undefined} aria-hidden={overlayVisible || undefined} initial={{ opacity: 0.86 }} animate={{ opacity: 1 }} transition={{ duration: 0.18 }}>
        <section id="cover" data-nav-section className="cover-section archive-page">
          <div className="page-registration-marks" aria-hidden="true"><i /><i /><i /><i /></div>
          <div className="cover-meta-row">
            <span>{copy.cover.portfolio}</span>
            <span>DOC_REF :: {profile.dossierId}</span>
            <span>{copy.cover.edition} :: {year}</span>
          </div>

          <div className="cover-grid">
            <motion.div className="cover-copy" variants={heroGroup} initial="hidden" animate={overlayVisible ? 'hidden' : 'visible'}>
              <motion.div className="cover-status" variants={heroItem}><i /> {profile.availability.toUpperCase()}</motion.div>
              <motion.p className="cover-kicker" variants={heroItem}>
                {copy.cover.disciplines.map((item) => <span key={item}>{item}<br /></span>)}
              </motion.p>
              <h1 className="cover-title" aria-label={profile.name}>
                <span className="cover-title-mask"><motion.span variants={heroItem}>AZIS ZUHRI</motion.span></span>
                <span className="cover-title-mask"><motion.em variants={heroItem}>PRATOMO</motion.em></span>
              </h1>
              <motion.p className="cover-intro" variants={heroItem}>{profile.intro}</motion.p>
              <motion.div className="cover-actions" variants={heroItem}>
                <button type="button" onClick={() => navigate('projects')}>{copy.cover.inspect} <ArrowRight size={17} aria-hidden="true" /></button>
                <a href={`mailto:${profile.email}`}>{copy.cover.contact} <ArrowUpRight size={15} aria-hidden="true" /></a>
                <a className="cover-cv-download" href={CV_PATH} download="Azis_Zuhri_Pratomo_CV_ATS.pdf">{copy.cover.download} <Download size={15} aria-hidden="true" /></a>
              </motion.div>
              <motion.div className="cover-credentials" variants={heroItem}>
                <div><small>{copy.cover.currentRole}</small><b>{profile.headline}</b></div>
                <div><small>{copy.cover.operatingMode}</small><b>{copy.cover.operatingValue}</b></div>
                <div><small>{copy.cover.base}</small><b><MapPin size={12} aria-hidden="true" /> {profile.location}</b></div>
              </motion.div>
            </motion.div>

            <div className="cover-identity-column">
              <div className="cover-case-label">{copy.cover.identityLabel}</div>
              <IdentityCard active={!overlayVisible} profile={profile} copy={copy.identity} />
              <div className="cover-stamp" aria-hidden="true">{copy.cover.stampTop}<br /><b>{copy.cover.stampMain}</b><span>AZP / {year}</span></div>
            </div>
          </div>

          <div className="cover-scroll-row">
            <button type="button" onClick={() => navigate('profile')}><ArrowDown size={15} aria-hidden="true" /> {copy.cover.scroll}</button>
            <span>{copy.cover.volume}</span>
          </div>
        </section>

        <div className="archive-ticker" aria-label={copy.cover.tickerAria}>
          <div>{[...copy.cover.ticker, ...copy.cover.ticker].map((item, index) => <span key={`${item}-${index}`}><i /> {item}</span>)}</div>
        </div>

        <section id="profile" data-nav-section className="profile-section archive-page chapter-page">
          <SectionHeading {...copy.sections.profile} />
          <div className="profile-story-grid">
            <motion.div className="profile-narrative" variants={fadeUp} initial="hidden" whileInView="visible" viewport={revealViewport}>
              <span>{copy.profile.abstract}</span>
              <p>{profile.summary}</p><p>{profile.current}</p>
              <div className="profile-signature"><span>AZP</span><div><b>{profile.name}</b><small>{copy.profile.signature}</small></div></div>
            </motion.div>
            <motion.div className="profile-stats" variants={stagger} initial="hidden" whileInView="visible" viewport={revealViewport}>
              {stats.map((stat, index) => <motion.div key={stat.label} variants={fadeUp}><span>0{index + 1}</span><strong>{stat.value}</strong><p>{stat.label}</p></motion.div>)}
            </motion.div>
          </div>

          <div className="profile-briefing-grid">
            <BriefingPanel lines={briefingLines} copy={copy.briefing} />
            <motion.div className="principles-ledger" variants={stagger} initial="hidden" whileInView="visible" viewport={revealViewport}>
              <div className="principles-ledger-head"><Sparkles size={16} aria-hidden="true" /> {copy.profile.principles}</div>
              {principles.map((principle) => <motion.article key={principle.id} variants={fadeUp}><span>{principle.id}</span><div><h3>{principle.title}</h3><p>{principle.text}</p></div></motion.article>)}
            </motion.div>
          </div>
        </section>

        <section id="skills" data-nav-section className="skills-section archive-page chapter-page">
          <SectionHeading {...copy.sections.skills} audit={`${String(skills.length).padStart(2, '0')} ${copy.counts.capabilities}`} />
          <SkillsMatrix skills={skills} copy={copy.skills} printMode={printMode} />
        </section>

        <section id="projects" data-nav-section className="projects-section archive-page chapter-page">
          <SectionHeading {...copy.sections.projects} audit={`${String(projects.length).padStart(2, '0')} ${copy.counts.cases}`} />
          <ProjectDeck projects={projects} copy={copy.projects} printMode={printMode} />
        </section>

        <section id="workflow" data-nav-section className="workflow-section archive-page chapter-page">
          <SectionHeading {...copy.sections.workflow} audit={`${String(workflowStages.length).padStart(2, '0')} ${copy.counts.stages}`} />
          <WorkflowConsole stages={workflowStages} copy={copy.workflow} printMode={printMode} />
        </section>

        <section id="experience" data-nav-section className="records-section archive-page chapter-page">
          <SectionHeading {...copy.sections.experience} audit={experienceAudit} />
          <div className="career-ledger">
            {experience.map((item, index) => (
              <motion.article className="career-record" key={item.code} variants={fadeLeft} initial="hidden" whileInView="visible" viewport={revealViewport}>
                <div className="career-record-code"><span>{item.code}</span><i>{String(experience.length - index).padStart(2, '0')}</i></div>
                <div className="career-record-time"><span>{item.period}</span>{item.current && <b><i /> {copy.experience.current}</b>}</div>
                <div className="career-record-title"><p>{item.company}</p><h3>{item.role}</h3><div>{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
                <div className="career-record-detail"><p>{item.summary}</p><ul>{item.highlights.map((highlight) => <li key={highlight}><Check size={14} aria-hidden="true" /> {highlight}</li>)}</ul></div>
              </motion.article>
            ))}
          </div>

          <div className="foundation-grid">
            <motion.section className="foundation-panel" aria-labelledby="education-records-title" variants={fadeUp} initial="hidden" whileInView="visible" viewport={revealViewport}>
              <h3 className="foundation-panel-head" id="education-records-title"><GraduationCap size={17} aria-hidden="true" /> {copy.experience.academic}</h3>
              {education.map((item) => <article key={item.code}><span>{item.code} / {item.period}</span><h4>{item.degree}</h4><p>{item.school}</p>{item.note && <small>{item.note}</small>}</article>)}
            </motion.section>
            <motion.section className="foundation-panel" aria-labelledby="core-competencies-title" variants={fadeUp} initial="hidden" whileInView="visible" viewport={revealViewport}>
              <h3 className="foundation-panel-head" id="core-competencies-title"><Focus size={17} aria-hidden="true" /> {copy.experience.focus}</h3>
              {professionalFocus.map((item) => <article className="leadership-record" key={item.id}><span>{item.id}</span><h4>{item.title}</h4><p>{item.text}</p></article>)}
            </motion.section>
            {leadership.length > 0 && (
              <motion.section className="foundation-panel foundation-panel-leadership" aria-labelledby="organization-community-title" variants={fadeUp} initial="hidden" whileInView="visible" viewport={revealViewport}>
                <h3 className="foundation-panel-head" id="organization-community-title"><Users size={17} aria-hidden="true" /> {copy.experience.leadership}</h3>
                <div className="foundation-panel-records">
                  {leadership.map((item) => (
                    <article className="leadership-record" key={item.id}>
                      <span>{item.id}{item.period ? ` / ${item.period}` : ''}</span>
                      <h4>{item.title}</h4>
                      {item.organization && <p className="foundation-record-organization">{item.organization}</p>}
                      <p>{item.text}</p>
                    </article>
                  ))}
                </div>
              </motion.section>
            )}
          </div>
        </section>

        <section id="contact" data-nav-section className="contact-section archive-page chapter-page">
          <SectionHeading {...copy.sections.contact} />
          <ContactDispatch profile={profile} copy={copy.contact} />
          <div className="contact-final-mark">
            <div><Radio size={15} aria-hidden="true" /><span>{copy.final.status}</span><b>{profile.availability}</b></div>
            <div><BriefcaseBusiness size={15} aria-hidden="true" /><span>{copy.final.role}</span><b>{profile.headline}</b></div>
            <div><MapPin size={15} aria-hidden="true" /><span>{copy.final.base}</span><b>{profile.location}</b></div>
          </div>
        </section>
      </motion.main>

      <footer className="archive-footer" inert={overlayVisible ? true : undefined} aria-hidden={overlayVisible || undefined}>
        <div><span>AZP</span><b>{profile.name.toUpperCase()}</b></div>
        <p>{copy.footer.label}</p>
        <div className="archive-footer-links">
          <a href={`mailto:${profile.email}`}><Mail size={14} aria-hidden="true" /> {copy.footer.email}</a>
          <a href={profile.linkedIn} target="_blank" rel="noreferrer"><LinkedInIcon size={14} aria-hidden="true" /> {copy.footer.linkedIn}</a>
          <a href={CV_PATH} download="Azis_Zuhri_Pratomo_CV_ATS.pdf"><Download size={14} aria-hidden="true" /> {copy.nav.download}</a>
          <button type="button" onClick={() => navigate('cover')}>{copy.footer.back} <ArrowUpRight size={13} aria-hidden="true" /></button>
        </div>
        <small>© {year} / DOC_REF::{profile.dossierId}</small>
      </footer>
    </div>
  )
}

export default App

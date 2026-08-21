import { motion } from 'framer-motion'

export default function LanguageToggle({ language, setLanguage, copy }) {
  const nextLanguage = language === 'en' ? 'id' : 'en'

  return (
    <motion.button
      type="button"
      className="language-toggle"
      whileTap={{ scale: 0.94 }}
      aria-label={copy.switchTo}
      title={copy.switchTo}
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
      onClick={() => setLanguage(nextLanguage)}
    >
      <span className={language === 'en' ? 'is-active' : ''}>EN</span>
      <i aria-hidden="true" />
      <span className={language === 'id' ? 'is-active' : ''}>ID</span>
    </motion.button>
  )
}

import { Moon, Sun } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ThemeToggle({ theme, setTheme, labels }) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  const label = labels[nextTheme]

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.9 }}
      className="icon-button"
      aria-label={label}
      title={label}
      onClick={() => setTheme(nextTheme)}
    >
      {theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
    </motion.button>
  )
}

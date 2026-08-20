import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const [isVisible, setIsVisible] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  // Handle route change and hash scrolling
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const element = document.getElementById(id)
      if (element) {
        const headerOffset = 90
        const elementPosition = element.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        })
        return
      }
    }

    // Default: instant or smooth reset to top on navigation
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [pathname, hash])

  // Track scroll position and scroll percentage for smooth indicator
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const currentScroll = window.scrollY

      if (totalScroll > 0) {
        const progress = Math.min(100, Math.max(0, (currentScroll / totalScroll) * 100))
        setScrollProgress(progress)
      }

      setIsVisible(currentScroll > 250)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  // Calculate SVG stroke dash values for the 360 ring
  const radius = 20
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          id="scroll-to-top-button"
          onClick={scrollToTop}
          className="scrollToTopBtn"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          aria-label={`Scroll to top (${Math.round(scrollProgress)}% scrolled)`}
          title="Back to top"
        >
          {/* Circular Progress Ring */}
          <svg className="scrollProgressSvg" width="52" height="52" viewBox="0 0 52 52">
            <circle
              className="scrollProgressBg"
              cx="26"
              cy="26"
              r={radius}
              strokeWidth="3"
            />
            <circle
              className="scrollProgressFill"
              cx="26"
              cy="26"
              r={radius}
              strokeWidth="3"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>

          {/* Arrow Icon */}
          <ArrowUp className="scrollArrowIcon" size={20} strokeWidth={2.5} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default ScrollToTop


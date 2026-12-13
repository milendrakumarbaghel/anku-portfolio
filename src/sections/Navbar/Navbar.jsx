import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, stagger, useIsPresent } from 'motion/react'
import { ArrowUpRight, Download, Menu, X } from 'lucide-react'
import { PortraitMark } from '@/components/common/PortraitMark'
import { Magnetic } from '@/components/animations'
import { animation } from '@/config/animation.config'
import { contact } from '@/data/contact'
import { navigation, sectionParents } from '@/data/navigation'
import { profile } from '@/data/profile'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import { cn } from '@/utils/cn'
import { getLenis, scrollToSection } from '@/utils/scroll'
import './navbar.css'

const ids = navigation.map((item) => item.id)

// Tracks scroll position and direction from Lenis when active, or native scrolling otherwise.
function useScrollState() {
  const [state, setState] = useState({ scrolled: false, hidden: false })
  useEffect(() => {
    let last = window.scrollY
    let frame = 0
    function update() {
      frame = 0
      const y = window.scrollY
      const delta = y - last
      if (Math.abs(delta) < 6) return
      last = y
      setState({ scrolled: y > 24, hidden: delta > 0 && y > window.innerHeight * 0.6 })
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])
  return state
}

function ContactAction({ className, onNavigate }) {
  if (contact.resume) {
    return (
      <a href={contact.resume.href} download className={cn('nav-cta', className)}>
        <Download size={16} aria-hidden="true" />
        Résumé
      </a>
    )
  }
  return (
    <a href="#contact" className={cn('nav-cta', className)} onClick={onNavigate}>
      Let’s Connect
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  )
}

function MobileMenu({ active, onClose }) {
  const panel = useRef(null)
  const restoreFocus = useRef(true)
  const present = useIsPresent()
  const { reducedMotion } = useMotionPreferences()
  // Release the trap as soon as the exit starts so navigation can scroll and move focus.
  useFocusTrap(panel, present, { onEscape: onClose, restoreFocus })

  function navigate(event, id) {
    event.preventDefault()
    restoreFocus.current = false
    onClose()
    setTimeout(() => scrollToSection(id, { smooth: !reducedMotion }), 30)
  }

  return (
    <motion.div
      className="mobile-menu-backdrop"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : animation.duration.base }}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <motion.div
        ref={panel}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="mobile-menu"
        initial={reducedMotion ? false : { opacity: 0, y: -16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.98 }}
        transition={{ duration: animation.duration.base, ease: animation.ease }}
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-3">
            <PortraitMark className="size-9" />
            <span className="font-display font-semibold">{profile.name}</span>
          </span>
          <button
            type="button"
            className="nav-icon-button"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <motion.ul
          className="mt-6 grid gap-1"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { delayChildren: stagger(0.04) } } }}
        >
          {navigation.map((item, index) => (
            <motion.li
              key={item.id}
              variants={{ hidden: { opacity: 0, x: -12 }, visible: { opacity: 1, x: 0 } }}
              transition={{ duration: animation.duration.base, ease: animation.ease }}
            >
              <a
                href={`#${item.id}`}
                className="mobile-menu-link"
                aria-current={active === item.id ? 'true' : undefined}
                onClick={(event) => navigate(event, item.id)}
              >
                <span className="technical text-muted">{String(index + 1).padStart(2, '0')}</span>
                {item.label}
              </a>
            </motion.li>
          ))}
        </motion.ul>
        <div className="mt-6 flex items-center justify-end gap-3 border-t border-line pt-5">
          <ContactAction onNavigate={(event) => navigate(event, 'contact')} />
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Navbar({ visible = true }) {
  const active = useActiveSection(ids, sectionParents)
  const { scrolled, hidden } = useScrollState()
  const [open, setOpen] = useState(false)
  const [focusWithin, setFocusWithin] = useState(false)
  const { reducedMotion } = useMotionPreferences()
  const concealed = hidden && !open && !focusWithin && !reducedMotion

  useEffect(() => {
    // Close the mobile menu if the viewport grows to the desktop layout.
    const media = window.matchMedia('(min-width: 1024px)')
    const close = () => media.matches && setOpen(false)
    media.addEventListener('change', close)
    return () => media.removeEventListener('change', close)
  }, [])

  return (
    <>
      <motion.header
        data-page-shell
        className="site-header"
        data-scrolled={scrolled}
        initial={false}
        animate={{ y: concealed ? '-140%' : 0, opacity: visible ? 1 : 0 }}
        transition={{ duration: animation.duration.reveal, ease: animation.ease }}
        onFocus={() => setFocusWithin(true)}
        onBlur={(event) =>
          !event.currentTarget.contains(event.relatedTarget) && setFocusWithin(false)
        }
      >
        <nav aria-label="Primary" className="site-nav">
          <a href="#home" className="nav-brand" onClick={() => getLenis()?.start()}>
            <PortraitMark />
            <span className="font-display text-[1.0625rem] font-semibold tracking-[-0.02em] max-sm:sr-only">
              {profile.name}
            </span>
          </a>

          <ul className="nav-links">
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="nav-link"
                  aria-current={active === item.id ? 'true' : undefined}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="nav-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Magnetic className="max-sm:hidden">
              <ContactAction />
            </Magnetic>
            <button
              type="button"
              className="nav-icon-button lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </motion.header>
      <AnimatePresence>
        {open && <MobileMenu active={active} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  )
}

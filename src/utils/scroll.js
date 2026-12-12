// One registry for the active Lenis instance so navigation, dialogs and menus
// can cooperate with smooth scrolling without competing scroll systems.
let lenis = null
let locks = 0

export function setLenis(instance) {
  lenis = instance
}

export function getLenis() {
  return lenis
}

function headerOffset() {
  const value = getComputedStyle(document.documentElement).getPropertyValue('--header-offset')
  return parseFloat(value) || 0
}

function focusTarget(element) {
  const focusable = element.matches('a, button, input, select, textarea, [tabindex]')
  if (!focusable) element.setAttribute('tabindex', '-1')
  element.focus({ preventScroll: true })
}

// Scrolls to an element (or the top when `id` is empty), then moves focus so keyboard
// and screen reader users continue from the destination.
export function scrollToSection(id, { smooth = true, updateHash = true } = {}) {
  const element = id ? document.getElementById(id) : document.body
  if (!element) return false
  const onComplete = () =>
    id ? focusTarget(element) : document.getElementById('top')?.focus({ preventScroll: true })

  if (updateHash) {
    const url = id ? `#${id}` : window.location.pathname + window.location.search
    window.history.pushState(null, '', url)
  }

  if (lenis && smooth) {
    lenis.scrollTo(id ? element : 0, {
      offset: id ? -headerOffset() : 0,
      duration: 1.1,
      onComplete,
    })
    return true
  }

  const top = id ? element.getBoundingClientRect().top + window.scrollY - headerOffset() : 0
  window.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' })
  onComplete()
  return true
}

export function lockScroll() {
  locks += 1
  if (locks === 1) {
    lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
  }
  return () => {
    locks = Math.max(0, locks - 1)
    if (locks === 0) {
      document.documentElement.style.overflow = ''
      lenis?.start()
    }
  }
}

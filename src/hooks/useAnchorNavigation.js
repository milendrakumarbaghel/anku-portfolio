import { useEffect } from 'react'
import { scrollToSection } from '@/utils/scroll'

// Routes every same-page fragment link through one handler so the header offset,
// smooth scrolling and focus movement behave the same with and without Lenis.
export function useAnchorNavigation(reducedMotion) {
  useEffect(() => {
    function onClick(event) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return
      const link = event.target.closest?.('a[href^="#"]')
      if (!link) return
      const id = decodeURIComponent(link.getAttribute('href').slice(1))
      if (id && !document.getElementById(id)) return
      event.preventDefault()
      scrollToSection(id === 'top' ? '' : id, { smooth: !reducedMotion })
    }

    function onPopState() {
      const id = decodeURIComponent(window.location.hash.slice(1))
      scrollToSection(id, { smooth: false, updateHash: false })
    }

    document.addEventListener('click', onClick)
    window.addEventListener('popstate', onPopState)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('popstate', onPopState)
    }
  }, [reducedMotion])
}

// Honors a deep link once the page content exists.
export function useInitialHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    const frame = requestAnimationFrame(() =>
      scrollToSection(id, { smooth: false, updateHash: false }),
    )
    return () => cancelAnimationFrame(frame)
  }, [])
}

import { useEffect, useEffectEvent } from 'react'
import { lockScroll } from '@/utils/scroll'

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

// Modal behavior for dialogs and the mobile menu: traps Tab, closes on Escape, makes the rest
// of the page inert, locks scrolling, and returns focus to the element that opened it.
// Set `restoreFocus.current = false` before closing when focus will move elsewhere (e.g. a link).
export function useFocusTrap(
  ref,
  active,
  { onEscape, inertSelector = '[data-page-shell]', initialFocus, restoreFocus } = {},
) {
  const escape = useEffectEvent(() => onEscape?.())
  const shouldRestore = useEffectEvent(() => restoreFocus?.current ?? true)

  useEffect(() => {
    if (!active) return
    const container = ref.current
    const opener = document.activeElement
    const shells = [...document.querySelectorAll(inertSelector)].filter(
      (node) => !node.contains(container),
    )
    shells.forEach((node) => node.setAttribute('inert', ''))
    const unlock = lockScroll()

    const first = initialFocus?.current ?? container.querySelector(focusableSelector) ?? container
    first.focus({ preventScroll: true })

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        event.stopPropagation()
        escape()
        return
      }
      if (event.key !== 'Tab') return
      const items = [...container.querySelectorAll(focusableSelector)].filter(
        (node) => node.offsetParent !== null,
      )
      if (!items.length) return
      const firstItem = items[0]
      const lastItem = items.at(-1)
      if (
        event.shiftKey &&
        (document.activeElement === firstItem || !container.contains(document.activeElement))
      ) {
        event.preventDefault()
        lastItem.focus()
      } else if (
        !event.shiftKey &&
        (document.activeElement === lastItem || !container.contains(document.activeElement))
      ) {
        event.preventDefault()
        firstItem.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      shells.forEach((node) => node.removeAttribute('inert'))
      unlock()
      if (shouldRestore() && opener instanceof HTMLElement && opener.isConnected)
        opener.focus({ preventScroll: true })
    }
  }, [active, ref, inertSelector, initialFocus])
}

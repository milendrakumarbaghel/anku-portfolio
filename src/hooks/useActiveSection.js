import { useEffect, useState } from 'react'

// Reports the section crossing the reading line just below the floating header.
export function useActiveSection(ids, parents = {}) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const visible = new Map()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting)
        const current = [...document.querySelectorAll('main > section[id]')].find((section) =>
          visible.get(section.id),
        )
        if (current) setActive(parents[current.id] ?? current.id)
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [parents])

  return active
}

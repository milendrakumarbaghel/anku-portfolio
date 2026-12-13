import { useRef } from 'react'
import { ArrowUp } from 'lucide-react'
import { gsap, useGSAP } from '@/components/animations/gsap'
import { PortraitMark } from '@/components/common/PortraitMark'
import { LinkedInIcon } from '@/components/ui/TechIcon'
import { contact } from '@/data/contact'
import { navigation } from '@/data/navigation'
import { profile } from '@/data/profile'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import './footer.css'

export function Footer() {
  const root = useRef(null)
  const { reducedMotion } = useMotionPreferences()
  const year = new Date().getFullYear()

  useGSAP(
    () => {
      if (reducedMotion) return
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: 'top 95%', once: true } })
        .from('.footer-line', { scaleX: 0, duration: 1.4, ease: 'power3.inOut' })
        .from(
          '.footer-wordmark span',
          { yPercent: 100, opacity: 0, duration: 1, stagger: 0.04, ease: 'power4.out' },
          0.2,
        )
    },
    { scope: root, dependencies: [reducedMotion], revertOnUpdate: true },
  )

  return (
    <footer ref={root} data-page-shell className="site-footer">
      <span className="footer-line" aria-hidden="true" />
      <div className="container-shell max-w-page">
        <div className="footer-top">
          <div className="flex items-center gap-4">
            <PortraitMark className="size-12" />
            <div>
              <p className="font-display text-lg font-semibold">{profile.name}</p>
              <p className="body-sm text-muted">
                {profile.role} · {profile.specialization.slice(0, 2).join(' | ')}
              </p>
            </div>
          </div>
          <nav aria-label="Footer">
            <ul className="footer-nav">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <a
              className="nav-icon-button"
              href={contact.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <LinkedInIcon size={18} />
            </a>
            <a className="nav-icon-button" href="#top" aria-label="Back to top">
              <ArrowUp size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="footer-wordmark" aria-hidden="true">
          {profile.name.split('').map((letter, index) => (
            <span key={index}>{letter === ' ' ? ' ' : letter}</span>
          ))}
        </p>

        <div className="footer-bottom">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="technical">{profile.location}</p>
        </div>
      </div>
    </footer>
  )
}

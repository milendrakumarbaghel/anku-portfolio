import { ArrowUp, ArrowUpRight, Download, Mail, MapPin } from 'lucide-react'
import { RevealText, ScrollReveal, StaggerContainer, StaggerItem } from '@/components/animations'
import { InteractiveCard } from '@/components/ui/Cards'
import { MagneticButton } from '@/components/ui'
import { LinkedInIcon } from '@/components/ui/TechIcon'
import { AmbientGlow, GridBackground } from '@/components/effects'
import { contact } from '@/data/contact'
import './contact.css'

function ContactCard({ icon, label, value, href, external, download }) {
  const content = (
    <>
      <span className="contact-icon">{icon}</span>
      <span className="grid gap-0.5">
        <span className="technical text-muted">{label}</span>
        <span className="contact-value">{value}</span>
      </span>
      {href && <ArrowUpRight size={18} aria-hidden="true" className="contact-arrow" />}
    </>
  )
  return (
    <InteractiveCard tilt={false} className="contact-card">
      {href ? (
        <a
          className="contact-link"
          href={href}
          download={download}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {content}
          {external && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
      ) : (
        <div className="contact-link">{content}</div>
      )}
    </InteractiveCard>
  )
}

export function Contact() {
  const words = contact.title.split(' ')
  return (
    <section
      id="contact"
      className="contact relative isolate overflow-clip py-section"
      aria-labelledby="contact-title"
    >
      <AmbientGlow className="contact-glow" />
      <GridBackground className="contact-grid" />
      <div className="container-shell max-w-page">
        <div className="mx-auto max-w-[52rem] text-center">
          <ScrollReveal>
            <p className="technical flex items-center justify-center gap-3 text-accent">
              <span className="text-muted">08</span>
              <span aria-hidden="true" className="h-px w-8 bg-accent/70" />
              Contact
            </p>
          </ScrollReveal>
          <h2 id="contact-title" className="contact-title" aria-label={contact.title}>
            {words.map((word, index) => (
              <RevealText
                key={`${word}-${index}`}
                delay={index * 0.06}
                aria-hidden="true"
                className={index >= words.length - 1 ? 'gradient-text' : undefined}
              >
                {word}
                {index < words.length - 1 ? ' ' : ''}
              </RevealText>
            ))}
          </h2>
          <ScrollReveal delay={0.15}>
            <p className="body-lg mx-auto mt-6 max-w-[38rem] text-secondary">{contact.message}</p>
          </ScrollReveal>
        </div>

        <StaggerContainer className="contact-grid-cards">
          <StaggerItem>
            <ContactCard
              icon={<LinkedInIcon size={22} />}
              label={contact.linkedin.label}
              value={contact.linkedin.handle}
              href={contact.linkedin.href}
              external
            />
          </StaggerItem>
          {contact.email && (
            <StaggerItem>
              <ContactCard
                icon={<Mail size={22} aria-hidden="true" />}
                label="Email"
                value={contact.email}
                href={`mailto:${contact.email}`}
              />
            </StaggerItem>
          )}
          {contact.resume && (
            <StaggerItem>
              <ContactCard
                icon={<Download size={22} aria-hidden="true" />}
                label="Résumé"
                value={contact.resume.label}
                href={contact.resume.href}
                download
              />
            </StaggerItem>
          )}
          <StaggerItem>
            <ContactCard
              icon={<MapPin size={22} aria-hidden="true" />}
              label="Location"
              value={contact.location}
            />
          </StaggerItem>
        </StaggerContainer>

        <ScrollReveal className="mt-10 flex justify-center">
          <MagneticButton variant="secondary" href="#top">
            <ArrowUp size={18} aria-hidden="true" />
            Back to top
          </MagneticButton>
        </ScrollReveal>
      </div>
    </section>
  )
}

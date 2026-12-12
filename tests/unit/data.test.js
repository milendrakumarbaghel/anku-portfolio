import { describe, expect, it } from 'vitest'
import { about } from '@/data/about'
import { metrics, strengths } from '@/data/achievements'
import { contact } from '@/data/contact'
import { education } from '@/data/education'
import { experience } from '@/data/experience'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { skills } from '@/data/skills'

describe('résumé-backed portfolio content', () => {
  it('enforces identity and contact publication gates', () => {
    expect(profile.name).toBe('Ankita Rajpoot')
    expect(profile.role).toBe('Backend Developer')
    expect(profile.location).toBe('Indore, Madhya Pradesh, India')
    expect(contact.linkedin.href).toBe('https://www.linkedin.com/in/ankita-rajpoot-403874217/')
    expect(contact.email).toBeNull()
    expect(contact.resume).toBeNull()
    expect(JSON.stringify(contact)).not.toMatch(/95843|anku2001raj/)
  })

  it('matches verified achievement figures and strengths', () => {
    expect(metrics.map((m) => `${m.prefix ?? ''}${m.value}${m.suffix ?? ''}`)).toEqual([
      '4+',
      '50K+',
      '7',
      '1 → 10',
    ])
    expect(strengths).toHaveLength(4)
    expect(about.paragraphs.join(' ')).toContain('50,000')
  })

  it('orders experience reverse-chronologically with verified roles and dates', () => {
    expect(experience).toHaveLength(2)
    expect(experience[0].company).toBe('Elegant MicroWeb')
    expect(experience[0].period.start).toBe('April 2024')
    expect(experience[0].period.end).toBe('Present')
    expect(experience[1].company).toBe('Defenzelite')
    expect(experience[1].period.start).toBe('October 2021')
    expect(experience[1].period.end).toBe('March 2024')
    expect(experience[1].roles.map((r) => r.title)).toEqual([
      'PHP/Laravel Developer',
      'Project Lead Developer',
    ])
  })

  it('contains all six projects with accurate stack boundaries', () => {
    expect(projects.map((p) => p.name)).toEqual([
      'Bettor Fantasy',
      'TaTracker',
      'SoulGreen',
      'Employee Management System',
      'Oncofix',
      'RRCT',
    ])
    expect(projects[0].featured).toBe(true)
    // Defenzelite projects omit unconfirmed per-project stack tags
    for (const def of projects.filter((p) => p.employer === 'Defenzelite')) {
      expect(def.technologies).toEqual([])
    }
  })

  it('omits fabricated skill proficiency percentages and preserves accurate education', () => {
    for (const skill of skills) {
      expect(skill).not.toHaveProperty('percentage')
      expect(skill).not.toHaveProperty('level')
    }
    expect(education).toHaveLength(2)
    expect(education[0].institution).toContain('RGPV')
    expect(education[0].period).toBe('July 2023 – June 2025')
    expect(education[1].institution).toContain('Makhanlal Chaturvedi')
    expect(education[1].period).toBe('July 2018 – June 2021')
  })
})

import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MotionPreferencesProvider } from '@/providers/MotionPreferencesProvider'
import { Achievements } from '@/sections/Achievements/Achievements'
import { Architecture } from '@/sections/Architecture/Architecture'
import { Contact } from '@/sections/Contact/Contact'
import { Experience } from '@/sections/Experience/Experience'
import { Footer } from '@/sections/Footer/Footer'
import { Projects } from '@/sections/Projects/Projects'
import { Skills } from '@/sections/Skills/Skills'

function renderWithMotion(ui) {
  return render(<MotionPreferencesProvider>{ui}</MotionPreferencesProvider>)
}

describe('portfolio interactive sections (reduced-motion / static DOM)', () => {
  it('renders final achievement figures immediately in reduced motion', () => {
    renderWithMotion(<Achievements />)
    expect(screen.getByText('4+')).toBeTruthy()
    expect(screen.getByText('50K+')).toBeTruthy()
    expect(screen.getAllByText('7').length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('1 → 10')).toBeTruthy()
  })

  it('filters skills by category and updates the skill detail panel', async () => {
    renderWithMotion(<Skills />)
    const detail = document.getElementById('skill-detail')
    expect(detail.querySelector('h3').textContent).toBe('Laravel')

    fireEvent.click(screen.getByRole('button', { name: 'Database' }))
    await waitFor(() => expect(detail.querySelector('h3').textContent).toBe('MySQL'))

    fireEvent.click(screen.getByRole('button', { name: 'SQL' }))
    await waitFor(() => expect(detail.querySelector('h3').textContent).toBe('SQL'))
  })

  it('toggles additional experience responsibilities accessibly', () => {
    renderWithMotion(<Experience />)
    const toggles = screen.getAllByRole('button', { name: /All responsibilities/i })
    expect(toggles).toHaveLength(2)
    expect(toggles[0].getAttribute('aria-expanded')).toBe('false')

    fireEvent.click(toggles[0])
    expect(toggles[0].getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByText(/Maintain the Angular-based admin panel/i)).toBeTruthy()
  })

  it('opens, navigates, and closes case study dialogs via keyboard Escape', async () => {
    renderWithMotion(<Projects />)
    const trigger = screen.getByRole('button', { name: /Read the Bettor Fantasy case study/i })
    fireEvent.click(trigger)

    const dialog = screen.getByRole('dialog')
    expect(dialog.getAttribute('aria-modal')).toBe('true')
    expect(screen.getByText('Case study 01 / 06')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Next case study' }))
    expect(screen.getByText('Case study 02 / 06')).toBeTruthy()
    expect(dialog.querySelector('#case-title').textContent).toBe('TaTracker')

    fireEvent.keyDown(dialog, { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })

  it('steps through payment workflow and inspects components in Backend Architecture', () => {
    renderWithMotion(<Architecture />)
    fireEvent.click(screen.getByRole('button', { name: /Payment Workflow/i }))
    expect(screen.getByText(/Payment Workflow · 9 stages/i)).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Next stage' }))
    expect(screen.getByText('Stage 1 of 9')).toBeTruthy()
    expect(screen.getByText('Deposit requested')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /06\s*Payments/i }))
    expect(screen.getByText('Stage 6 of 9')).toBeTruthy()
    expect(screen.getByText('Gateway authorizes')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(screen.getByText(/Payment Workflow · 9 stages/i)).toBeTruthy()
  })

  it('renders safe LinkedIn contact channel and dynamic copyright year', () => {
    renderWithMotion(
      <>
        <Contact />
        <Footer />
      </>,
    )
    const linkedinLinks = screen.getAllByRole('link', { name: /LinkedIn/i })
    expect(linkedinLinks.length).toBeGreaterThanOrEqual(2)
    for (const link of linkedinLinks) {
      expect(link.getAttribute('rel')).toBe('noopener noreferrer')
      expect(link.getAttribute('href')).toBe(
        'https://www.linkedin.com/in/ankita-rajpoot-403874217/',
      )
    }
    expect(
      screen.getByText(new RegExp(`© ${new Date().getFullYear()} Ankita Rajpoot`)),
    ).toBeTruthy()
  })
})

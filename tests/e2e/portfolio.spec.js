import { expect, test } from '@playwright/test'

const VIEWPORTS = [
  { width: 2560, height: 1440 },
  { width: 1920, height: 1080 },
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
  { width: 430, height: 932 },
  { width: 390, height: 844 },
  { width: 375, height: 812 },
  { width: 320, height: 568 },
]

test.describe('Ankita Rajpoot Portfolio E2E', () => {
  test('renders preloader, skips cleanly, and supports core interactive flows with WebGL', async ({
    page,
  }) => {
    // Software WebGL (SwiftShader) in headless Chromium runs CPU-bound when all 3 scenes mount.
    test.setTimeout(90_000)
    const pageErrors = []
    const consoleErrors = []
    page.on('pageerror', (err) => pageErrors.push(err.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })

    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/', { waitUntil: 'load' })

    const preloader = page.locator('.preloader')
    await expect(preloader).toBeVisible()
    await page.getByRole('button', { name: 'Skip intro' }).click()
    await expect(preloader).toHaveAttribute('hidden', '')

    // Hero identity and WebGL scene
    await expect(page.locator('#hero-title')).toContainText('Ankita Rajpoot.')
    await expect(page.locator('.hero-portrait img')).toHaveJSProperty('complete', true)
    await expect
      .poll(async () => page.locator('.hero-scene').getAttribute('data-scene-state'), {
        timeout: 15_000,
      })
      .toBe('ready')
    await expect(page.locator('.hero-stage .tech-tile svg')).toHaveCount(5)

    // Reload preserves skipped state in same session
    await page.reload({ waitUntil: 'load' })
    await expect(page.locator('.preloader')).toHaveCount(0)

    // Skills filtering & selection
    await page.locator('#skills').scrollIntoViewIfNeeded()
    await expect(page.locator('.skills-stage [data-scene-state]')).toHaveAttribute(
      'data-scene-state',
      'ready',
      { timeout: 15_000 },
    )
    await expect(page.locator('.skills-node .tech-tile svg')).toHaveCount(7)
    const angular = page.getByRole('button', { name: 'Select Angular' })
    await angular.focus()
    await page.keyboard.press('Enter')
    await expect(angular).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('#skill-detail h3')).toHaveText('Angular')
    await page.getByRole('button', { name: 'Database', exact: true }).click()
    await expect(page.locator('#skill-detail h3')).toHaveText('MySQL')
    await page.getByRole('button', { name: 'SQL', exact: true }).click()
    await expect(page.locator('#skill-detail h3')).toHaveText('SQL')

    // Experience expand/collapse
    await page.locator('#experience').scrollIntoViewIfNeeded()
    const toggle = page.locator('.experience-toggle').first()
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await expect(toggle).toContainText('Show less')

    // Projects dialog & focus restoration
    await page.locator('#projects').scrollIntoViewIfNeeded()
    const opener = page.getByRole('button', { name: /Read the Bettor Fantasy case study/i })
    await opener.click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await page.getByRole('button', { name: 'Next case study' }).click()
    await expect(dialog.locator('#case-title')).toHaveText('TaTracker')
    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
    await expect(opener).toBeFocused()

    // Architecture request simulation
    await page.locator('#architecture').scrollIntoViewIfNeeded()
    await page.getByRole('button', { name: /Payment Workflow/i }).click()
    await page.getByRole('button', { name: 'Play request' }).click()
    await expect(page.locator('.arch-status')).toHaveAttribute('data-status', 'running')
    await page.getByRole('button', { name: 'Pause', exact: true }).click()
    await expect(page.locator('.arch-status')).toHaveAttribute('data-status', 'paused')
    await page.getByRole('button', { name: 'Next stage' }).click()
    await page.getByRole('button', { name: 'Reset' }).click()
    await expect(page.locator('.arch-status')).toHaveAttribute('data-status', 'idle')

    // Contact & Back to top
    await page.locator('#contact').scrollIntoViewIfNeeded()
    await expect(page.getByRole('link', { name: /ankita-rajpoot-403874217/i })).toBeVisible()
    await page.getByRole('link', { name: 'Back to top' }).first().click()
    await expect.poll(async () => page.evaluate(() => window.scrollY)).toBeLessThan(120)

    // Animations remain enabled without a navbar play/pause toggle
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'full')
    await expect(
      page.getByRole('button', { name: /Pause animations|Resume animations/i }),
    ).toHaveCount(0)

    expect(pageErrors).toEqual([])
    expect(consoleErrors).toEqual([])
  })

  test('keeps the vector tiles and selection beam aligned for an entire orbit', async ({
    page,
  }) => {
    // Drive the same phase as WebGL without waiting for a two-minute revolution.
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/?no-webgl#skills')
    const plane = page.locator('.skills-plane')
    await expect(plane.locator('.tech-tile svg')).toHaveCount(7)
    await expect(page.locator('.hero-stage .tech-tile svg')).toHaveCount(5)
    await page.evaluate(() => document.fonts.ready)
    for (const viewport of VIEWPORTS) {
      await page.setViewportSize(viewport)
      const error = await plane.evaluate((plane) => {
        const stage = plane.parentElement.getBoundingClientRect()
        const tiles = [...plane.querySelectorAll('.tech-tile')]
        const selected = plane.querySelector('[aria-pressed="true"]')
        const beam = plane.querySelector('.skills-beam line')
        for (let angle = 0; angle < 360; angle += 5) {
          plane.style.setProperty('--phase', angle + 'deg')
          const boxes = tiles.map((tile) => tile.getBoundingClientRect())
          for (const [i, a] of boxes.entries()) {
            if (
              a.left < stage.left ||
              a.right > stage.right ||
              a.top < stage.top ||
              a.bottom > stage.bottom
            )
              return 'Clipped ' + tiles[i].textContent + ' at ' + angle
            for (const b of boxes.slice(i + 1)) {
              if (a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top)
                return 'Overlap at ' + angle
            }
          }
          const end = new DOMPoint(beam.x2.baseVal.value, 0).matrixTransform(beam.getScreenCTM())
          const target = selected.getBoundingClientRect()
          if (
            Math.hypot(
              end.x - target.left - target.width / 2,
              end.y - target.top - target.height / 2,
            ) > 1
          )
            return 'Detached beam at ' + angle
        }
        plane.style.removeProperty('--phase')
        return null
      })
      expect(error, `Orbit at ${viewport.width}px`).toBeNull()
    }
  })

  test('supports deep links, reduced motion, and forced no-webgl fallback', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/?no-webgl#projects', { waitUntil: 'networkidle' })

    // Deep link + reduced motion skips preloader
    await expect(page.locator('.preloader')).toHaveCount(0)
    await expect(page.locator('.hero-scene')).toHaveAttribute('data-scene-state', 'static')

    // Achievements show final values immediately
    await expect(page.locator('#achievements')).toContainText('50K+')
    await expect(page.locator('#achievements')).toContainText('1 → 10')

    // Skills and Architecture work with SVG fallbacks
    await page.locator('#skills').scrollIntoViewIfNeeded()
    await expect(page.locator('.skills-fallback')).toBeVisible()
    await page.getByRole('button', { name: 'Integrations', exact: true }).click()
    await expect(page.locator('#skill-detail h3')).toHaveText('Third-party APIs')

    await page.locator('#architecture').scrollIntoViewIfNeeded()
    await expect(page.locator('.arch-diagram')).toBeVisible()
    await page.getByRole('button', { name: /Payment Workflow/i }).click()
    await page.getByRole('button', { name: 'Next stage' }).click()
    await expect(page.locator('.arch-panel h3')).toHaveText('Deposit requested')
  })

  test('mobile menu traps focus, closes on Escape, and restores focus', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/', { waitUntil: 'networkidle' })

    const menuButton = page.getByRole('button', { name: 'Open menu' })
    await menuButton.click()
    const menu = page.getByRole('dialog', { name: 'Site menu' })
    await expect(menu).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(menu).toHaveCount(0)
    await expect(menuButton).toBeFocused()
  })

  test('maintains zero horizontal overflow across all 10 responsive viewports', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    for (const vp of VIEWPORTS) {
      await page.setViewportSize(vp)
      await page.goto('/', { waitUntil: 'networkidle' })
      const metrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }))
      expect(metrics.scrollWidth, `Overflow at ${vp.width}px`).toBeLessThanOrEqual(
        metrics.innerWidth,
      )
    }
  })

  test('exposes SEO metadata and protects private references', async ({ page, request }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await expect(page).toHaveTitle('Ankita Rajpoot | Backend Developer')
    const favicon = page.locator('link[rel="icon"]')
    await expect(favicon).toHaveAttribute('href', '/icons/ankita.png?v=full')
    await expect(favicon).toHaveAttribute('sizes', '128x128')
    await expect(favicon).toHaveAttribute('type', 'image/png')
    const dimensions = await favicon.evaluate(async (link) => {
      const image = new Image()
      image.src = link.href
      await image.decode()
      return [image.naturalWidth, image.naturalHeight]
    })
    expect(dimensions).toEqual([128, 128])
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      '/images/og-preview.png',
    )
    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent()
    const person = JSON.parse(jsonLd)
    expect(person.name).toBe('Ankita Rajpoot')
    expect(person.sameAs).toEqual(['https://www.linkedin.com/in/ankita-rajpoot-403874217/'])

    const robots = await request.get('/robots.txt')
    expect(robots.status()).toBe(200)
    expect(await robots.text()).toContain('Allow: /')

    const ogImg = await request.get('/images/og-preview.png')
    expect(ogImg.status()).toBe(200)

    // Private reference PDFs must never be served in production preview
    const privatePdf = await request.get('/references/Ankita_Rajpoot_Resume.pdf')
    expect(await privatePdf.headers()['content-type']).not.toContain('application/pdf')
  })
})

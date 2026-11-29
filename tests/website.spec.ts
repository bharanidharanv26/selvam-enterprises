import { expect, test, type Page } from '@playwright/test'

async function fillEnquiry(page: Page) {
  await page.getByLabel('Full Name', { exact: true }).fill('Test Enquirer')
  await page.getByLabel('Phone Number', { exact: true }).fill('+91 90000 00000')
  await page.getByLabel('Email Address').fill('test@example.com')
  await page.getByLabel('Service Required', { exact: true }).selectOption('AC Repair and Troubleshooting')
  await page.getByLabel('Message').fill('This is an automated test of the enquiry flow.')
}

test('renders the concise page, verified business details and a contained layout', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Selvam')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Enterprises')
  for (const id of ['home', 'about', 'services', 'contact']) {
    await expect(page.locator(`#${id}`)).toBeAttached()
  }
  await expect(page.locator('.service-card')).toHaveCount(6)
  await expect(page.locator('.desktop-nav a')).toHaveCount(4)
  await expect(page.getByText('+91 90948 50367').first()).toBeVisible()
  await expect(page.getByText('selvamenterprises85@gmail.com').first()).toBeVisible()
  await expect(page.getByText('No 13, M.R.K Nagar, Kolapakkam, Chennai - 600128').first()).toBeVisible()
  await expect(page.locator('a[href*="wa.me/919094850367"]').first()).toBeAttached()
  await expect(page.locator('iframe')).toHaveCount(0)
  await expect(page.locator('body')).not.toContainText(/24\/7|same-day|satisfied customers/i)
  await page.evaluate(() => document.fonts.ready)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  await page.screenshot({ path: `test-results/${test.info().project.name}-hero.png` })
  expect(errors).toEqual([])
})

test('navigation and service-specific enquiry links work', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  if (isMobile) {
    const trigger = page.getByRole('button', { name: 'Open navigation' })
    await trigger.click()
    const menu = page.getByRole('dialog')
    await expect(menu).toBeVisible()
    await menu.getByRole('link', { name: 'Services' }).click()
    await expect(menu).not.toBeVisible()
    await expect(trigger).toBeFocused()
  } else {
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Services', exact: true }).click()
  }
  await expect(page).toHaveURL(/#services$/)
  await page.getByRole('link', { name: 'Enquire about AC Repair and Troubleshooting', exact: true }).click()
  await expect(page).toHaveURL(/#contact$/)
  await expect(page.getByLabel('Service Required', { exact: true })).toHaveValue('AC Repair and Troubleshooting')
})

test('validates input and opens a WhatsApp message with the enquiry', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => {
    const target = window as Window & { __whatsapp?: string }
    target.open = ((url?: string | URL) => { target.__whatsapp = String(url); return null }) as typeof window.open
  })
  await page.goto('/#contact')
  await page.getByRole('button', { name: 'Send on WhatsApp' }).click()
  await expect(page.locator('[aria-invalid="true"]')).toHaveCount(3)
  await expect(page.getByLabel('Full Name', { exact: true })).toBeFocused()
  await fillEnquiry(page)
  await page.getByRole('button', { name: 'Send on WhatsApp' }).click()
  await expect(page.locator('.form-feedback')).toContainText('WhatsApp has opened')
  const link = page.locator('.form-feedback-link')
  await expect(link).toBeVisible()
  const href = await link.getAttribute('href')
  expect(href).toMatch(/^https:\/\/wa\.me\/919094850367\?text=/)
  const text = new URL(href!).searchParams.get('text') ?? ''
  expect(text).toContain('Test Enquirer')
  expect(text).toContain('AC Repair and Troubleshooting')
  expect(text).toContain('This is an automated test')
  expect(await page.evaluate(() => (window as Window & { __whatsapp?: string }).__whatsapp)).toBe(href)
  await expect(page.getByLabel('Full Name', { exact: true })).toHaveValue('Test Enquirer')
  await page.screenshot({ path: `test-results/${test.info().project.name}-contact.png` })
})

test('accepts an enquiry with only the required name, phone and service', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => {
    const target = window as Window & { __whatsapp?: string }
    target.open = ((url?: string | URL) => { target.__whatsapp = String(url); return null }) as typeof window.open
  })
  await page.goto('/#contact')
  await page.getByLabel('Full Name', { exact: true }).fill('Minimal Enquirer')
  await page.getByLabel('Phone Number', { exact: true }).fill('+91 90000 00000')
  await page.getByLabel('Service Required', { exact: true }).selectOption('AC Repair and Troubleshooting')
  await page.getByRole('button', { name: 'Send on WhatsApp' }).click()
  await expect(page.locator('[aria-invalid="true"]')).toHaveCount(0)
  await expect(page.locator('.form-feedback')).toContainText('WhatsApp has opened')
  const href = await page.locator('.form-feedback-link').getAttribute('href')
  expect(href).toMatch(/^https:\/\/wa\.me\/919094850367\?text=/)
  const text = new URL(href!).searchParams.get('text') ?? ''
  expect(text).toContain('Minimal Enquirer')
  expect(text).toContain('AC Repair and Troubleshooting')
  expect(text).not.toContain('Email:')
  expect(text).not.toContain('Message:')
})

test('the first screen renders one assembled 3D product, ready to explore', async ({ page }) => {
  test.slow()
  test.setTimeout(90000)
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await expect(page.locator('.hero .ac-canvas.is-ready canvas')).toBeVisible({ timeout: 60000 })
  await expect(page.locator('canvas')).toHaveCount(1)
  await expect(page.locator('.hero')).toHaveAttribute('data-phase', 'assembled')
  await page.waitForTimeout(500)
  await page.screenshot({ path: `test-results/${test.info().project.name}-hero-settled.png` })
  expect(errors).toEqual([])
})

test('the same hero AC dismantles, reassembles and reverses with page scroll', async ({ page }) => {
  test.slow()
  test.setTimeout(90000)
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto' })
  const track = page.locator('.hero')
  const box = await track.evaluate((element) => {
    const rect = element.getBoundingClientRect()
    const stage = element.querySelector<HTMLElement>('.hero-sticky')!
    return { top: rect.top + window.scrollY, height: rect.height, travel: rect.height - stage.offsetHeight - parseFloat(getComputedStyle(element).paddingTop) }
  })
  const scrollTo = async (ratio: number) => {
    await page.evaluate(({ top, travel, ratio }) => window.scrollTo(0, top + travel * ratio), { ...box, ratio })
    await page.waitForTimeout(1500)
  }
  await scrollTo(0)
  const canvas = page.locator('.hero .ac-canvas.is-ready canvas')
  await expect(canvas).toBeVisible({ timeout: 60000 })
  await canvas.evaluate((element) => { element.dataset.retained = 'true' })
  await page.waitForTimeout(500)
  const assembled = await canvas.screenshot()
  await scrollTo(.55)
  await expect(track).toHaveAttribute('data-phase', 'apart')
  const apart = await canvas.screenshot()
  expect(apart.equals(assembled), 'Scroll must change the rendered 3D geometry').toBe(false)
  await page.screenshot({ path: `test-results/${test.info().project.name}-hero-exploded.png` })
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport()
  await scrollTo(.99)
  await expect(track).toHaveAttribute('data-phase', 'reassembled')
  const returned = await canvas.screenshot()
  expect(returned.equals(apart), 'Reassembly must visibly close the product').toBe(false)
  await page.screenshot({ path: `test-results/${test.info().project.name}-hero-reassembled.png` })
  await scrollTo(.55)
  await expect(track).toHaveAttribute('data-phase', 'apart')
  await scrollTo(0)
  await expect(track).toHaveAttribute('data-phase', 'assembled')
  await expect(canvas).toHaveAttribute('data-retained', 'true')
  await expect(page.locator('canvas')).toHaveCount(1)
  await page.evaluate(({ top, height }) => window.scrollTo(0, top + height + 10), box)
  const brandStripHeight = await page.locator('.association-strip').evaluate((element) => element.getBoundingClientRect().height)
  await expect.poll(async () => page.locator('#about').evaluate((element) => element.getBoundingClientRect().top)).toBeLessThan(brandStripHeight + 1)
  expect(errors).toEqual([])
})

test('reduced-motion and WebGL-unavailable visitors see the static product', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.hero .ac-fallback')).toBeVisible()
  await expect(page.locator('.hero')).toHaveAttribute('data-static', 'true')
  expect(await page.locator('.hero').evaluate((element) => element.getBoundingClientRect().height)).toBeLessThan(1100)
  await expect(page.locator('canvas')).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
      if (type === 'webgl2' || type === 'webgl') return null
      return original.apply(this, [type, ...args] as Parameters<typeof original>)
    } as typeof original
  })
  await page.reload()
  await expect(page.locator('.hero .ac-fallback')).toBeVisible()
  await expect(page.locator('.hero canvas')).toHaveCount(0)
  await expect(page.locator('.hero')).toHaveAttribute('data-static', 'true')
  expect(await page.locator('.hero').evaluate((element) => element.getBoundingClientRect().height)).toBeLessThan(1100)
})

test('keyboard users can reach content and close the mobile menu', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  if (isMobile) {
    await page.getByRole('button', { name: 'Open navigation' }).click()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).not.toBeVisible()
    await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused()
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('')
  }
})

test('direct section URLs settle below the sticky header after React mounts', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#contact')
  await expect.poll(async () => page.locator('#contact').evaluate((element) => {
    const top = element.getBoundingClientRect().top
    return top >= 0 && top < 200
  })).toBe(true)
  await page.goto('/#services')
  await expect.poll(async () => page.locator('#services').evaluate((element) => {
    const top = element.getBoundingClientRect().top
    return top >= 0 && top < 200
  })).toBe(true)
})

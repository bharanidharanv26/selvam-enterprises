import { expect, test, type Page } from '@playwright/test'

async function fillEnquiry(page: Page) {
  await page.getByLabel('Full Name', { exact: true }).fill('Test Enquirer')
  await page.getByLabel('Phone Number', { exact: true }).fill('+91 90000 00000')
  await page.getByLabel('Email Address', { exact: true }).fill('test@example.com')
  await page.getByLabel('Service Required', { exact: true }).selectOption('AC Repair')
  await page.getByLabel('Message', { exact: true }).fill('This is an automated test of the enquiry flow.')
}

test('renders all sections, correct business information and a contained layout', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Expert care.')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Everyday comfort.')
  for (const id of ['services', 'engineering', 'about', 'contact']) {
    await expect(page.locator(`#${id}`)).toBeAttached()
  }
  await expect(page.locator('.service-card')).toHaveCount(6)
  await expect(page.locator('.desktop-nav a')).toHaveCount(4)
  await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0)
  await expect(page.locator('iframe')).toHaveCount(0)
  await expect(page.locator('body')).not.toContainText(/24\/7|same-day|satisfied customers/i)
  await page.evaluate(() => document.fonts.ready)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  await page.screenshot({ path: `test-results/${test.info().project.name}-hero.png` })
  expect(errors).toEqual([])
})

test('navigation and service-specific enquiry links work', async ({ page, isMobile }) => {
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
  await page.getByRole('link', { name: 'Enquire about AC Repair', exact: true }).click()
  await expect(page).toHaveURL(/#contact$/)
  await expect(page.getByLabel('Service Required', { exact: true })).toHaveValue('AC Repair')
  await page.getByRole('link', { name: 'Internship enquiries', exact: true }).click()
  await expect(page.getByLabel('Service Required', { exact: true })).toHaveValue('Internship enquiry')
})

test('validates input and never claims an unconfigured enquiry was sent', async ({ page }) => {
  await page.goto('/#contact')
  await page.getByRole('button', { name: 'Submit Enquiry' }).click()
  await expect(page.locator('[aria-invalid="true"]')).toHaveCount(5)
  await expect(page.getByLabel('Full Name', { exact: true })).toBeFocused()
  await fillEnquiry(page)
  await page.getByRole('button', { name: 'Submit Enquiry' }).click()
  await expect(page.locator('.form-feedback')).toContainText('Your message has not been sent')
  await expect(page.locator('.form-feedback')).not.toContainText('has been received')
  await expect(page.getByLabel('Full Name', { exact: true })).toHaveValue('Test Enquirer')
  await page.screenshot({ path: `test-results/${test.info().project.name}-contact.png` })
})

test('accepts only an explicit backend acknowledgement and preserves failed enquiries', async ({ page }) => {
  await page.goto('http://127.0.0.1:5174/#contact')
  await page.route('**/__enquiry', (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<html>Not an enquiry acknowledgement</html>' }))
  await fillEnquiry(page)
  await page.getByRole('button', { name: 'Submit Enquiry' }).click()
  await expect(page.locator('.form-feedback')).toContainText('did not confirm')
  await expect(page.getByLabel('Full Name', { exact: true })).toHaveValue('Test Enquirer')
  await page.unroute('**/__enquiry')
  let submitted: Record<string, string> | undefined
  await page.route('**/__enquiry', async (route) => {
    submitted = route.request().postDataJSON()
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: true }) })
  })
  await page.getByRole('button', { name: 'Submit Enquiry' }).click()
  await expect(page.locator('.form-feedback')).toContainText('Your enquiry has been received')
  expect(submitted?.service).toBe('AC Repair')
  expect(submitted?.source).toBe('selvam-enterprises-website')
  await expect(page.getByLabel('Full Name', { exact: true })).toHaveValue('')
})

test('3D experience is scroll-controlled, explodes, labels parts and reassembles', async ({ page, isMobile }) => {
  test.slow()
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await page.locator('#engineering').scrollIntoViewIfNeeded()
  await expect(page.locator('#engineering .ac-canvas.is-ready canvas')).toBeVisible({ timeout: 30000 })
  const stageOne = page.getByRole('button', { name: 'View stage 1: Assembled' })
  const stageFour = page.getByRole('button', { name: 'View stage 4: Every component' })
  const stageFive = page.getByRole('button', { name: 'View stage 5: Back together' })
  await stageFour.click()
  await expect(stageFour).toHaveAttribute('aria-current', 'step')
  await expect(page.locator('.experience-caption')).toContainText('The engineering behind your comfort.')
  if (!isMobile) await expect(page.locator('.ac-labels.is-visible')).toBeVisible()
  await page.waitForTimeout(600)
  const exploded = await page.locator('.engineering-stage').screenshot({ path: `test-results/${test.info().project.name}-exploded.png` })
  await stageFive.click()
  await expect(stageFive).toHaveAttribute('aria-current', 'step')
  await expect(page.locator('.experience-caption')).toContainText('Every part matters.')
  await page.waitForTimeout(600)
  const assembled = await page.locator('.engineering-stage').screenshot({ path: `test-results/${test.info().project.name}-assembled.png` })
  expect(exploded.equals(assembled)).toBe(false)
  await stageOne.click()
  await expect(stageOne).toHaveAttribute('aria-current', 'step')
  await page.getByRole('link', { name: 'Skip the experience' }).click()
  await page.getByText('Explore the component guide', { exact: true }).click()
  await expect(page.locator('.component-guide-grid h4')).toHaveCount(9)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  expect(errors).toEqual([])
})

test('reduced-motion and WebGL-unavailable visitors have a complete fallback', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#engineering')
  await expect(page.locator('#engineering')).toHaveClass(/is-static/)
  await expect(page.locator('canvas')).toHaveCount(0)
  await expect(page.locator('.experience-caption')).toContainText('Every part matters.')
  await page.getByText('Explore the component guide', { exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Evaporator Coil', exact: true })).toBeVisible()
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
      if (type === 'webgl2' || type === 'webgl') return null
      return original.apply(this, [type, ...args] as Parameters<typeof original>)
    } as typeof original
  })
  await page.reload()
  await expect(page.locator('#engineering')).toHaveClass(/is-static/)
  await expect(page.locator('#engineering .ac-fallback')).toBeVisible()
  await expect(page.locator('#engineering canvas')).toHaveCount(0)
})

test('keyboard users can reach content and close the mobile menu', async ({ page, isMobile }) => {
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

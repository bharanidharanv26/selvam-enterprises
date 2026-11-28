import assert from 'node:assert/strict'
import { chromium } from '@playwright/test'
import { preview } from 'vite'

const server = await preview({ preview: { host: '127.0.0.1', port: 4173, strictPort: true } })
const browser = await chromium.launch({ args: ['--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const errors = []

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' })
  const requests = []
  page.on('request', (request) => requests.push(request.url()))
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' })
  assert.equal(requests.some((url) => /\/assets\/(three-|ACScene)/.test(url)), false, 'Reduced-motion visitors should not download 3D code')
  assert.equal(await page.locator('h1').count(), 1)
  assert.equal(await page.locator('canvas').count(), 0)
  assert.equal(await page.locator('.ac-scroll .ac-fallback').count(), 1)
  const image = await page.request.get('http://127.0.0.1:4173/images/social-cover.png')
  assert.equal(image.status(), 200)
  assert.match(image.headers()['content-type'], /image\/png/)
  for (const logo of ['selvam-logo.webp', 'carrier-logo.webp', 'lg-logo.webp']) {
    const response = await page.request.get(`http://127.0.0.1:4173/logo/${logo}`)
    assert.equal(response.status(), 200, `${logo} should be served`)
    assert.match(response.headers()['content-type'], /image\/webp/)
  }
  console.log('PASS: production entry, SEO image, supplied logos and truly deferred 3D bundles.')

  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.reload()
  await page.locator('.hero .ac-canvas.is-ready canvas').waitFor({ state: 'visible', timeout: 30000 })
  await page.waitForTimeout(1900)
  await page.screenshot({ path: 'test-results/production-hero.png' })
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto' })
  const track = await page.locator('.ac-scroll-track').evaluate((element) => {
    const rect = element.getBoundingClientRect()
    return { top: rect.top + window.scrollY, height: rect.height }
  })
  await page.evaluate(({ top }) => window.scrollTo(0, top), track)
  await page.locator('.ac-scroll .ac-canvas.is-ready canvas').waitFor({ state: 'visible', timeout: 30000 })
  await page.evaluate(({ top, height }) => window.scrollTo(0, top + (height - window.innerHeight) * .4), track)
  await page.waitForTimeout(300)
  assert.equal(await page.locator('.ac-scroll').getAttribute('data-phase'), 'apart')
  await page.evaluate(({ top, height }) => window.scrollTo(0, top + (height - window.innerHeight) * .96), track)
  await page.waitForTimeout(300)
  assert.equal(await page.locator('.ac-scroll').getAttribute('data-phase'), 'reassembled')
  await page.screenshot({ path: 'test-results/production-inside.png' })
  console.log('PASS: production hero and scroll scenes dismantle and reassemble the AC.')

  const narrow = await browser.newPage({ viewport: { width: 320, height: 800 }, reducedMotion: 'reduce' })
  narrow.on('pageerror', (error) => errors.push(error.message))
  await narrow.goto('http://127.0.0.1:4173/#contact', { waitUntil: 'networkidle' })
  await narrow.waitForFunction(() => {
    const top = document.getElementById('contact')?.getBoundingClientRect().top
    return top !== undefined && top >= 0 && top < 200
  })
  assert.equal(await narrow.locator('.hero').count(), 1)
  assert.equal(await narrow.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
  const anchorTop = await narrow.locator('#contact').evaluate((section) => section.getBoundingClientRect().top)
  assert.ok(anchorTop >= 0 && anchorTop < 200, `The contact deep link should land below the header, got ${anchorTop}px`)
  await narrow.screenshot({ path: 'test-results/production-contact-320.png' })
  assert.deepEqual(errors, [])
  console.log('PASS: narrow-screen layout and no production runtime errors.')
} finally {
  await browser.close()
  await new Promise((resolve, reject) => server.httpServer.close((error) => error ? reject(error) : resolve()))
}

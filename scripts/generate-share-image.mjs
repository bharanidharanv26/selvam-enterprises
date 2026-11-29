import { chromium } from '@playwright/test'
import { preview } from 'vite'

// Run `npm run build` first. This generates a real PNG for social crawlers.
const server = await preview({ preview: { host: '127.0.0.1', port: 4173, strictPort: true } })
const browser = await chromium.launch()

try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, reducedMotion: 'reduce' })
  await page.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.addStyleTag({ content: `
    .hero { height: 630px; }
    .hero[data-static="true"] .hero-sticky { height: 546px; min-height: 0; }
    .hero-main { padding-block: 28px; grid-template-columns: .9fr 1.1fr; }
    .hero h1 { font-size: 58px; }
    .hero-copy .eyebrow { font-size: 8px; }
    .hero-actions, .desktop-nav, .header-cta, .menu-trigger { display: none; }
    .hero-description { font-size: 16px; max-width: 430px; }
    .brand-image { width: 50px; height: 57px; }
    .brand-type { font-size: 22px; }
    .brand-type > span { font-size: 8px; }
    .site-header { background: #fff; }
  ` })
  await page.screenshot({ path: 'public/images/social-cover.png' })
  console.log('Generated public/images/social-cover.png (1200 × 630).')
} finally {
  await browser.close()
  await new Promise((resolve, reject) => server.httpServer.close((error) => error ? reject(error) : resolve()))
}

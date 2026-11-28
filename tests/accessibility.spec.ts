import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('all sections meet automated WCAG AA checks', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  await page.getByText('Explore the component guide', { exact: true }).click()
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(result.violations.map((violation) => ({ id: violation.id, description: violation.description, nodes: violation.nodes.map((node) => ({ target: node.target, summary: node.failureSummary })) }))).toEqual([])
})

test('small phone, tablet and laptop layouts have no horizontal overflow', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'Viewport matrix is independent of the mobile touch project.')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const width of [320, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    const overflow = await page.evaluate(() => ({ viewport: innerWidth, content: document.documentElement.scrollWidth }))
    expect(overflow.content, `Layout at ${width}px`).toBeLessThanOrEqual(overflow.viewport)
    await page.screenshot({ path: `test-results/layout-${width}.png`, fullPage: true, scale: 'css' })
  }
})

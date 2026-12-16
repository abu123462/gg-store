// Smoke test: visit every route on desktop and mobile, capture console errors and screenshots.
const { chromium, devices } = require('playwright')
const out = process.argv[2]
const base = 'http://localhost:4173'
const routes = ['/', '/shop', '/shop?category=wear', '/product/halo-wireless-headphones', '/product/top-handle-bag', '/cart', '/checkout', '/story', '/help', '/nope']
;(async () => {
  const browser = await chromium.launch()
  for (const [label, opts] of [['desk', { viewport: { width: 1440, height: 900 } }], ['phone', devices['iPhone 13']]]) {
    const ctx = await browser.newContext(opts)
    await ctx.addInitScript(() => sessionStorage.setItem('gg.intro.seen', '1'))
    const page = await ctx.newPage()
    const errs = []
    page.on('console', (m) => m.type() === 'error' || m.type() === 'warning' ? errs.push(`[${m.type()}] ${m.text()}`) : null)
    page.on('pageerror', (e) => errs.push('[pageerror] ' + e.message))
    for (const r of routes) {
      await page.goto(base + r, { waitUntil: 'networkidle' })
      await page.waitForTimeout(2600)
      const name = r.replace(/[/?=]/g, '_') || 'home'
      await page.screenshot({ path: `${out}/${label}${name}.png` })
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      if (overflow > 0) errs.push(`[overflow] ${r} by ${overflow}px`)
    }
    console.log(label, errs.length ? errs.join('\n') : 'no errors')
    await ctx.close()
  }
  await browser.close()
})()

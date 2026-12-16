// Scroll a page with real wheel events (so smooth scroll + reveals fire) and capture frames.
const { chromium, devices } = require('playwright')
const [url, out, device] = process.argv.slice(2)
;(async () => {
  const b = await chromium.launch()
  const ctx = await b.newContext(device ? devices[device] : { viewport: { width: 1440, height: 900 } })
  await ctx.addInitScript(() => sessionStorage.setItem('gg.intro.seen', '1'))
  const p = await ctx.newPage()
  await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(2800)
  const h = await p.evaluate(() => document.documentElement.scrollHeight)
  const vh = await p.evaluate(() => innerHeight)
  let i = 0
  for (let y = 0; y < h; y += vh * 0.9) {
    if (device) await p.evaluate((yy) => window.scrollTo(0, yy), y)
    else { await p.mouse.move(700, 450); await p.mouse.wheel(0, i ? vh * 0.9 : 0) }
    await p.waitForTimeout(1700)
    await p.screenshot({ path: `${out}-${String(i++).padStart(2, '0')}.png` })
  }
  console.log('frames', i, 'height', h)
  await b.close()
})()

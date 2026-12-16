// End-to-end checks of the store's interactive flows.
const { chromium, devices } = require('playwright')
const base = process.argv[2] || 'http://localhost:4173'
const shots = process.argv[3]
const log = (ok, msg) => console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`)
const count = (page) => page.locator('#cart-button').getAttribute('aria-label').then((s) => Number(s.match(/(\d+) item/)[1]))
;(async () => {
  const browser = await chromium.launch()
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  const errs = []
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errs.push(m.text()))
  page.on('pageerror', (e) => errs.push(e.message))

  // Intro + hero
  await page.goto(base + '/')
  await page.waitForTimeout(600)
  log(await page.getByLabel('Loading GG').isVisible(), 'intro loader shows on first visit')
  await page.waitForTimeout(3200)
  log(!(await page.getByLabel('Loading GG').count()), 'intro loader leaves')
  log(await page.getByRole('heading', { name: 'DISCOVER YOUR NEXT FAVORITE.' }).isVisible(), 'hero headline visible')
  await page.getByRole('link', { name: 'Explore collection' }).first().click()
  await page.waitForURL('**/shop'); await page.waitForTimeout(1500)
  log(true, 'Explore collection -> /shop')

  // Category, search, sort, filters
  await page.getByRole('tab', { name: 'Audio' }).click(); await page.waitForTimeout(900)
  log((await page.getByText(/^3 objects/).count()) === 1, 'Audio tab filters to 3 objects')
  await page.getByRole('tab', { name: 'All' }).click(); await page.waitForTimeout(500)
  await page.getByPlaceholder('Search').fill('lamp'); await page.waitForTimeout(900)
  log((await page.locator('main li article').count()) === 1, 'search "lamp" -> 1 result')
  await page.getByPlaceholder('Search').fill(''); await page.waitForTimeout(500)
  await page.selectOption('#sort', 'price-desc'); await page.waitForTimeout(1200)
  const first = await page.locator('main li article h3').first().innerText()
  log(first.includes('Atelier'), `price high->low first item is Atelier Chair (got ${first})`)
  await page.getByRole('button', { name: /Filters/ }).click(); await page.waitForTimeout(500)
  await page.getByText('In stock only').click(); await page.waitForTimeout(1200)
  const names = await page.locator('main li article h3').allInnerTexts()
  log(!names.some((n) => /Atelier|Cloud Hoodie/.test(n)), `in-stock filter hides sold-out items (${names.length} left)`)

  // Quick view add
  await page.goto(base + '/shop'); await page.waitForTimeout(1500)
  const card = page.locator('article', { hasText: 'Stone Vessels' })
  await card.hover(); await page.waitForTimeout(500)
  await page.getByRole('button', { name: 'Quick view Stone Vessels' }).click(); await page.waitForTimeout(700)
  log(await page.getByRole('dialog', { name: /Quick view/ }).isVisible(), 'quick view opens')
  await page.getByRole('dialog').getByRole('button', { name: /Add to bag/ }).click()
  await page.waitForTimeout(1600)
  log((await count(page)) === 1, 'quick view add -> bag count 1')
  log(await page.getByRole('dialog', { name: 'Shopping bag' }).isVisible(), 'bag drawer opens after add')
  await page.keyboard.press('Escape'); await page.waitForTimeout(700)

  // Product page: size validation, quantity, add
  await page.goto(base + '/product/phantom-runner'); await page.waitForTimeout(1800)
  await page.getByRole('button', { name: /Add to bag/ }).click(); await page.waitForTimeout(400)
  log(await page.getByText('Please choose a size').isVisible(), 'size required message')
  await page.getByRole('button', { name: '42', exact: true }).click()
  await page.getByRole('button', { name: 'Increase quantity' }).click()
  await page.getByRole('button', { name: /Add to bag · \$440/ }).click(); await page.waitForTimeout(1600)
  log((await count(page)) === 3, 'product add qty 2 -> bag count 3')
  if (shots) await page.screenshot({ path: shots + '/drawer.png' })
  await page.keyboard.press('Escape'); await page.waitForTimeout(500)

  // Persistence
  await page.reload(); await page.waitForTimeout(1500)
  log((await count(page)) === 3, 'bag survives reload')

  // Cart page
  await page.goto(base + '/cart'); await page.waitForTimeout(1600)
  await page.getByRole('group', { name: 'Quantity of Stone Vessels' }).getByRole('button', { name: 'Increase quantity' }).click(); await page.waitForTimeout(300)
  log((await count(page)) === 4, 'cart page increase -> 4')
  log(await page.getByText('$680').first().isVisible(), 'subtotal $680 (2×120 + 2×220)')
  await page.getByRole('button', { name: 'Remove Stone Vessels' }).click(); await page.waitForTimeout(800)
  log((await count(page)) === 2, 'remove line -> 2')

  // Checkout
  await page.getByRole('link', { name: /Continue to checkout/ }).click(); await page.waitForURL('**/checkout'); await page.waitForTimeout(1500)
  await page.getByRole('button', { name: /Place demo order/ }).click(); await page.waitForTimeout(500)
  log(await page.getByText('Please enter your full name').isVisible(), 'checkout validation errors shown')
  await page.fill('#name', 'Alex Morgan'); await page.fill('#phone', '+1 555 010 2030')
  await page.fill('#address', '12 Gallery Lane'); await page.fill('#city', 'Lisbon')
  await page.getByText('Express').click()
  await page.getByText('Cash on delivery').click()
  await page.fill('#promo', 'nope'); await page.getByRole('button', { name: 'Apply' }).click()
  log(await page.getByText('That code is not valid').isVisible(), 'invalid promo rejected')
  await page.fill('#promo', 'ggfirst'); await page.getByRole('button', { name: 'Apply' }).click(); await page.waitForTimeout(400)
  log(await page.getByText('GGFIRST applied').isVisible(), 'GGFIRST applied')
  const btn = await page.getByRole('button', { name: /Place demo order/ }).innerText()
  log(btn.includes('$398'), `total = 440 - 66 + 24 = $398 (button: ${btn})`)
  if (shots) await page.screenshot({ path: shots + '/checkout.png', fullPage: false })
  await page.getByRole('button', { name: /Place demo order/ }).click(); await page.waitForTimeout(3500)
  log(await page.getByRole('heading', { name: /Thank you, Alex/ }).isVisible(), 'confirmation screen')
  log((await count(page)) === 0, 'bag cleared after order')
  if (shots) await page.screenshot({ path: shots + '/confirm.png' })

  // Search overlay
  await page.keyboard.press('Control+k'); await page.waitForTimeout(600)
  await page.getByRole('dialog', { name: 'Search' }).getByRole('textbox').fill('watch'); await page.waitForTimeout(400)
  await page.getByRole('dialog', { name: 'Search' }).getByRole('link', { name: /Pure Watch/ }).click()
  await page.waitForURL('**/product/pure-watch'); log(true, 'search overlay -> Pure Watch')

  // Mega menu
  await page.waitForTimeout(1500)
  await page.getByRole('button', { name: 'Collections' }).hover(); await page.waitForTimeout(700)
  if (shots) await page.screenshot({ path: shots + '/mega.png' })
  await page.locator('#mega').getByRole('link', { name: /Living/ }).click()
  await page.waitForURL('**/shop?category=living'); log(true, 'mega menu -> Living')
  await page.waitForTimeout(1500)

  // Footer link + 404
  await page.goto(base + '/help#returns'); await page.waitForTimeout(2000)
  log(await page.locator('#returns').isVisible(), 'help anchor section visible')
  console.log('desktop console:', errs.length ? errs : 'clean')
  await ctx.close()

  // Mobile menu
  const m = await browser.newContext(devices['iPhone 13'])
  await m.addInitScript(() => sessionStorage.setItem('gg.intro.seen', '1'))
  const mp = await m.newPage()
  const merrs = []
  mp.on('pageerror', (e) => merrs.push(e.message)); mp.on('console', (x) => x.type() === 'error' && merrs.push(x.text()))
  await mp.goto(base + '/'); await mp.waitForTimeout(2500)
  await mp.getByRole('button', { name: 'Open menu' }).tap(); await mp.waitForTimeout(1100)
  if (shots) await mp.screenshot({ path: shots + '/mobile-menu.png' })
  await mp.getByRole('dialog', { name: 'Menu' }).getByRole('link', { name: 'Shop' }).tap()
  await mp.waitForURL('**/shop'); log(true, 'mobile menu -> /shop')
  await mp.waitForTimeout(1500)
  await mp.getByRole('button', { name: 'Add Stone Vessels to bag' }).tap(); await mp.waitForTimeout(1800)
  log(await mp.getByRole('dialog', { name: 'Shopping bag' }).isVisible(), 'mobile add opens drawer')
  if (shots) await mp.screenshot({ path: shots + '/mobile-drawer.png' })
  console.log('mobile console:', merrs.length ? merrs : 'clean')
  await browser.close()
})().catch((e) => { console.error('ERROR', e.message); process.exit(1) })

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const copy = JSON.parse(readFileSync('docs/.vitepress/theme/i18n/home.json', 'utf8'))
const machines = { en: 'Machines', zh: '开发主机', es: 'Máquinas', ja: '開発マシン', ko: '개발 머신' }
const decode = text => text.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
for (const [locale, content] of Object.entries(copy)) {
  assert.deepEqual(Object.keys(content).sort(), Object.keys(copy.en).sort(), `${locale}: missing translation keys`)
  for (const key of ['features', 'capabilities']) {
    assert.equal(content[key].length, copy.en[key].length, `${locale}: ${key} out of sync`)
  }
  for (const key of ['features', 'modeTitles', 'modeSummaries', 'modeBenefits', 'modeNotes']) {
    assert.equal(content[key].length, 4, `${locale}: ${key} must describe IDE, Terminal, AI, and Machines`)
  }
  assert.equal(content.features[3][0], machines[locale], `${locale}: fourth mode must use the localized Machines name`)
  const path = locale === 'en' ? 'index.html' : `${locale}/index.html`
  const html = readFileSync(`docs/.vitepress/dist/${path}`, 'utf8')
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(match => JSON.parse(match[1]))
  const body = decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').replace(/<[^>]*>/g, ''))
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${path}: one main heading`)
  const app = schemas.find(item => item['@type'] === 'SoftwareApplication')
  assert.ok(app, `${path}: app identity missing`)
  assert.deepEqual(app.featureList, [...content.facts, ...content.features.map(([name]) => name), ...content.capabilities.map(([name]) => name)], `${path}: app capabilities differ from localized content`)
  assert.ok(!schemas.some(item => ['TechArticle', 'BlogPosting'].includes(item['@type'])), `${path}: homepage classified as article`)
  assert.ok(!schemas.some(item => item['@type'] === 'FAQPage'), `${path}: removed homepage FAQ schema remains`)
  assert.ok(!html.includes('id="download-title"'), `${path}: repeated final download pitch must not return`)
  assert.ok(html.includes('id="getting-started-title"'), `${path}: first workspace guidance missing`)
  assert.ok(!html.includes('id="faq-title"'), `${path}: removed homepage FAQ remains`)
  for (const text of [content.title, content.accent, content.intro, content.capabilityNote, content.byokLabel, content.heroTasks, content.gettingStartedTitle, ...content.gettingStartedSteps.flat(), ...content.modeTitles, content.reviewsTitle, content.reviewsNote, ...content.features.map(feature => feature[0]), ...content.modeSummaries]) {
    assert.ok(body.includes(text), `${path}: content missing from static HTML: ${text}`)
  }
  const showcase = html.match(/<picture class="product-workspace-screenshot">[\s\S]*?<\/picture>/)?.[0] ?? ''
  assert.match(showcase, /\/screenshots\/nimote-pro\.webp\?v=[a-f0-9]+/, `${path}: workspace screenshot missing`)
  assert.match(showcase, /\/images\/placeholders\/thumbs\/editor-code-selection\.webp\?v=[a-f0-9]+/, `${path}: mobile screenshot missing`)
  assert.ok(html.includes('workspace-mode-descriptions') && !html.includes('workspace-mode-picker'), `${path}: modes must be static descriptions`)
  const modes = html.slice(html.indexOf('class="workspace-modes"'), html.indexOf('id="product-demo"'))
  assert.equal((modes.match(/class="workspace-mode-description"/g) || []).length, 4, `${path}: all four modes must be rendered`)
  for (const guide of ['editor', 'terminal', 'ai', 'host']) {
    const prefix = locale === 'en' ? '' : `/${locale}`
    assert.ok(modes.includes(`href="${prefix}/docs/${guide}"`), `${path}: localized ${guide} guide missing from modes`)
  }
  assert.ok(html.includes('aria-labelledby="host-title"'), `${path}: Host section missing`)
  assert.ok(html.includes('aria-labelledby="connect-title"') && html.includes(`href="${locale === 'en' ? '' : `/${locale}`}/docs/connect"`), `${path}: independent Connect section or guide link missing`)
  assert.ok(html.includes('class="product-connect-badge"') && body.includes(content.connect.badge), `${path}: Connect Pro badge missing`)
  assert.ok(body.includes(content.connect.access), `${path}: Connect Pro and free boundary missing`)
  assert.ok(content.connect.badge === 'Pro' && content.connect.access.includes('Pro'), `${path}: Connect must state its Pro boundary`)
  for (const text of [content.intro, content.connect.intro]) {
    for (const word of ['preview', '预览', 'プレビュー', '미리보기', 'preliminar']) {
      assert.ok(!text.toLowerCase().includes(word), `${path}: shipped Connect copy still says ${word}`)
    }
  }
  assert.ok(!('earlyAccessDeadline' in content), `${path}: remove the hardcoded Early Access deadline`)
  for (const text of [content.eyebrow, content.caption, ...Object.values(content.host).filter(value => typeof value === 'string'), ...content.host.benefits.flat()]) {
    assert.ok(body.includes(text), `${path}: Host content missing: ${text}`)
  }
  assert.ok(html.includes(`href="${locale === 'en' ? '' : `/${locale}`}/docs/host"`), `${path}: Host service guide link missing`)
  assert.ok(!/nimotehost|nimote host/i.test(body), `${path}: retired Host product name must not appear`)
  assert.ok(!/<(?:img|picture|button)(?:\s|>)/.test(modes), `${path}: workspace modes must stay text-only without image switching`)
  assert.ok(!html.includes('/images/home/'), `${path}: unapproved homepage screenshots must not return`)
  assert.ok(/<details[^>]*class="product-demo-disclosure"[^>]*\sopen(?:\s|>)/.test(html), `${path}: demo must be expanded by default`)
  assert.ok(/<video[^>]*preload="none"/.test(html) && html.includes('/videos/nimotecode-workspace-demo.mp4'), `${path}: workspace demo should be visible first without preloading video data`)
  assert.ok(/<details[^>]*class="product-technical-details"[^>]*\sopen(?:\s|>)/.test(html), `${path}: development tools and access details must be expanded by default`)
  assert.ok(html.indexOf('id="workflow-title"') < html.indexOf('id="product-demo"'), `${path}: workspace modes should precede the demo`)
  assert.ok(html.indexOf('id="reviews-title"') > html.indexOf('id="workflow-title"'), `${path}: reviews should follow features`)
  const snapshot = JSON.parse(readFileSync('docs/.vitepress/theme/data/google-play-reviews.json', 'utf8'))
  for (const review of snapshot.reviews) {
    assert.ok(body.includes(review.quote) && body.includes(review.author), `${path}: full review and author missing`)
    assert.ok(html.includes(`reviewId=${review.id}`), `${path}: review source link missing`)
  }
}
console.log(`Homepage content and structured data verified for ${Object.keys(copy).length} locales.`)

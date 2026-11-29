import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { products, rows, reviewedAt, reviewedAtUtc, reviewWindowHours } from '../docs/.vitepress/theme/data/majorCompetitors.mjs'
import { sourceEvidence } from '../docs/.vitepress/theme/data/majorCompetitorEvidence.mjs'
import { comparisonLocales } from '../docs/.vitepress/theme/data/majorComparisonTranslations.mjs'

const arguments_ = process.argv.slice(2)
assert.deepEqual(arguments_.filter(argument => argument !== '--require-fresh'), [],
  'Usage: node scripts/check-major-comparison-evidence.mjs [--require-fresh]')
const requireFresh = arguments_.includes('--require-fresh')
const reviewedTime = Date.parse(reviewedAtUtc)
assert.ok(Number.isFinite(reviewedTime), 'Missing manual audit timestamp')
assert.equal(reviewedAt, reviewedAtUtc.slice(0, 10), 'Audit day and timestamp disagree')
assert.ok(reviewedTime <= Date.now(), 'Audit timestamp cannot be in the future')
const reviewAgeHours = (Date.now() - reviewedTime) / 3600000
if (requireFresh) {
  assert.ok(reviewAgeHours <= reviewWindowHours,
    `Comparison review is older than ${reviewWindowHours} hours. Recheck official sources before publishing; never advance the date merely to pass this check.`)
}

const officialDomains = [
  ['nimotecode.com'], ['docs.blink.sh'], ['www.termius.com'],
  ['docs.acode.app', 'acode.app', 'github.com'], ['docs.replit.com'],
  ['docs.github.com', 'code.visualstudio.com']
]
assert.equal(products.length, 6)
assert.equal(rows.length, 14)
let verified = 0
for (const [label, cells] of rows) {
  for (const locale of comparisonLocales) assert.ok(label[locale], `${locale}: missing feature label`)
  assert.equal(cells.length, products.length, `${label.en}: missing product`)
  for (const [index, cell] of cells.entries()) {
    const name = `${products[index][0]} / ${label.en}`
    assert.match(cell.text.en, /^(✅|◐|—)/u, `${name}: unknown status`)
    for (const locale of comparisonLocales) {
      assert.ok(cell.text[locale], `${name}: missing ${locale} status`)
      assert.equal(cell.text[locale].match(/^(✅|◐|—)/u)?.[0], cell.text.en.match(/^(✅|◐|—)/u)[0], `${name}: ${locale} changed the capability status`)
    }
    if (!cell.text.en.startsWith('—')) assert.ok(cell.url, `${name}: claim has no source`)
    if (!cell.url) {
      assert.ok(cell.text.en.startsWith('—'), `${name}: unverified claims must not be credited`)
      continue
    }
    const url = new URL(cell.url)
    assert.equal(url.protocol, 'https:')
    assert.ok(officialDomains[index].includes(url.hostname), `${name}: nonofficial source`)
    if (url.hostname === 'github.com') assert.ok(url.pathname.startsWith('/Acode-Foundation/'), `${name}: not Acode's official repository`)
    assert.ok(sourceEvidence[cell.url], `${name}: source was not audited`)
    assert.equal(cell.evidence.reviewedAtUtc, reviewedAtUtc, `${name}: mismatched review`)
    for (const locale of comparisonLocales) assert.ok(cell.evidence.summary[locale]?.length > (['zh','ja','ko'].includes(locale) ? 15 : 30), `${name}: missing ${locale} evidence summary`)
    verified++
  }
}

// Our own docs are versioned alongside this comparison. A content change should
// trigger an editorial check rather than silently leaving stale claims. Keep the
// normal deploy check publishable when only product-doc copy moved; the strict
// `compare:audit` path enforces the recheck before comparison claims change.
const baseline = JSON.parse(readFileSync('docs/.vitepress/theme/data/majorComparisonLocalSources.json', 'utf8'))
const staleDocuments = []
for (const [path, hash] of Object.entries(baseline)) {
  const actual = createHash('sha256').update(readFileSync(path)).digest('hex')
  if (actual === hash) continue
  staleDocuments.push(path)
  if (requireFresh) {
    assert.equal(actual, hash, `${path}: product documentation changed since the comparison audit; recheck its claims`)
  } else {
    console.warn(`[comparison] ${path}: product documentation changed since the comparison audit; recheck its claims (compare:audit enforces this).`)
  }
}
for (const [, cells] of rows) for (const cell of cells) {
  if (cell.evidence?.localPath) assert.ok(baseline[cell.evidence.localPath], `Missing reviewed document: ${cell.evidence.localPath}`)
}
const freshness = reviewAgeHours <= reviewWindowHours
console.log(`Major comparison evidence checked: ${verified} sourced entries, ${rows.length * products.length - verified} unconfirmed entries; manual review ${reviewedAtUtc}; snapshot ${freshness ? 'is within' : 'is older than'} the ${reviewWindowHours}-hour manual-review window; ${staleDocuments.length} changed local document${staleDocuments.length === 1 ? '' : 's'}. This validates provenance${requireFresh ? ' and freshness' : ''}, not live product behavior.`)

import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

const root = process.cwd()
const output = resolve(root, 'docs/.vitepress/dist')
const site = 'https://nimotecode.com'
const today = new Date().toISOString().slice(0, 10)

function htmlFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name)
    return entry.isDirectory() ? htmlFiles(path) : entry.name.endsWith('.html') ? [path] : []
  })
}

function gitDate(file) {
  const path = relative(root, file)
  const dirty = execFileSync('git', ['status', '--porcelain', '--', path], { cwd: root, encoding: 'utf8' }).trim()
  if (dirty) return today
  // %cs uses the committer's local timezone. Normalize the commit instant to
  // UTC so a commit near midnight cannot produce a future date in CI.
  const committedAt = execFileSync('git', ['log', '-1', '--format=%cI', '--', path], { cwd: root, encoding: 'utf8' }).trim()
  return committedAt ? new Date(committedAt).toISOString().slice(0, 10) : ''
}

function declaredDate(file) {
  if (!file.endsWith('.md')) return ''
  const frontmatter = readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || ''
  return frontmatter.match(/^(?:lastUpdated|date):\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1] || ''
}

function latestDate(files) {
  const dates = files.flatMap((file) => [gitDate(file), declaredDate(file)]).filter(Boolean).sort()
  if (!dates.length) throw new Error(`No source date for ${files.join(', ')}`)
  return dates.at(-1) > today ? today : dates.at(-1)
}

function markdownSource(pathname) {
  const route = decodeURIComponent(pathname).replace(/^\//, '').replace(/\/$/, '')
  const candidates = route
    ? [resolve(root, 'docs', `${route}.md`), resolve(root, 'docs', route, 'index.md')]
    : [resolve(root, 'docs/index.md')]
  return candidates.find(existsSync)
}

function blogSources(pathname) {
  const match = decodeURIComponent(pathname).match(/^\/(zh\/)?blog(?:\/([^/]+))?\/?$/)
  if (!match) return []
  const language = match[1] ? 'zh' : ''
  const slug = match[2]
  const contentDirectory = resolve(root, 'docs', ...(language ? [language, 'blog'] : ['blog']))
  if (!slug) {
    return readdirSync(contentDirectory)
      .filter((name) => name.endsWith('.md'))
      .map((name) => resolve(contentDirectory, name))
  }
  const post = resolve(contentDirectory, `${slug}.md`)
  if (existsSync(post)) return [post]
  if (slug === 'about') return [resolve(root, 'blog/src/pages/about.astro')]
  return []
}

function sourceFiles(url) {
  const pathname = new URL(url).pathname
  const blog = blogSources(pathname)
  if (blog.length) return blog
  const markdown = markdownSource(pathname)
  return markdown ? [markdown] : []
}

function escapeXml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

const entries = htmlFiles(output).flatMap((file) => {
  const html = readFileSync(file, 'utf8')
  if (/<meta name="robots" content="noindex, follow"/.test(html)) return []
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
  if (!canonical) return []
  const url = new URL(canonical).href
  if (new URL(url).origin !== site) throw new Error(`Unexpected canonical origin: ${url}`)
  const sources = sourceFiles(url)
  if (!sources.length || sources.some((source) => !existsSync(source))) {
    throw new Error(`Cannot map sitemap URL to source: ${url}`)
  }
  return [{ url, lastmod: latestDate(sources) }]
})

entries.sort((left, right) => left.url.localeCompare(right.url))
if (new Set(entries.map(({ url }) => url)).size !== entries.length) throw new Error('Duplicate sitemap canonical')

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries
  .map(({ url, lastmod }) => `  <url><loc>${escapeXml(url)}</loc><lastmod>${lastmod}</lastmod></url>`)
  .join('\n')}\n</urlset>\n`

writeFileSync(resolve(output, 'sitemap.xml'), xml)
console.log(`[build-sitemap] wrote ${entries.length} canonical URLs with source-controlled lastmod dates`)

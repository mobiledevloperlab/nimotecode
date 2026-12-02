import { spawnSync } from 'node:child_process'
import { cpSync } from 'node:fs'
import { resolve } from 'node:path'

const root = process.cwd()
const output = resolve(root, 'docs/.vitepress/dist')
for (const lang of ['en', 'zh']) {
  const result = spawnSync('npm', ['run', 'build'], {
    cwd: resolve(root, 'blog'), stdio: 'inherit',
    env: { ...process.env, BLOG_LANG: lang, ASTRO_TELEMETRY_DISABLED: '1' }
  })
  if (result.status !== 0) process.exit(result.status || 1)
  cpSync(resolve(root, 'blog/dist'), resolve(output, ...(lang === 'zh' ? ['zh', 'blog'] : ['blog'])), { recursive: true })
  if (lang === 'en') cpSync(resolve(root, 'blog/dist/rss.xml'), resolve(output, 'feed.xml'))
}
// Build the final cross-generator sitemap only after both blog locales have
// been copied into the VitePress output.
const sitemap = spawnSync(process.execPath, [resolve(root, 'scripts/build-sitemap.mjs')], {
  cwd: root, stdio: 'inherit', env: process.env,
})
if (sitemap.status !== 0) process.exit(sitemap.status || 1)

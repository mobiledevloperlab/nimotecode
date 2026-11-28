import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const failures = []
const localeFiles = [
  'docs/docs/connect.md',
  'docs/zh/docs/connect.md',
  'docs/ja/docs/connect.md',
  'docs/ko/docs/connect.md',
  'docs/es/docs/connect.md',
]

// These source paths and routes are app-facing contracts. NimoteCode opens the
// Host guide routes directly and fetches the release manifest from the public
// downloads path, so documentation reorganizations must not rename them.
const appRouteContracts = [
  { hostFile: 'docs/docs/host.md', connectFile: 'docs/docs/connect.md', hostRoute: '/docs/host', connectRoute: '/docs/connect', setupRoute: '/docs/host/getting-started' },
  { hostFile: 'docs/zh/docs/host.md', connectFile: 'docs/zh/docs/connect.md', hostRoute: '/zh/docs/host', connectRoute: '/zh/docs/connect', setupRoute: '/zh/docs/host/getting-started' },
  { hostFile: 'docs/ja/docs/host.md', connectFile: 'docs/ja/docs/connect.md', hostRoute: '/ja/docs/host', connectRoute: '/ja/docs/connect', setupRoute: '/ja/docs/host/getting-started' },
  { hostFile: 'docs/ko/docs/host.md', connectFile: 'docs/ko/docs/connect.md', hostRoute: '/ko/docs/host', connectRoute: '/ko/docs/connect', setupRoute: '/ko/docs/host/getting-started' },
  { hostFile: 'docs/es/docs/host.md', connectFile: 'docs/es/docs/connect.md', hostRoute: '/es/docs/host', connectRoute: '/es/docs/connect', setupRoute: '/es/docs/host/getting-started' },
]

const requiredInEveryGuide = [
  'darwin-amd64', 'darwin-arm64', 'linux-amd64', 'linux-arm64',
  'windows-amd64', 'windows-arm64', '.sha256', './install.sh',
  '.\\install.ps1', 'nimoteconn', 'remote-access enable',
  'remote-access status',
]
const forbidden = [
  { pattern: /\bnimoteconnect\b/, label: 'obsolete nimoteconnect command' },
  { pattern: /nimote-connect\.exe/i, label: 'obsolete Windows executable name' },
]

for (const file of localeFiles) {
  const source = readFileSync(resolve(file), 'utf8')
  for (const token of requiredInEveryGuide) {
    if (!source.includes(token)) failures.push(`${file}: missing ${token}`)
  }
  for (const { pattern, label } of forbidden) {
    if (pattern.test(source)) failures.push(`${file}: contains ${label}`)
  }
}

for (const file of localeFiles.slice(0, 2)) {
  const source = readFileSync(resolve(file), 'utf8')
  for (const token of [
    '~/.local/bin/nimoteconn',
    '%LOCALAPPDATA%\\NimoteConnect\\nimoteconn.exe',
    'nimoteconn gui --connect',
    'Get-FileHash',
  ]) {
    if (!source.includes(token)) failures.push(`${file}: missing canonical setup detail ${token}`)
  }
}

for (const { hostFile, connectFile, hostRoute, connectRoute, setupRoute } of appRouteContracts) {
  const hostSource = readFileSync(resolve(hostFile), 'utf8')
  const connectSource = readFileSync(resolve(connectFile), 'utf8')

  for (const token of [connectRoute, setupRoute, '{#download-nimotehost}', '{#host-install}', '{#host-source}']) {
    if (!hostSource.includes(token)) failures.push(`${hostFile}: missing route contract or anchor ${token}`)
  }
  for (const token of [hostRoute, setupRoute]) {
    if (!connectSource.includes(token)) failures.push(`${connectFile}: missing Host cross-link ${token}`)
  }
}

const englishHost = readFileSync(resolve('docs/docs/host.md'), 'utf8')
if (englishHost.includes('There is no additional Nimote account, public relay')) {
  failures.push('docs/docs/host.md: describes the optional Connect route as if it never requires an account or relay')
}

const manifest = JSON.parse(readFileSync(resolve('docs/public/downloads/nimote-connect/releases.json'), 'utf8'))
const themeManifest = JSON.parse(readFileSync(resolve('docs/.vitepress/theme/data/nimote-connect-releases.json'), 'utf8'))
if (JSON.stringify(themeManifest) !== JSON.stringify(manifest)) {
  failures.push('docs/.vitepress/theme/data/nimote-connect-releases.json: stale generated copy; run `node scripts/nimote-connect-manifest.mjs refresh`')
}
const versions = manifest.packages
  .filter(({ packageType }) => packageType === 'cli')
  .map(({ version }) => version)
  .sort((left, right) => right.localeCompare(left, undefined, { numeric: true }))
const currentVersion = versions[0]
const currentTargets = new Set(manifest.packages
  .filter(({ version, packageType }) => version === currentVersion && packageType === 'cli')
  .map(({ os, arch }) => `${os}-${arch}`))
for (const target of ['darwin-amd64', 'darwin-arm64', 'linux-amd64', 'linux-arm64', 'windows-amd64', 'windows-arm64']) {
  if (!currentTargets.has(target)) failures.push(`Release manifest ${currentVersion}: missing CLI target ${target}`)
}

if (failures.length) {
  console.error(failures.join('\n'))
  process.exit(1)
}

console.log(`Verified five Connect/Host guide pairs, app-facing routes, and six CLI targets for ${currentVersion}.`)

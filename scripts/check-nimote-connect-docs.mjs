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

const manifest = JSON.parse(readFileSync(resolve('docs/public/downloads/nimote-connect/releases.json'), 'utf8'))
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

console.log(`Verified five Nimote Connect guides and six CLI targets for ${currentVersion}.`)

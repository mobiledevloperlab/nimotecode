// Import visually reviewed screenshots named after their destination, with PNG inputs.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, extname, join } from 'node:path'
import sharp from 'sharp'

const [captureDirectory, serial, reviewedOn] = process.argv.slice(2)
if (!captureDirectory || !serial || !/^\d{4}-\d{2}-\d{2}$/.test(reviewedOn ?? '')) {
  throw new Error('Usage: node scripts/import-android-screenshots.mjs <reviewed-captures> <adb-serial> <YYYY-MM-DD>')
}

const app = execFileSync('adb', ['-s', serial, 'shell', 'dumpsys', 'package', 'com.nimote.nimotecode'], { encoding: 'utf8' })
const captureVersion = app.match(/^\s*versionName=(\d+\.\d+\.\d+)\s*$/m)?.[1]
const versionCode = Number(app.match(/^\s*versionCode=(\d+)/m)?.[1])
if (!captureVersion || !versionCode) throw new Error('Could not verify the NimoteCode version on the selected Android device')

const root = 'docs/public/images/placeholders'
const manifestPath = join(root, 'sources.json')
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
const provenance = { sourceUpdated: reviewedOn, captureVersion, versionCode, captureMethod: 'adb exec-out screencap -p' }
const portraitWidth = 1080
const portraitHeight = 2376

async function save(capture, output, details) {
  const bytes = await capture.toBuffer()
  const { width, height } = await sharp(bytes).metadata()
  writeFileSync(output, bytes)
  return { ...details, width, height, sha256: createHash('sha256').update(bytes).digest('hex') }
}

let imported = 0
for (const item of manifest.images) {
  const extension = extname(item.file)
  const scene = basename(item.file, extension)
  const input = join(captureDirectory, `${scene}.png`)
  if (!existsSync(input)) continue
  const capture = sharp(input)
  const { width, height } = await capture.metadata()
  const expectedAspect = portraitWidth / portraitHeight
  if (Math.abs((width / height) / expectedAspect - 1) > 0.01) {
    throw new Error(`${scene}: capture the full portrait viewport at ${portraitWidth}×${portraitHeight}`)
  }
  capture.resize(portraitWidth, portraitHeight, { fit: 'fill' })
  if (extension === '.jpg') capture.jpeg({ quality: 92, chromaSubsampling: '4:4:4' })
  Object.assign(item, await save(capture, join(root, item.file), { ...provenance, captureScene: scene }))
  imported++
}

const heroInput = join(captureDirectory, 'nimote-pro.png')
if (existsSync(heroInput)) {
  const hero = sharp(heroInput).resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 94 })
  Object.assign(manifest.hero, await save(hero, 'docs/public' + manifest.hero.file, provenance))
  imported++
}

if (!imported) throw new Error('No reviewed screenshot files found')
manifest.reviewedOn = reviewedOn
manifest.targetVersion = captureVersion
manifest.versionPolicy = 'ADB captures record the actual NimoteCode version and Android build per image. Earlier captures are listed in pendingRecapture. iOS capture provenance is published separately.'
manifest.pendingRecapture = manifest.images.filter(item => item.captureVersion !== captureVersion).map(item => item.file)
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
console.log(`Imported ${imported} reviewed NimoteCode ${captureVersion} (Android build ${versionCode}) screenshots.`)

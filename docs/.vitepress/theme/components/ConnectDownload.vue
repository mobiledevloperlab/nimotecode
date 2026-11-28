<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import manifest from '../data/nimote-connect-releases.json'
import translations from '../i18n/connect-download.json'
import '../styles/connect-download.css'

type ConnectPackage = {
  tag: string
  version: string
  os: 'darwin' | 'linux' | 'windows'
  arch: 'amd64' | 'arm64'
  packageType: 'cli' | 'gui'
  fileName: string
  downloadUrl: string
  sizeBytes: number
  sha256: string
}

const packages = manifest.packages as ConnectPackage[]
const versions = [...new Set(packages.filter(item => item.packageType === 'cli').map(item => item.version))]
  .sort((left, right) => right.localeCompare(left, undefined, { numeric: true }))
const latestVersion = versions[0] ?? ''
const latestPackages = packages.filter(item => item.packageType === 'cli' && item.version === latestVersion)
const latestTag = latestPackages[0]?.tag ?? ''
const releaseUrl = `https://github.com/mobiledevloperlab/nimote-connect/releases/tag/${encodeURIComponent(latestTag)}`
const manifestUrl = '/downloads/nimote-connect/releases.json'

const { lang } = useData()
const locale = computed(() => {
  const key = lang.value.split('-')[0]
  return key in translations ? key as keyof typeof translations : 'en'
})
const copy = computed(() => translations[locale.value])
const localePath = computed(() => locale.value === 'en' ? '' : `/${locale.value}`)
const platformNames: Record<ConnectPackage['os'], string> = {
  darwin: 'macOS',
  linux: 'Linux',
  windows: 'Windows',
}
const groups = computed(() => (['darwin', 'linux', 'windows'] as const).map(os => {
  const order = os === 'darwin' ? ['arm64', 'amd64'] : ['amd64', 'arm64']
  return {
    os,
    name: platformNames[os],
    packages: latestPackages
      .filter(item => item.os === os)
      .sort((left, right) => order.indexOf(left.arch) - order.indexOf(right.arch)),
  }
}).filter(group => group.packages.length > 0))
const archLabel = (item: ConnectPackage) =>
  (copy.value.architectures as Record<string, string>)[`${item.os}-${item.arch}`] ?? item.arch
const fileSuffix = (item: ConnectPackage) => item.fileName.replace(`nimote-connect-${item.version}-`, '')
const formatSize = (bytes: number) => `${(bytes / (1024 * 1024)).toFixed(1)} MB`
</script>

<template>
  <section class="connect-download" aria-labelledby="connect-download-title">
    <div class="connect-download-main">
      <p class="connect-download-label">{{ copy.label }}</p>
      <h3 id="connect-download-title">{{ copy.title }}</h3>
      <p class="connect-download-intro">{{ copy.intro }}</p>
      <p class="connect-download-version"><span>{{ copy.version }}</span><strong>v{{ latestVersion }}</strong></p>
      <div class="connect-download-actions">
        <a class="connect-download-primary" :href="releaseUrl">
          <span aria-hidden="true">↓</span>{{ copy.releaseButton }}
        </a>
        <a class="connect-download-secondary" :href="manifestUrl">{{ copy.manifest }}</a>
      </div>
    </div>
    <div class="connect-download-platforms">
      <article v-for="group in groups" :key="group.os">
        <h4>{{ group.name }}</h4>
        <p class="connect-download-hint">{{ copy.archHint }}</p>
        <a v-for="item in group.packages" :key="item.fileName" class="connect-download-asset" :href="item.downloadUrl">
          <span>{{ archLabel(item) }}</span>
          <small>{{ fileSuffix(item) }} · {{ formatSize(item.sizeBytes) }}</small>
        </a>
      </article>
    </div>
    <p class="connect-download-arch-help">{{ copy.archHelp }}</p>
    <div class="connect-download-notes">
      <p><strong>{{ copy.guiTitle }}</strong> {{ copy.guiNote }}</p>
      <p><strong>{{ copy.checksumTitle }}</strong> {{ copy.checksumNote }}</p>
    </div>
    <div class="connect-download-recommended">
      <strong>{{ copy.recommendedTitle }}</strong>
      <p>{{ copy.recommendedBody }}</p>
      <a :href="`${localePath}/docs/host/getting-started#install-over-ssh`">{{ copy.recommendedLink }} <span aria-hidden="true">→</span></a>
    </div>
    <p class="connect-download-all">{{ copy.allReleases }} <a :href="releaseUrl">{{ copy.allReleasesLink }} <span aria-hidden="true">→</span></a></p>
  </section>
</template>

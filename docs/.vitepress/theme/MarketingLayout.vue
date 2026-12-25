<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import NotFound from 'vitepress/dist/client/theme-default/NotFound.vue'
import VPHome from 'vitepress/dist/client/theme-default/components/VPHome.vue'
import VPNav from 'vitepress/dist/client/theme-default/components/VPNav.vue'
import VPSkipLink from 'vitepress/dist/client/theme-default/components/VPSkipLink.vue'
import SiteAnalytics from './SiteAnalytics.vue'
import SiteFooter from './SiteFooter.vue'
import NavDownload from './components/NavDownload.vue'

const { frontmatter, page, lang } = useData()
const rewardLocale = computed(() => {
  const key = lang.value.split('-')[0]
  return ['zh', 'ja', 'ko', 'es'].includes(key) ? key : 'en'
})
const rewardCopy = computed(() => ({
  en: ['Holiday Geek Rewards · Share honest feedback for 6 months of Pro free. Dec 26–Jan 26, 00:00 UTC.', 'Explore Geek Rewards'],
  zh: ['圣诞新年 Geek Rewards · 分享真实反馈，免费获得 6 个月 Pro。12 月 26 日至 2027 年 1 月 26 日 00:00 UTC。', '了解 Geek Rewards'],
  ja: ['年末年始の Geek Rewards · 率直な意見で Pro を6か月無料に。12月26日から2027年1月26日 00:00 UTCまで。', 'Geek Rewards を見る'],
  ko: ['연말연시 Geek Rewards · 솔직한 피드백을 공유하고 Pro 6개월 무료. 12월 26일부터 2027년 1월 26일 00:00 UTC까지.', 'Geek Rewards 살펴보기'],
  es: ['Holiday Geek Rewards · Comparte tu opinión y consigue 6 meses de Pro gratis. Del 26 de diciembre al 26 de enero de 2027 a las 00:00 UTC.', 'Descubrir Geek Rewards']
}[rewardLocale.value]))
const rewardDismissed = ref(false)
const rewardActive = ref(false)
let rewardTimer: ReturnType<typeof setTimeout> | undefined
// Show the holiday announcement from Christmas Day; applications start on December 26.
const rewardStart = Date.parse('2026-12-25T00:00:00Z')
const rewardEnd = Date.parse('2027-01-26T00:00:00Z')
function updateRewardWindow() {
  const now = Date.now()
  rewardActive.value = now >= rewardStart && now < rewardEnd
  const next = now < rewardStart ? rewardStart : now < rewardEnd ? rewardEnd : 0
  if (next) rewardTimer = setTimeout(updateRewardWindow, Math.min(next - now, 2_147_483_647))
}
const rewardCloseLabel = computed(() => ({ en: 'Dismiss Geek Rewards announcement', zh: '关闭 Geek Rewards 公告', ja: 'Geek Rewards のお知らせを閉じる', ko: 'Geek Rewards 공지 닫기', es: 'Cerrar el anuncio de Geek Rewards' }[rewardLocale.value]))
function dismissReward() {
  rewardDismissed.value = true
  try { localStorage.setItem('nimote.geek-rewards.holiday-2026.dismissed', '1') } catch { /* Dismiss for this visit when storage is unavailable. */ }
}
const rewardHref = computed(() => `${rewardLocale.value === 'en' ? '' : `/${rewardLocale.value}`}/geek-rewards`)
const isHomepage = computed(() => /^\/(?:zh\/|ja\/|ko\/|es\/)?(?:index(?:\.html)?)?$/.test(route.path))

/* Scroll reveal ---------------------------------------------------------
   Elements carrying `data-reveal` fade/slide in as they enter the viewport.
   Only observed elements receive a pending state. Content stays visible
   without JS, during navigation, and when reduced motion is requested. */
let revealObserver: IntersectionObserver | null = null
let motionPreference: MediaQueryList | null = null
let disposed = false
let spotlightFrame = 0
let spotlightPoint: { element: HTMLElement; x: number; y: number } | null = null

function moveSpotlight(event: PointerEvent): void {
  if (event.pointerType !== 'mouse' || motionPreference?.matches) return
  const element = (event.target as Element).closest<HTMLElement>(
    '.home-page-pillar, .home-page-community-card, .home-page-guide-card'
  )
  if (!element) return
  spotlightPoint = { element, x: event.clientX, y: event.clientY }
  if (spotlightFrame) return
  spotlightFrame = requestAnimationFrame(() => {
    spotlightFrame = 0
    if (!spotlightPoint?.element.isConnected) return
    const { element, x, y } = spotlightPoint
    const rect = element.getBoundingClientRect()
    element.style.setProperty('--pointer-x', `${x - rect.left}px`)
    element.style.setProperty('--pointer-y', `${y - rect.top}px`)
  })
}

function setupReveal(): void {
  if (typeof window === 'undefined' || disposed) return
  revealObserver?.disconnect()
  document.querySelectorAll('.reveal-pending').forEach(el => el.classList.remove('reveal-pending'))
  if (motionPreference?.matches || !('IntersectionObserver' in window)) return

  // Both locales use the same reveal rhythm, without requiring duplicate markup.
  const els = Array.from(document.querySelectorAll<HTMLElement>(
    '[data-reveal], .home-page-section-head, .home-page-pillar, .home-page-community-card, .home-page-guide-card'
  ))
  if (!els.length) return

  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const el = entry.target as HTMLElement
        el.classList.add('is-revealed')
        el.classList.remove('reveal-pending')
        revealObserver?.unobserve(el)
      }
    },
    { threshold: 0, rootMargin: '0px 0px -24px 0px' }
  )

  const viewport = window.innerHeight
  for (const el of els) {
    el.setAttribute('data-reveal', '')
    const rect = el.getBoundingClientRect()
    if (rect.top < viewport || el.matches(':focus-within')) {
      el.classList.add('is-revealed')
    } else {
      el.classList.remove('is-revealed')
      el.classList.add('reveal-pending')
      revealObserver.observe(el)
    }
  }
}

const route = useRoute()
const isReleaseRoute = computed(() => /^\/(?:(?:zh|ja|ko|es)\/)?(?:releases|changelog)(?:\/|$)/.test(route.path))
const isChangelogRoute = computed(() => /^\/(?:(?:zh|ja|ko|es)\/)?changelog\/?$/.test(route.path))
const isReleaseIndex = computed(() => /^\/(?:(?:zh|ja|ko|es)\/)?releases\/?$/.test(route.path))
onMounted(() => {
  updateRewardWindow()
  try { rewardDismissed.value = localStorage.getItem('nimote.geek-rewards.holiday-2026.dismissed') === '1' } catch { /* Keep the announcement visible. */ }
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionPreference.addEventListener('change', setupReveal)
  setupReveal()
  watch(
    () => route.path,
    () => nextTick(setupReveal)
  )
})
onBeforeUnmount(() => {
  disposed = true
  clearTimeout(rewardTimer)
  cancelAnimationFrame(spotlightFrame)
  spotlightPoint = null
  revealObserver?.disconnect()
  motionPreference?.removeEventListener('change', setupReveal)
})
</script>

<template>
  <SiteAnalytics />
  <div v-if="frontmatter.layout !== false" class="Layout nimote-marketing-layout" :class="[frontmatter.pageClass, { 'geek-home': isHomepage, 'release-page': isReleaseRoute, 'release-index': isReleaseIndex, 'release-detail': isReleaseRoute && !isReleaseIndex && !isChangelogRoute, 'release-changelog': isChangelogRoute }]" @pointermove="moveSpotlight">
    <VPSkipLink />
    <div v-if="isHomepage && rewardActive && !rewardDismissed" class="geek-rewards-banner">
      <svg class="geek-rewards-gift" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7C5 7 7 1 10 3c1.3.8 2 4 2 4Zm0 0c7 0 5-6 2-4-1.3.8-2 4-2 4Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
      <div class="geek-rewards-banner-content">
        <span>{{ rewardCopy[0] }}</span>
        <a :href="rewardHref">{{ rewardCopy[1] }} <span aria-hidden="true">→</span></a>
      </div>
      <button type="button" class="geek-rewards-close" :aria-label="rewardCloseLabel" @click="dismissReward"><span aria-hidden="true">×</span></button>
    </div>
    <VPNav><template #nav-bar-content-before><NavDownload /></template></VPNav>
    <main id="VPContent" class="nimote-marketing-main">
      <div v-if="isHomepage && rewardActive" class="holiday-home-decoration" aria-hidden="true">
        <div class="holiday-lights"><i v-for="n in 17" :key="n" /></div>
        <span class="holiday-ornament holiday-ornament-left">❄</span>
        <span class="holiday-ornament holiday-ornament-right">✧</span>
        <span v-for="n in 28" :key="n" class="holiday-snow" :style="{ left: `${(n * 37) % 100}%`, animationDelay: `${-((n * 7) % 15)}s`, animationDuration: `${10 + (n % 6)}s`, fontSize: `${10 + (n % 3) * 5}px` }">{{ n % 3 === 0 ? '❄' : '•' }}</span>
      </div>
      <NotFound v-if="page.isNotFound" />
      <VPHome v-else-if="frontmatter.layout === 'home'" />
      <div v-else class="nimote-marketing-doc">
        <Content class="vp-doc" />
      </div>
    </main>
    <SiteFooter />
  </div>
  <Content v-else />
</template>

<style scoped>
.geek-home .nimote-marketing-main { position: relative; }
 .holiday-home-decoration { position: absolute; inset: 0 0 auto; height: min(780px, 100vh); overflow: hidden; pointer-events: none; z-index: 5; color: #516a7a; }
.holiday-lights { position: absolute; top: 0; left: -1%; width: 102%; display: flex; justify-content: space-around; border-top: 2px solid #467865; }
.holiday-lights i { position: relative; width: 8px; height: 12px; margin-top: 4px; border-radius: 50%; background: #d85759; box-shadow: 0 0 8px #d8575970; }
.holiday-lights i::before { content: ''; position: absolute; left: 3px; top: -5px; height: 5px; border-left: 1px solid #467865; }
.holiday-lights i:nth-child(3n + 2) { background: #4e9c7d; box-shadow: 0 0 8px #4e9c7d70; }
.holiday-lights i:nth-child(3n) { background: #d9a94c; box-shadow: 0 0 8px #d9a94c70; }
.holiday-ornament { position: absolute; top: 42px; opacity: .6; font-size: 36px; color: #508879; }
.holiday-ornament-left { left: 5%; }
.holiday-ornament-right { right: 5%; font-size: 46px; color: #bd8d42; }
.holiday-snow { position: absolute; top: -30px; line-height: 1; opacity: 0; animation: holiday-fall 12s linear infinite; }
:global(.dark) .holiday-home-decoration { color: #e1f1f2; }
@keyframes holiday-fall { 0% { transform: translate3d(0,0,0); opacity: 0; } 8% { opacity: .75; } 90% { opacity: .75; } 100% { transform: translate3d(25px,780px,0); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .holiday-snow { animation: none; display: none; } }
@media (max-width: 600px) { .holiday-home-decoration { height: min(620px, 100vh); } .holiday-ornament { top: 30px; font-size: 26px; } .holiday-lights i:nth-child(even) { display: none; } }

.geek-rewards-banner { position: relative; display: flex; justify-content: center; align-items: center; min-height: 44px; padding: 9px 56px; background: var(--nimote-bg-subtle); border-bottom: 1px solid var(--nimote-border-accent); color: var(--nimote-text-primary); text-align: center; font-size: 14px; line-height: 1.5; }
.geek-rewards-gift { flex: none; width: 20px; height: 20px; margin-right: 10px; color: var(--nimote-link); }
.geek-rewards-banner-content { display: flex; justify-content: center; flex-wrap: wrap; gap: 2px 12px; }
.geek-rewards-banner a { color: var(--nimote-link); font-weight: 650; text-decoration: underline; text-underline-offset: 3px; }
.geek-rewards-close { position: absolute; right: 8px; top: 50%; transform: translateY(-50%); display: grid; place-items: center; width: 40px; height: 40px; border-radius: var(--nimote-radius-sm); color: var(--nimote-text-secondary); font-size: 23px; line-height: 1; cursor: pointer; }
.geek-rewards-close:hover { color: var(--nimote-text-primary); background: var(--nimote-bg-elevated); }
.geek-rewards-banner :is(a, button):focus-visible { outline: 2px solid var(--nimote-link); outline-offset: 3px; }
@media (min-width: 960px) {
  .geek-home :deep(.VPNav) { position: sticky; top: 0; }
  .geek-home .nimote-marketing-main { padding-top: 0; }
}
</style>

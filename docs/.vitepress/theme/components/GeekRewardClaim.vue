<script setup>
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { analyticsChoice } from '../websitePrivacy'
const { lang } = useData()
const copy = computed(() => ({
  en: ['Get 6 Months of Pro', 'Claim My Reward', 'Or email', 'Copy email', 'Email copied.', 'Copy the email address shown above.'],
  zh: ['免费获得 6 个月 Pro', '领取奖励', '或发送邮件至', '复制邮箱', '邮箱已复制。', '请复制上方邮箱地址。'],
  ja: ['Pro を6か月無料で', '特典を申請', 'またはメール', 'アドレスをコピー', 'コピーしました。', '上記アドレスをコピーしてください。'],
  ko: ['Pro 6개월 무료 받기', '보상 신청', '또는 이메일', '이메일 복사', '복사했습니다.', '위 이메일 주소를 복사해 주세요.'],
  es: ['Consigue 6 meses de Pro', 'Solicitar mi recompensa', 'O escribe a', 'Copiar correo', 'Correo copiado.', 'Copia la dirección indicada arriba.']
}[lang.value.split('-')[0]] || ['Get 6 Months of Pro', 'Claim My Reward', 'Or email', 'Copy email', 'Email copied.', 'Copy the email address shown above.']))
const email = 'support@nimotecode.com'
const subject = 'NimoteCode Geek Rewards — Claim My 6 Months of Pro'
const body = `Hi NimoteCode Team,

I'd like to participate in the Geek Rewards Program.

NimoteCode account email:

Device and operating system:

App version (if available):

My experience with NimoteCode:

Bugs or suggestions (optional):

Link to my public post, blog, or video (optional):

Thanks!`
const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
const status = ref('')
function track(name) { if (analyticsChoice() === 'allow') window.gtag?.('event', name, {}) }
async function copyEmail() {
  try { await navigator.clipboard.writeText(email); status.value = copy.value[4]; track('geek_rewards_email_copy') }
  catch { status.value = copy.value[5] }
}
</script>
<template>
  <div class="reward-claim">
    <a class="reward-button" :href="href" @click="track('geek_rewards_email_click')">{{ copy[0] }} / {{ copy[1] }}</a>
    <p>{{ copy[2] }} <strong>{{ email }}</strong> <button type="button" @click="copyEmail">{{ copy[3] }}</button></p>
    <span role="status">{{ status }}</span>
  </div>
</template>
<style scoped>
.reward-claim { margin: 24px 0; }
.reward-button { display: inline-block; padding: 12px 20px; border-radius: 20px; background: var(--vp-c-brand-1); color: var(--vp-c-bg) !important; font-weight: 700; text-decoration: none !important; }
button { color: var(--vp-c-brand-1); text-decoration: underline; cursor: pointer; margin-left: 8px; }
</style>

<template>
  <div class="holiday-decoration" aria-hidden="true">
    <span class="holiday-sparkle">✦</span>
    <svg viewBox="0 0 132 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 54h49M43 12v45" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".45"/>
      <path d="M43 14 28 35h8L24 51h38L50 35h8L43 14Z" fill="var(--vp-c-brand-soft)" stroke="var(--vp-c-brand-1)" stroke-width="2" stroke-linejoin="round"/>
      <path d="m43 6 1.5 3 3.3.5-2.4 2.3.6 3.2-3-1.5-3 1.5.6-3.2-2.4-2.3 3.3-.5L43 6Z" fill="#cb9436"/>
      <rect x="78" y="35" width="31" height="22" rx="3" fill="var(--vp-c-brand-soft)" stroke="var(--vp-c-brand-1)" stroke-width="2"/>
      <path d="M75 35h37v6H75zM93.5 35v22M93 35c-15 0-11-12-5-8 3 2 5 8 5 8Zm1 0c15 0 11-12 5-8-3 2-5 8-5 8Z" stroke="var(--vp-c-brand-1)" stroke-width="2" stroke-linejoin="round"/>
      <path d="M13 18h6m-3-3v6m98-4h8m-4-4v8M68 10h4m-2-2v4" stroke="#cb9436" stroke-width="2" stroke-linecap="round"/>
    </svg>
    <span class="holiday-sparkle">✦</span>
  </div>
</template>
<style scoped>
.holiday-decoration { display: flex; align-items: center; gap: 10px; width: fit-content; margin: 0 0 20px; padding: 8px 16px; border: 1px solid var(--vp-c-divider); border-radius: 16px; background: var(--vp-c-bg-soft); color: var(--vp-c-brand-1); }
.holiday-decoration svg { display: block; width: 110px; height: auto; }
.holiday-sparkle { color: #b77e23; font-size: 14px; }
</style>

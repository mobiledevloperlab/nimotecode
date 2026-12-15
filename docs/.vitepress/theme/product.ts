/**
 * The public product contract. Keep plan, trial and BYOK language here so
 * marketing, documentation, schema and UI components cannot drift apart.
 */
export const product = {
  free: [
    'Local and SSH workspaces',
    'Editor and two concurrent terminals',
    'Basic Git, including fetch, push, pull and branch switching',
    'Remote content search',
    'AI Chat with your own provider and 10 built-in Agent tasks per day',
    'Basic LSP diagnostics, completion, navigation and debugging',
    'Basic Android Local Linux and shared folders',
    'Create and run terminal-backed Tasks'
  ],
  pro: [
    'Unlimited built-in AI Agent tasks, external ACP agents and terminal inline AI',
    'Advanced Git workflows and GitHub collaboration',
    'More than two terminal sessions',
    'Persistent sessions with SSH and the running Host service bundled with Nimote Connect',
    'Host, Docker, Compose and Dev Containers on SSH hosts',
    'Advanced LSP code actions, guided installation and debugger expressions',
    'Batch SSH file operations and Sync / Cache',
    'Local Linux development tool management'
  ],
  byok: 'Bring your own API key and provider account; NimoteCode does not sell model usage or credits.'
} as const

export const productCopy = {
  en: {
    byok: product.byok
  },
  zh: {
    byok: '自带 API Key 和 Provider 账户；NimoteCode 不销售模型用量或额度。'
  },
  ja: {
    byok: 'API キーとプロバイダーアカウントは各自で用意してください。モデル利用量やクレジットは含まれません。'
  },
  ko: {
    byok: 'API 키와 제공업체 계정을 직접 준비하세요. 모델 사용량이나 크레딧은 포함되지 않습니다.'
  },
  es: {
    byok: 'Usa tu propia clave API y cuenta del proveedor. No se incluyen consumo ni créditos de modelos.'
  }
} as const

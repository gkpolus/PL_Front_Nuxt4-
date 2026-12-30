import { sha256 } from '@/utils/sha256'

export type VkIdProvider = 'vkid' | 'mail_ru'

const STORAGE_STATE = 'vk_oauth_state'
const STORAGE_VERIFIER = 'vk_code_verifier'

function getCrypto(): Crypto {
  if (typeof globalThis.crypto === 'undefined') {
    throw new Error('Браузер не поддерживает Web Crypto API')
  }
  return globalThis.crypto
}

function createCodeVerifier(length = 64): string {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_'
  const randomValues = new Uint8Array(length)
  getCrypto().getRandomValues(randomValues)
  return Array.from(randomValues, (value) => chars[value % chars.length]).join('')
}

function createOAuthState(): string {
  const cryptoApi = getCrypto()
  if (cryptoApi.randomUUID) {
    return cryptoApi.randomUUID().replace(/-/g, '') + cryptoApi.randomUUID().replace(/-/g, '')
  }
  return createCodeVerifier(64)
}

async function digestSha256(data: Uint8Array): Promise<Uint8Array> {
  if (typeof globalThis.crypto?.subtle?.digest === 'function') {
    const digest = await globalThis.crypto.subtle.digest('SHA-256', data)
    return new Uint8Array(digest)
  }
  return sha256(data)
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = ''
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte)
  })
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

async function createCodeChallenge(codeVerifier: string): Promise<string> {
  const data = new TextEncoder().encode(codeVerifier)
  const bytes = await digestSha256(data)
  return bytesToBase64Url(bytes)
}

export function useVkIdOAuth() {
  const runtimeConfig = useRuntimeConfig()

  const getRedirectUri = () => {
    const oauthConfig = runtimeConfig.public.vkOAuth
    if (typeof window !== 'undefined' && window.location.origin.includes('localhost')) {
      return oauthConfig.localRedirectUri
    }
    return oauthConfig.productionRedirectUri
  }

  const loginWithVkId = async (provider: VkIdProvider = 'vkid') => {
    if (import.meta.server || typeof window === 'undefined') {
      throw new Error('OAuth доступен только в браузере')
    }

    const oauthConfig = runtimeConfig.public.vkOAuth

    if (!oauthConfig.clientId) {
      throw new Error('Не настроен client_id для входа через VK ID')
    }

    const codeVerifier = createCodeVerifier()
    const codeChallenge = await createCodeChallenge(codeVerifier)
    const state = createOAuthState()

    localStorage.setItem(STORAGE_VERIFIER, codeVerifier)
    localStorage.setItem(STORAGE_STATE, state)

    const params = new URLSearchParams({
      response_type: 'code',
      client_id: String(oauthConfig.clientId),
      redirect_uri: getRedirectUri(),
      state,
      code_challenge: codeChallenge,
      code_challenge_method: 'S256',
      scope: 'email phone',
      provider,
    })

    window.location.href = `https://id.vk.ru/authorize?${params.toString()}`
  }

  const consumeStoredPkce = () => {
    const codeVerifier = localStorage.getItem(STORAGE_VERIFIER) || ''
    const state = localStorage.getItem(STORAGE_STATE) || ''
    localStorage.removeItem(STORAGE_VERIFIER)
    localStorage.removeItem(STORAGE_STATE)
    return { codeVerifier, state }
  }

  return {
    getRedirectUri,
    loginWithVkId,
    consumeStoredPkce,
  }
}

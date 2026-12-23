<template>
  <main class="vk_redirect">
    <div class="vk_redirect_card">
      <h1>Вход через VK ID</h1>
      <p v-if="loading">Завершаем авторизацию...</p>
      <p v-else-if="errorMessage" class="error">{{ errorMessage }}</p>
      <p v-else>Авторизация выполнена, перенаправляем...</p>
    </div>
  </main>
</template>

<script setup lang="ts">
import axios from 'axios'
import { apiConfig } from '~/api/api'
import { useAuthStore } from '~/stores/auth'

const route = useRoute()
const authStore = useAuthStore()
const { getRedirectUri, consumeStoredPkce } = useVkIdOAuth()

const loading = ref(true)
const errorMessage = ref('')

onMounted(async () => {
  const code = typeof route.query.code === 'string' ? route.query.code : ''
  const state = typeof route.query.state === 'string' ? route.query.state : ''
  const deviceId = typeof route.query.device_id === 'string' ? route.query.device_id : ''
  const oauthError = typeof route.query.error === 'string' ? route.query.error : ''

  if (oauthError) {
    errorMessage.value = 'Авторизация отклонена.'
    loading.value = false
    return
  }

  if (!code || !deviceId) {
    errorMessage.value = 'VK ID не вернул данные для входа.'
    loading.value = false
    return
  }

  const { codeVerifier, state: savedState } = consumeStoredPkce()

  if (!codeVerifier || !savedState || savedState !== state) {
    errorMessage.value = 'Не удалось проверить OAuth-сессию.'
    loading.value = false
    return
  }

  try {
    const response = await axios.post(apiConfig.auth_vk, {
      code,
      redirect_uri: getRedirectUri(),
      code_verifier: codeVerifier,
      device_id: deviceId,
      state,
    })

    const payload = response.data
    if (!payload?.access || !payload?.refresh) {
      errorMessage.value = 'Сервер не вернул токены авторизации.'
      return
    }

    await authStore.finishSocialLogin(
      payload.access,
      payload.refresh,
      payload.get_auth_user_type ?? null,
    )
  } catch (error: any) {
    errorMessage.value = error?.response?.data?.error || 'Не удалось войти через VK ID.'
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.vk_redirect {
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

.vk_redirect_card {
  width: 100%;
  max-width: 520px;
  padding: 40px;
  border-radius: 8px;
  background-color: #ffffff;
  box-shadow: 0 10px 35px #00000014;
  text-align: center;
}

.vk_redirect_card h1 {
  margin: 0 0 15px;
  font-size: 30px;
}

.vk_redirect_card p {
  margin: 0;
  font-size: 16px;
}

.error {
  color: #ce2e41;
  font-weight: 700;
}
</style>

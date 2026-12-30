<template>
  <main class="yandex_callback">
    <div class="yandex_callback_card">
      <h1>Вход через Яндекс</h1>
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
const runtimeConfig = useRuntimeConfig()

const loading = ref(true)
const errorMessage = ref('')

const getYandexRedirectUri = () => {
  const oauthConfig = runtimeConfig.public.yandexOAuth
  if (typeof window !== 'undefined' && window.location.origin.includes('localhost')) {
    return oauthConfig.localRedirectUri
  }
  return oauthConfig.productionRedirectUri
}

onMounted(async () => {
  const code = typeof route.query.code === 'string' ? route.query.code : ''
  const state = typeof route.query.state === 'string' ? route.query.state : ''
  const oauthError = typeof route.query.error === 'string' ? route.query.error : ''

  if (oauthError) {
    errorMessage.value = 'Яндекс отклонил авторизацию.'
    loading.value = false
    return
  }

  if (!code) {
    errorMessage.value = 'Яндекс не вернул код авторизации.'
    loading.value = false
    return
  }

  const savedState = localStorage.getItem('yandex_oauth_state')
  localStorage.removeItem('yandex_oauth_state')

  if (savedState && savedState !== state) {
    errorMessage.value = 'Не удалось проверить состояние OAuth-сессии.'
    loading.value = false
    return
  }

  try {
    const response = await axios.post(apiConfig.auth_yandex, {
      code,
      redirect_uri: getYandexRedirectUri(),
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
    errorMessage.value = error?.response?.data?.error || 'Не удалось войти через Яндекс.'
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.yandex_callback{
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}
.yandex_callback_card{
  width: 100%;
  max-width: 520px;
  padding: 40px;
  border-radius: 8px;
  background-color: #FFFFFF;
  box-shadow: 0 10px 35px #00000014;
  text-align: center;
}
.yandex_callback_card h1{
  margin: 0 0 15px;
  font-size: 30px;
}
.yandex_callback_card p{
  margin: 0;
  font-size: 16px;
}
.error{
  color: #CE2E41;
  font-weight: 700;
}
</style>

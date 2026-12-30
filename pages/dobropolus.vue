<script setup>
import { API } from '~/api/api'
import DobroReport from '~/components/DobroReport.vue'

const { data, error, status, refresh } = await useAsyncData('dobropolus-report',
  async () => {
    const data = await $fetch(API.replace(/\/$/, '') + '/dobropolus/report/', { timeout: 10000, retry: 1, cache: 'no-store' })
    if (!Array.isArray(data) || !data.every(row => row && typeof row.fund === 'string'
        && typeof row.purpose === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(row.date)
        && /^\d{1,10}\.\d{2}$/.test(row.amount))) throw new Error('Некорректный ответ отчёта')
    return data
  },
  { default: () => [], getCachedData: (key, app) => app.isHydrating ? app.payload.data[key] : undefined })
useSeoMeta({ title: 'ДОБРОПОЛЮС — помощь людям через фонды | ГК ПОЛЮС',
  description: 'Отчёт ГК ПОЛЮС о помощи через благотворительные фонды. Суммы по годам, получатели и назначение переводов.' })
</script>

<template>
  <DobroReport :rows="data || []" :failed="!!error" :pending="status === 'pending'" @retry="refresh()" />
</template>

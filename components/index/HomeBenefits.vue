<template>
  <section class="polus-perks home-benefits content" aria-label="Преимущества">
    <ul class="polus-perks__list">
      <li v-for="item in items" :key="item.key">
        <NuxtLink
          v-if="item.to"
          :to="item.to"
          class="polus-perks__button"
          :class="{ 'polus-perks__button--business': item.business }"
        >
          <img class="polus-perks__icon" :src="item.icon" width="64" height="64" alt="">
          <span class="polus-perks__title">{{ item.title }}</span>
          <span class="polus-perks__action">{{ item.action }}<span class="polus-perks__arrow" aria-hidden="true">→</span></span>
        </NuxtLink>
        <button
          v-else
          type="button"
          class="polus-perks__button"
          :class="{ 'polus-perks__button--business': item.business }"
          @click="item.onClick?.()"
        >
          <img class="polus-perks__icon" :src="item.icon" width="64" height="64" alt="">
          <span class="polus-perks__title">{{ item.title }}</span>
          <span class="polus-perks__action">{{ item.action }}<span class="polus-perks__arrow" aria-hidden="true">→</span></span>
        </button>
      </li>
    </ul>
  </section>
</template>

<script lang="ts" setup>
import { useAuthStore } from '@/stores/auth'

const store = useAuthStore()
const { cost_analysis, callback } = storeToRefs(store)

const items = computed(() => [
  {
    key: 'distributor',
    title: 'Официальный дистрибьютор',
    action: 'Подробнее',
    icon: '/home/perks/distributor.svg',
    to: '/about',
  },
  {
    key: 'payment',
    title: 'Гибкие условия оплаты',
    action: 'Как оплатить',
    icon: '/home/perks/payment.svg',
    to: '/pay',
  },
  {
    key: 'estimate',
    title: 'Бесплатный расчёт',
    action: 'Рассчитать',
    icon: '/home/perks/estimate.svg',
    onClick: () => { cost_analysis.value = true },
  },
  {
    key: 'manager',
    title: 'Личный менеджер',
    action: 'Связаться',
    icon: '/home/perks/manager.svg',
    onClick: () => { callback.value = true },
  },
  {
    key: 'schedule',
    title: 'Доставка по графику',
    action: 'О доставке',
    icon: '/home/perks/schedule.svg',
    to: '/delivery',
  },
  {
    key: 'business',
    title: 'Покупки для юрлиц',
    action: 'Для бизнеса',
    icon: '/home/perks/business.svg',
    to: '/wholesale',
    business: true,
  },
])
</script>

<style scoped>
.polus-perks {
  container: polus-perks / inline-size;
  margin: 16px auto 0;
  font-family: "GT Eesti Pro Text", "Segoe UI", Arial, sans-serif;
  color: #21252c;
  --perk-red: #c91b39;
}

.polus-perks,
.polus-perks * {
  box-sizing: border-box;
}

.polus-perks__list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  margin: 0;
  padding: 6px;
  list-style: none !important;
  background: white;
  border: 1px solid #e1e4e8;
  border-radius: 19px;
}

.polus-perks__list > li {
  display: flex;
  align-items: stretch;
  padding: 0;
  margin: 0;
  min-width: 0;
  list-style: none !important;
}

.polus-perks__list > li + li {
  border-top: 1px solid #e4e6eb;
}

.polus-perks__button {
  display: grid;
  grid-template-columns: 46px minmax(0, 1fr) 34px;
  align-items: center;
  gap: 7px;
  font: inherit;
  color: inherit;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  border: 0;
  border-radius: 13px !important;
  margin: 0;
  min-height: 67px;
  padding: 9px 10px;
  width: 100%;
  background: transparent;
  appearance: none;
  opacity: 1;
  transition: background-color .16s, color .16s;
}

.polus-perks__button:hover {
  opacity: 1;
}

.polus-perks__button--business {
  background: #242c36;
  color: white;
}

.polus-perks__icon {
  width: 100%;
  max-width: 83px;
  height: auto;
  display: block;
  filter: drop-shadow(0 3px 3px #1523381d);
}

.polus-perks__title {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -.025em;
  line-height: 1.18;
  overflow-wrap: anywhere;
}

.polus-perks__action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  border-radius: 999px;
  min-height: 34px;
  padding: 0;
  background: white;
  border: 1px solid #dfe3e6;
  color: #21252c;
  font-size: 0;
  font-weight: 500;
  white-space: nowrap;
  line-height: 1.1;
  transition: background-color .16s, color .16s;
}

.polus-perks__arrow {
  color: var(--perk-red);
  font: 18px/1 Arial, sans-serif;
}

.polus-perks__button:is(:hover, :focus-visible) .polus-perks__action {
  color: white;
  background: var(--perk-red);
  border-color: var(--perk-red);
}

.polus-perks__button:is(:hover, :focus-visible) .polus-perks__arrow {
  color: white;
}

.polus-perks__button:focus-visible {
  outline: 3px solid #2079cf;
  outline-offset: -2px;
}

@container polus-perks (min-width: 352px) {
  .polus-perks__button {
    grid-template-columns: 52px minmax(0, 1fr) auto;
    gap: 9px;
    min-height: 74px;
  }

  .polus-perks__title {
    font-size: 16px;
  }

  .polus-perks__action {
    font-size: 13px;
    padding: 6px 10px;
    gap: 5px;
  }
}

@container polus-perks (min-width: 650px) {
  .polus-perks__list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    padding: 9px 5px;
    gap: 8px 0;
  }

  .polus-perks__list > li + li {
    border-top: 0;
    border-left: 1px solid #e4e6eb;
  }

  .polus-perks__list > li:nth-child(4) {
    border-left: none;
  }

  .polus-perks__button {
    display: grid;
    grid-template-columns: 28% minmax(0, 1fr);
    grid-template-rows: 1fr auto;
    justify-items: start;
    align-items: start;
    gap: 11px 8px;
    min-height: 115px;
    padding: 14px 9px;
  }

  .polus-perks__icon {
    grid-row: 1 / 3;
    align-self: center;
    justify-self: center;
  }

  .polus-perks__title {
    font-size: clamp(16px, 2.1cqw, 18px);
  }

  .polus-perks__action {
    min-height: 32px;
    padding: 6px 10px;
  }
}

@container polus-perks (min-width: 1120px) {
  .polus-perks__list {
    grid-template-columns: 1.06fr 1fr 1fr 1fr 1fr 1.03fr;
    gap: 0;
  }

  .polus-perks__list > li:nth-child(4) {
    border-left: 1px solid #e4e6eb;
  }

  .polus-perks__button {
    min-height: 124px;
    padding: 16px 7px;
    gap: 12px 6px;
    grid-template-columns: 29% minmax(0, 1fr);
  }

  .polus-perks__title {
    font-size: clamp(15px, 1.30cqw, 18px);
  }

  .polus-perks__action {
    padding: 6px 9px;
    font-size: clamp(12px, 1cqw, 14px);
  }
}

@media (max-width: 740px) {
  .polus-perks {
    margin-top: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .polus-perks__action,
  .polus-perks__button {
    transition: none;
  }
}
</style>

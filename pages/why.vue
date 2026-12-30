<template>
  <BreadCrabms></BreadCrabms>
  <PageTitle :title="`Почему стоит выбрать ГК «Полюс»`"></PageTitle>

  <div class="buyer-tabs">
    <button
      type="button"
      class="buyer-tab"
      :class="{ active: activeBuyerTab === 'private' }"
      @click="activeBuyerTab = 'private'"
    >
      Для физических лиц
    </button>
    <button
      type="button"
      class="buyer-tab"
      :class="{ active: activeBuyerTab === 'legal' }"
      @click="activeBuyerTab = 'legal'"
    >
      Для юридических лиц
    </button>
  </div>

  <div class="content steps_section">
    <EditorJsRenderer :content="activeBuyerTab === 'private' ? why_private : why_legal"></EditorJsRenderer>
    <!-- <section>
      <h2>1 шаг. Выбор товаров</h2>
      <p>Выберите интересующие товары и нажмите на кнопку «В корзину».</p>
      <img src="~/assets/img/step1.png" alt="">
    </section>

    <section>
      <h2>2 шаг. Окно выбора</h2>
      <p>В открывшемся окне выберите перейти в корзину или продолжить покупки нажав соответствующую кнопку.</p>
      <img src="~/assets/img/step2.png" alt="">
    </section>
    
    <section>
      <h2>3 шаг. Переход в корзину</h2>
      <p>После завершения выбор товаров переходите в корзину нажав на иконку вверху сайта.</p>
      <p>Для вашего удобства, корзина со списком выбранных товаров расположена еще и в шапке сайта. 
        Нажав кнопку «Перейти в корзину», вы перейдете в корзину.</p>
      <img src="~/assets/img/step3.png" alt="">
    </section>

    <section>
      <h2>4 шаг. Корзина</h2>
      <p>В корзине проверяем все добавленные товары. Если купили не все, можно перейти в каталог и добавить новые товары. Можно менять количество и удалять товары. Для завершения заказа нажимаем на кнопку "Оформить заказ".</p>
      <img src="" alt="">
    </section> -->
  </div>
  <IndexGiveLead></IndexGiveLead>
</template>

<script lang="ts" setup>
import { applyListedSeo } from '~/utils/pageSeo'
applyListedSeo('/why')
import axios from 'axios'
import { apiConfig } from '~/api/api'

const why_private = ref<any>(null)
const why_legal = ref<any>(null)
const activeBuyerTab = ref<'private' | 'legal'>('private')

async function fetchWhyPay() {
  try {
    const { data } = await axios.get(apiConfig.why_pay)
    const page = Array.isArray(data) ? data[0] : data
    why_private.value = page?.private_content ?? null
    why_legal.value = page?.legal_content ?? null
  } catch {
    why_private.value = null
    why_legal.value = null
  }
}

onMounted(() => {
  fetchWhyPay()
})

definePageMeta({
  layout: 'page',
  title: 'Заказ в интернет-магазине',
  description: 'Заказ в интернет-магазине',
  breadcrumbs: [
  {
    title: 'Заказ в интернет-магазине',
    url: '/why'
  }
  ],
  breadcrumbsTitle: 'Заказ в интернет-магазине',
  breadcrumbsDescription: 'Заказ в интернет-магазине'
})
</script>

<style scoped>
  .buyer-tabs{
    max-width: 1200px;
    width: 100%;
    margin: 0 auto;
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    max-width: 1320px;
  }

  .buyer-tab{
    appearance: none;
    border: 1px solid rgba(0,0,0,.12);
    background: #fff;
    color: #111;
    padding: 10px 14px;
    border-radius: 10px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color .15s ease, border-color .15s ease, color .15s ease;
  }

  .buyer-tab.active{
    border-color: #111;
    background: #111;
    color: #fff;
  }

  .buyer-tab:focus-visible{
    outline: 2px solid rgba(17,17,17,.35);
    outline-offset: 2px;
  }

  .steps_section{
    display: flex;
    flex-direction: column;
    gap: 40px;
    background-color: #FFFFFF;
    padding: 40px 40px 40px 40px;
    border-radius: 5px;
    margin: 40px auto 40px auto;

    section{
      padding: 40px 40px 40px 40px;
      background-color: #FFFFFF;
      border-radius: 5px;
      
      h2{
        font-weight: 700;
        font-size: 30px;
      }
      
      p{
        font-size: 16px;
        margin: 0px 0px 20px 0px;
      }
    }
  }

  .steps_section section:last-child{
    margin: 0px 0px 125px 0px;
  }
</style>
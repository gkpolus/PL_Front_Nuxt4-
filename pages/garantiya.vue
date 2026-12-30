<template>
  <div class="garantiya_settings">
    <BreadCrabms style="margin: 0 auto;" class="content"></BreadCrabms>
    <PageTitle :title="'Гарантия на продукцию и услуги'"></PageTitle>

    <section v-if="hasPageContent" class="content garantiya_text">
      <EditorJsRenderer :content="pageContent"></EditorJsRenderer>
    </section>

    <section>
      <div class="garantiya_contacts">

        <svg class="garantiya_contacts_fon" width="393" height="419" viewBox="0 0 393 419" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g opacity="0.25">
        <path d="M292.999 503.376V323.25C195.342 269.375 97.6562 215.5 0 161.625C97.6562 275.552 195.342 389.449 292.999 503.376Z" fill="white"/>
        <path d="M274.278 456.884V329.638C205.277 291.582 136.306 253.526 67.3047 215.47C136.306 295.951 205.277 376.403 274.278 456.884Z" fill="url(#paint0_linear_126_3993)"/>
        <path d="M585.996 161.625L386.465 418.676L540.889 170.995L585.996 161.625Z" fill="white"/>
        <path d="M77.5039 112.27C149.337 84.7298 221.171 57.1594 293.004 29.6192V0C221.171 37.4233 149.337 74.8466 77.5039 112.3V112.27Z" fill="#CE2E41"/>
        <path d="M585.999 161.625C488.342 215.531 390.656 269.406 293 323.281V0C390.656 53.8751 488.342 107.78 585.999 161.655V161.625Z" fill="#CE2E41"/>
        <path opacity="0.59" d="M515.306 173.346C447.691 210.648 380.076 247.951 312.461 285.254V61.4373C380.076 98.7401 447.691 136.043 515.306 173.346Z" fill="url(#paint1_linear_126_3993)"/>
        </g>
        <defs>
        <linearGradient id="paint0_linear_126_3993" x1="-7.2105" y1="169.731" x2="206.03" y2="339.07" gradientUnits="userSpaceOnUse">
        <stop stop-color="white"/>
        <stop offset="0.22" stop-color="white" stop-opacity="0.5776"/>
        <stop offset="0.6" stop-color="white" stop-opacity="0.1296"/>
        <stop offset="0.87" stop-color="white" stop-opacity="0.01"/>
        <stop offset="1" stop-color="white" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="paint1_linear_126_3993" x1="269.463" y1="357.299" x2="408.219" y2="126.823" gradientUnits="userSpaceOnUse">
        <stop/>
        <stop offset="1" stop-opacity="0"/>
        </linearGradient>
        </defs>
        </svg>

        <h2>Мы непрерывно работаем над повышением уровня качества товара</h2>
        <div>
          <p>
            Если не удовлетворило качество товара
          </p>
          <p>
            Просим сообщить  по телефону 
            <span>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.62 7.79C5.06 10.62 7.38 12.93 10.21 14.38L12.41 12.18C12.68 11.91 13.08 11.82 13.43 11.94C14.55 12.31 15.76 12.51 17 12.51C17.55 12.51 18 12.96 18 13.51V17C18 17.55 17.55 18 17 18C7.61 18 0 10.39 0 1C0 0.45 0.45 0 1 0H4.5C5.05 0 5.5 0.45 5.5 1C5.5 2.25 5.7 3.45 6.07 4.57C6.18 4.92 6.1 5.31 5.82 5.59L3.62 7.79Z" fill="white"/>
              </svg>
              {{ contacts?.phone }}
            </span>
          </p>
          <p>
            либо на электронный адрес 
            <span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z" fill="white"/>
              </svg>
              {{ contacts?.email }}
            </span>
          </p>
        </div>
        <p>
          Ваше письмо увидит руководство компании и будут предприняты соответствующие меры.
        </p>
        <span>
          <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 0.5C4.032 0.5 0 4.532 0 9.5C0 14.468 4.032 18.5 9 18.5C13.968 18.5 18 14.468 18 9.5C18 4.532 13.968 0.5 9 0.5ZM7.2 14L2.7 9.5L3.969 8.231L7.2 11.453L14.031 4.622L15.3 5.9L7.2 14Z" fill="#CE2E41"/>
          <path d="M7.2 14L2.7 9.5L3.969 8.231L7.2 11.453L14.031 4.622L15.3 5.9L7.2 14Z" fill="white"/>
          </svg>
          Только зная Ваше мнение о предоставляемом сервисе, мы можем меняться к лучшему и делать свою работу еще более качественно!
        </span>
      </div>
    </section>
  </div>  
</template>
<script lang="ts" setup>
import { applyListedSeo } from '~/utils/pageSeo'
applyListedSeo('/garantiya')
import {storeToRefs} from 'pinia';
import {useAuthStore} from '@/stores/auth';
import { apiConfig } from '~/api/api'
import { editorHasText, loadEditorPage } from '~/utils/infoPage'
import { readNuxtPayload } from '~/utils/catalogPage'
const {contacts} = storeToRefs(useAuthStore())

const { data: editorPage } = await useAsyncData(
  'garantiya-page',
  () => loadEditorPage(apiConfig.garantiya),
  { getCachedData: readNuxtPayload },
)
const pageContent = computed(() => editorPage.value?.content ?? null)
const hasPageContent = computed(() => editorHasText(pageContent.value))

definePageMeta({
  layout: 'page',
  title: 'Гарантии и возврат',
  description: 'Гарантия и возврат товара',
  breadcrumbs: [
  {
    title: 'Гарантии и возврат',
    url: '/garantiya'
  }
  ],
  breadcrumbsTitle: 'Гарантии и возврат',
  breadcrumbsDescription: 'Гарантия и возврат товара'
})
</script>
<style scoped>
.garantiya_text{
  padding: 40px;
  background-color: #FFFFFF;
  border-radius: 5px;
  margin: 0 auto 50px auto;
}
.garantiya_text :deep(p:first-child){
  margin-top: 0;
}
.garantiya_contacts{
  background-color: #272727;
  padding: 40px 40px 40px 40px;
  border-radius: 5px;
  position: relative;
  margin: 0 auto 150px auto;
  max-width: 1320px;
  overflow: hidden;
  width: calc(100% - 29px);
  color: #FFFFFF;
  
  && span{
    display: flex;
    align-items: center;

    svg{
      margin: 0px 10px 0px 0px;
    }
  }

  && p{
    margin: 20px 0px 20px 0px;
  }

  && h2{
    font-size: 40px;
    color: #FFFFFF;
    font-weight: 700;
  }

  && div{
    background-color: #CE2E41;
    padding: 20px 20px 20px 20px;
    color: #FFFFFF;
    border-radius: 5px;
    font-size: 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 20px 0px 20px 0px;
    width: max-content;
    
    span{
      display: flex;
      align-items: center;
      margin: 0px 10px 0px 10px;
      
      svg{
        margin: 0px 10px 0px 0px;
      }
    }

    p{
      display: flex;
      align-items: center;
      margin: 0px 0px 0px 0px;
    }
  }

}

.garantiya_contacts_fon{
  position: absolute;
  right: 0%;
  bottom: 0;
  top: 25%;
}

@media (max-width: 979px){
  .garantiya_contacts{
    padding: 20px 20px 20px 20px;
    margin: 0 auto 50px auto;
  }
  .garantiya_contacts.garantiya_contacts h2{
    font-size: 25px;
  }
  .garantiya_contacts.garantiya_contacts div{
    font-size: 15px;
  }
  .garantiya_text{
    padding: 20px;
    margin: auto auto 50px auto;
  }
}

@media (max-width: 679px){
  .garantiya_contacts.garantiya_contacts div{
    width: 100%;
    align-items: flex-start;
    justify-content: flex-start;
    p{
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: flex-start;

      svg{
        margin: 0px 10px 0px 0px;
      }
    }
    span{
      width: 100%;
      padding: 0px 0px 0px 0px;
      margin: 10px 0px 0px 0px;
    }
  }
  .garantiya_contacts.garantiya_contacts h2{
    font-size: 20px;
  }
}
</style>

<script setup>
const props = defineProps({
  catalog: { type: Array, default: () => [] },
  viewed_products: { type: Array, default: () => [] },
  product_id: {type: Number}
})

const activeTab = ref('catalog')

const tabs = computed(() => {
  const list = []
  if (props.catalog?.length) {
    list.push({ key: 'catalog', label: 'Похожие товары' })
  }
  if (props.viewed_products?.length) {
    list.push({ key: 'viewed', label: 'Недавно просмотренные' })
  }
  return list
})

const activeList = computed(() => {
  if (activeTab.value === 'catalog') return props.catalog
  if (activeTab.value === 'viewed') return props.viewed_products
  return []
})
</script>

<template>





  <div class="relevant-block">
    <div class="tabs">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        :class="{ active: activeTab === tab.key }"
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
      </button>
    </div>

    

    <div class="products-grid">

<SfScrollable
  class="m-auto py-4 items-center w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] products_product"
  buttons-placement="floating"
  drag
>
      <template #previousButton="defaultProps">
      <SfButton
        v-bind="defaultProps"
        class="absolute z-10 left-4 bg-white bg-white hidden md:block item_preview"
       
        square
      >
      <!-- size="lg" -->
        <SfIconChevronLeft />
      </SfButton>
      </template>

      <template v-for="item in activeList" :type="activeTab" :key="item.id" >
          <LazyCatalogProductCartRelevant v-if="item?.id != product_id" :product_item="item"style="max-width: 300px;min-width: 300px;">
            {{item}}
          </LazyCatalogProductCartRelevant>
      </template>
      


      <template #nextButton="defaultProps">
      <SfButton
        v-bind="defaultProps"
        class="absolute z-10 bg-white right-4 md:block item_next"
        square
      >
        <SfIconChevronRight />
      </SfButton>
      </template>
        </SfScrollable>
      <!-- <ProductCartRecommendation
        v-for="item in activeList"
        :key="item.id"
        :product="item"
      /> -->
      <!-- <pre>{{ activeList }}</pre> -->
    </div>
  </div>
</template>

<style scoped>
.products_product > * {
  flex-shrink: 0;
}
.tabs {
  display: flex;
  gap: 40px;
  margin: auto auto 20px auto;
  width: calc(100% - 40px);
  max-width: 1320px;
  margin: auto auto 20px!IMPORTANT;
}
.tabs button {
  /* padding: 15px 20px; */
  /* border: 1px solid #ccc; */
  /* background: #f5f5f5; */
  cursor: pointer;
  border-radius: 5px;
  color: #27272750;
  font-size: 40px;
  font-weight: 700;
}
.tabs button.active {
  /* background: #333; */
  /* color: #fff; */
  color: #272727;
}
.products-grid {
  /* display: grid; */
  /* grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); */
  /* gap: 16px; */
  width: calc(100% - 40px);
  max-width: 1320px;
  margin: 0 auto 0px auto;
}

.relevant-block{
  width: 100%;
  margin: 0 auto 70px auto;
}



@media (max-width: 990px){
    .relevant-block{
    margin: 0px 0px 40px 0px;
  }
    .tabs button{
    font-size: 25px;
    min-width: max-content;
  }
}

@media (max-width: 768px){
  .tabs button{
    font-size: 25px;
  }
  .relevant-block{
    margin: 0px 0px 40px 0px;
  }
}
.tabs{
  gap: 20px;
}
@media (max-width: 679px){
  .tabs button{
    font-size: 25px;
    min-width: max-content;
  }
}
.tabs{
  gap: 20px;
  overflow-y: auto;
  margin: 0px 0px 0px 20px;
}
</style>
<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  sub_categories: {
    type: Array,
  },
  category_id: {
    type: Number,
  },
  slug: {
    type: String,
  },
  category: {
    type: String,
  }
})
</script>
<template>
  <div class="categoryCart">
    <h2><NuxtLink :to="`/catalog/${slug}/`">{{title}}</NuxtLink></h2>
    <div class="categoryCartList">
      <ul>
        <li v-for="subcategory in sub_categories"><NuxtLink :to="`/catalog/${slug}/${subcategory?.slug}/`"><svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_111_3805)">
<path d="M3 11.09L7.58 6.5L3 1.91L4.41 0.5L10.41 6.5L4.41 12.5L3 11.09Z" fill="#CE2E41"/>
</g>
<defs>
<clipPath id="clip0_111_3805">
<rect width="12" height="12" fill="white" transform="translate(0 0.5)"/>
</clipPath>
</defs>
</svg>
{{subcategory?.name}}</NuxtLink></li>
      </ul>
      <!-- <ul>
        <li>
          <NuxtLink to="">
            <svg width="8" height="13" viewBox="0 0 8 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 11.09L4.58 6.5L0 1.91L1.41 0.5L7.41 6.5L1.41 12.5L0 11.09Z" fill="#CE2E41"/>
            </svg>
            Название категории
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="">
            <svg width="8" height="13" viewBox="0 0 8 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 11.09L4.58 6.5L0 1.91L1.41 0.5L7.41 6.5L1.41 12.5L0 11.09Z" fill="#CE2E41"/>
            </svg>
            Название категории
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="">
            <svg width="8" height="13" viewBox="0 0 8 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 11.09L4.58 6.5L0 1.91L1.41 0.5L7.41 6.5L1.41 12.5L0 11.09Z" fill="#CE2E41"/>
            </svg>
            Название категории
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="">
            <svg width="8" height="13" viewBox="0 0 8 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 11.09L4.58 6.5L0 1.91L1.41 0.5L7.41 6.5L1.41 12.5L0 11.09Z" fill="#CE2E41"/>
            </svg>
            Название категории
          </NuxtLink>
        </li>
      </ul> -->
    </div>
    <img v-if="category?.image" :src="category?.image" :alt="subcategory?.name" :title="subcategory?.name">
    <img v-else src="~/assets/img/cart.png" :alt="subcategory?.name" :title="subcategory?.name">
  </div>
</template>

<script lang="ts" setup>

</script>

<style scoped>
.categoryCart{
  display: flex;
  width: calc(50% - 15px);
  height: auto;
  min-height: 100px;
  background-color: #FFFFFF;
  border-radius: 5px;
  margin: 0px 0px 30px 0px;
  position: relative;
  padding: 40px 40px 40px 40px;
  flex-direction: column;
  overflow: hidden;

  && h2{
    font-size: 25px;
    font-weight: 700;
    margin: 0px 0px 20px 0px;
    z-index: 15;
  }

  && img{
    position: absolute;
    right: 0;
  }
}
.categoryCartList{
  && a{
    font-weight: 500;
    font-size: 15px;
    display: flex;
    align-items: center;
    margin: 0px 0px 10px 0px;
  }
  && svg{
    margin: 0px 10px 0px 0px;
  }
}
.categoryCart.categoryCart img{
  right: -10%;
  bottom: -20%;
  max-height: 230px;
  width: 100%;
  height: 100%;
  object-fit: contain;
  max-width: 230px;
}
@media (max-width: 979px){
  .popularCategories.popularCategories h2{
    font-size: 25px!IMPORTANT;
  }
  .popularCategories.popularCategories h2{
    font-size: 20px;
  }
  .categoryCart{
    padding: 20px 20px 20px 20px;
  }
  .categoryCartList{
    z-index: 2;
  }
  .categoryCart.categoryCart img{
    bottom: -50%;
    right: -50%;
  }
}

@media (max-width: 679px){
  .categoryCart{
    width: 100%;
    max-width: 100%;
    margin: 12px 0px 0px 0px;
  }
}
</style>
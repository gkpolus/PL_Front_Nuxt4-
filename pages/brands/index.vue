<template>
  <div class="content">
    <nav class="content" style="padding: 0px 0px 0px 0px;width: 100%;">
    <ol class="breadcrumb">
      <li>
        <NuxtLink to="/">Главная</NuxtLink>        
      </li>
      <li>
        <span>Бренды</span>
      </li>
    </ol>
  </nav>
    <div class="page_title">
      <h1>Наши бренды и производители</h1>
      <p>Являемся официальными дилерами представленных брендов</p>
    </div>
    
 <div class="height_box"></div>
 
    <!-- Блок с уникальными латинскими буквами-->
    <div class="the_letters_layout">
      <div
        v-for="letter in uniqueLatinLetters"
        :key="letter"
        class="letter"
        :class="{ active: selectedLetter === letter }"
        @click="selectedLetter = selectedLetter === letter ? null : letter"
      >{{ letter }}</div>
    </div> 
    <!-- Блок с уникальными кириллическими буквами -->
    <div class="the_letters_layout">
      <div
        v-for="letter in uniqueCyrillicLetters"
        :key="letter"
        class="letter"
        :class="{ active: selectedLetter === letter }"
        @click="selectedLetter = selectedLetter === letter ? null : letter"
      >{{ letter }}</div>
    </div>

 <div class="height_box"></div>
 <!-- Кнопка сброса фильтра -->
 <button v-if="selectedLetter" class="reset-filter-btn" @click="selectedLetter = null">Показать все бренды</button>
 <!-- Отображение брендов по первой букве -->
 <div v-for="(brandsList, letter) in filteredGroupedBrands" :key="letter" class="letter_catalog_layer">
   <div class="letter_title">{{ letter }}</div>
   <div class="letters_layout">
     <NuxtLink v-for="brand in brandsList" :key="brand.id" :to="`/brands/${brand.slug}`">
       <div class="catalog_letter">
         <img v-if="brand.image" :src="brand.image" alt="" />
         <span>{{ brand.name }}</span>
       </div>
     </NuxtLink>
   </div>
 </div>
    
    <div class="" style="height: 50px;width: 100%;display: flex;"></div>
    <!-- <div class="the_letters_layout">
      <NuxtLink to=""><div class="letter">A</div></NuxtLink>
      <NuxtLink to=""><div class="letter">B</div></NuxtLink>
      <NuxtLink to=""><div class="letter">C</div></NuxtLink>
      <NuxtLink to=""><div class="letter">D</div></NuxtLink>
      <NuxtLink to=""><div class="letter">E</div></NuxtLink>
      <NuxtLink to=""><div class="letter">F</div></NuxtLink>
      <NuxtLink to=""><div class="letter">G</div></NuxtLink>
      <NuxtLink to=""><div class="letter">H</div></NuxtLink>
      <NuxtLink to=""><div class="letter">I</div></NuxtLink>
      <NuxtLink to=""><div class="letter">J</div></NuxtLink>
      <NuxtLink to=""><div class="letter">K</div></NuxtLink>
      <NuxtLink to=""><div class="letter">L</div></NuxtLink>
      <NuxtLink to=""><div class="letter">M</div></NuxtLink>
      <NuxtLink to=""><div class="letter">N</div></NuxtLink>
      <NuxtLink to=""><div class="letter">O</div></NuxtLink>
      <NuxtLink to=""><div class="letter">P</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Q</div></NuxtLink>
      <NuxtLink to=""><div class="letter">R</div></NuxtLink>
      <NuxtLink to=""><div class="letter">S</div></NuxtLink>
      <NuxtLink to=""><div class="letter">T</div></NuxtLink>
      <NuxtLink to=""><div class="letter">U</div></NuxtLink>
      <NuxtLink to=""><div class="letter">V</div></NuxtLink>
      <NuxtLink to=""><div class="letter">W</div></NuxtLink>
      <NuxtLink to=""><div class="letter">X</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Y</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Z</div></NuxtLink>
    </div>
    <div class="the_letters_layout">
      <NuxtLink to=""><div class="letter">А</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Б</div></NuxtLink>
      <NuxtLink to=""><div class="letter">В</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Г</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Д</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Е</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Ё</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Ж</div></NuxtLink>
      <NuxtLink to=""><div class="letter">З</div></NuxtLink>
      <NuxtLink to=""><div class="letter">И</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Й</div></NuxtLink>
      <NuxtLink to=""><div class="letter">К</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Л</div></NuxtLink>
      <NuxtLink to=""><div class="letter">М</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Н</div></NuxtLink>
      <NuxtLink to=""><div class="letter">О</div></NuxtLink>
      <NuxtLink to=""><div class="letter">П</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Р</div></NuxtLink>
      <NuxtLink to=""><div class="letter">С</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Т</div></NuxtLink>
      <NuxtLink to=""><div class="letter">У</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Ф</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Х</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Ц</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Щ</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Ы</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Э</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Ю</div></NuxtLink>
      <NuxtLink to=""><div class="letter">Я</div></NuxtLink>
    </div> -->
 <div class="height_box"></div>
    <div class="height_box"></div>
    
    <!-- <div class="letter_catalog_layer">
      <div class="letter_title">А</div>
      <div class="letters_layout">
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
      </div>
    </div>
    <div class="letter_catalog_layer">
      <div class="letter_title">Б</div>
      <div class="letters_layout">
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
      </div>
    </div>
    <div class="letter_catalog_layer">
      <div class="letter_title">В</div>
      <div class="letters_layout">
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
      </div>
    </div>
    <div class="letter_catalog_layer">
      <div class="letter_title">Г</div>
      <div class="letters_layout">
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
      </div>
    </div>
    <div class="letter_catalog_layer">
      <div class="letter_title">Д</div>
      <div class="letters_layout">
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
      </div>
    </div>
    <div class="letter_catalog_layer">
      <div class="letter_title">Е</div>
      <div class="letters_layout">
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
      </div>
    </div>
    <div class="letter_catalog_layer">
      <div class="letter_title">Ё</div>
      <div class="letters_layout">
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
        <NuxtLink to="">
          <div class="catalog_letter">
            <img src="~/assets/img/technonekol.png" alt="">
            <span>Технониколь</span>
          </div>
        </NuxtLink>
      </div>
    </div> -->
  </div>
  <IndexGiveLead></IndexGiveLead>
</template>


<script lang="ts" setup>

import { apiConfig } from '~/api/api';
import { applyListedSeo } from '~/utils/pageSeo';
import { readNuxtPayload } from '~/utils/catalogPage';
applyListedSeo('/brands')

definePageMeta({
  layout: 'page',
})

interface Brand {
  id: number;
  name: string;
  slug: string;
  image?: string;
}

const selectedLetter = ref<string | null>(null);

const { data: brandList } = await useAsyncData(
  'brands-index',
  async () => {
    const payload = await $fetch<any>(apiConfig.brands)
    const list = Array.isArray(payload) ? payload : (payload?.results || [])
    return list.map((brand: any) => ({
      id: brand.id,
      name: brand.name || '',
      slug: brand.slug || '',
      image: brand.image || '',
    }))
  },
  { getCachedData: readNuxtPayload },
)

const brands = computed<Brand[]>(() => brandList.value || [])


const uniqueLetters = computed<string[]>(() => {
  const letters = new Set<string>();
  brands.value.forEach(brand => {
    const firstLetter = brand.name.charAt(0).toUpperCase();
    letters.add(firstLetter);
  });
  return Array.from(letters).sort();
});
const uniqueLatinLetters = computed<string[]>(() => {
  return uniqueLetters.value.filter(letter => typeof letter === 'string' && /^[A-Z]$/.test(letter));
});
const uniqueCyrillicLetters = computed<string[]>(() => {
  return uniqueLetters.value.filter(letter => typeof letter === 'string' && /^[А-ЯЁ]$/.test(letter));
});
const groupedBrands = computed<Record<string, Brand[]>>(() => {
  return brands.value.reduce((acc: Record<string, Brand[]>, brand) => {
    const firstLetter = brand.name.charAt(0).toUpperCase();
    if (!acc[firstLetter]) {
      acc[firstLetter] = [];
    }
    acc[firstLetter].push(brand);
    return acc;
  }, {});
});
const sortedGroupedBrands = computed<Record<string, Brand[]>>(() => {
  const sortedKeys = Object.keys(groupedBrands.value).sort();
  const sortedBrands: Record<string, Brand[]> = {};
  sortedKeys.forEach(key => {
    sortedBrands[key] = groupedBrands.value[key];
  });
  return sortedBrands;
});

const filteredGroupedBrands = computed<Record<string, Brand[]>>(() => {
  if (!selectedLetter.value) return sortedGroupedBrands.value;
  return selectedLetter.value in sortedGroupedBrands.value
    ? { [selectedLetter.value]: sortedGroupedBrands.value[selectedLetter.value] }
    : {};
});
</script>

<style scoped>
.page_title{
  width: 100%;
  margin: 40px 0px 20px 0px;
}
.page_title h1{
  font-size: 40px;
  font-weight: 700;
  margin: 0px 0px 10px 0px;
}
.page_title p{
  font-size: 20px;
  margin: 0px 0px 10px 0px;
}
.the_letters_layout{
  display: flex;
  flex-wrap: wrap;
  width: 100%;
  margin: 0px 0px 20px 0px;
  gap: 10px;
}
.letter{
  font-size: 15px;
  background-color: #FFFFFF;
  border-radius: 5px;
  padding: 10px 15px 10px 15px;
  font-weight: 500;
  width: 35px;
  height: 35px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}
.letter_catalog_layer{
  margin: 0px 0px 40px 0px;
  width: 100%;
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}
.catalog_letter{
  width: 100%;
  border-radius: 5px;
  background-color: #FFFFFF;
  padding: 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.letter_catalog_layer{
  flex-direction: column;
  width: 100%;
}
.letters_layout{
  width: 100%;
  display: flex;
  gap: 2%;
  flex-wrap: wrap;
}
.letters_layout a{
  width: 23%;
  margin: 0px 0px 0px 0px;
  margin: 0% 0% 2% 0%;
}
.letter_title{
  font-size: 40px;
  font-weight: 700;
}
.height_box{
  width: 100%;
  height: 50px;
}
.catalog_letter img{
  height: 100%;
  max-height: 45px;
  width: 100%;
  object-fit: contain;
  margin: 0px 0px 20px 0px;
  width: max-content;margin: 0 auto;
}
.catalog_letter span{
  font-size: 18px;
  font-weight: 500;
}

@media (max-width: 799px){
  .catalog_letter span{
    font-size: 14px;
  }
  .catalog_letter img{
    margin: 0px 0px 10px 0px;
  }
  .letter_catalog_layer{
    margin: 0px 0px 20px 0px;
  }
  .letter_title{
    font-size: 25px;
  }
  .page_title h1{
    font-size: 25px;
  }
  .page_title p{
    font-size: 16px;
  }
  .height_box{
    height: 20px;
  }
}

@media (max-width: 679px){
  .letters_layout a{
    width: 48%;
  }
}

nav{
  margin: 25px auto auto auto;
}
.breadcrumb {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
}
.breadcrumb li {
  margin-right: 10px;
}
.breadcrumb li::after {
  content: '>';
  margin-left: 10px;
}
.breadcrumb li:last-child::after {
  content: '';
}
.breadcrumb li:last-child {
  content: '';
  color: #959595;
}

.reset-filter-btn {
  margin-bottom: 20px;
  padding: 8px 18px;
  background: #f5f5f5;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.2s;
}
.reset-filter-btn:hover {
  background: #e0e0e0;
}
</style>
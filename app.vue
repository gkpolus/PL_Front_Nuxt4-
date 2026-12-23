<template>
  <!-- <div></div> -->
    <NuxtLayout>      

      <NuxtPage></NuxtPage>

    </NuxtLayout>
</template>
<script setup>
import { useAuthStore } from '@/stores/auth';
import axios from 'axios';
const store = useAuthStore();
const {ticket_tender} = storeToRefs(useAuthStore)
import { apiConfig } from '~/api/api';
const {data: categoriess} = await useFetch(apiConfig.categories);
const {categories} = storeToRefs(store);
if (categoriess.value) {
  categories.value = categoriess.value
}


const route = useRoute();

// Проверка при каждом переходе
watch(() => route.path, (newPath) => {
  checkTypeOrder(newPath)
})


// Функция проверки и обновления localStorage
function checkTypeOrder(path) {
  const SavedTypeOrder = localStorage.getItem('type_order')

  if (SavedTypeOrder) {
    if (path !== '/order') {
      localStorage.setItem('type_order', 'fl')
    }
  }
}


const load_data = async() =>{
  try{
    const data_contacts = await axios.get(apiConfig.contacts);
    const data_why_go = await axios.get(apiConfig.why_go);
    const contact = data_contacts.data[0]
    if (contact) {
      store.contacts = {
        ...contact,
        address_office: String(contact.address_office || '').replace(/\s*укеукеуке/gi, '').replace(/\s+/g, ' ').trim(),
      }
    }
  } catch (error){}
}


onMounted(async () => {
  if (!store.contacts?.phone) {
    load_data();
  }

  
  if (store.isAuthenticated) {
    try {
        store.loadUser = true;
        // console.error('ПОЛУЧАЕМ ПОЛЬЗОВАТЕЛЯ');
        await store.fetchUser();
    } catch (error) {
        // console.error("Ошибка при получении пользователя:", error);
        store.isAuthenticated = false;
        store.user = null;
    } finally {
        store.loadUser = false;
        //  checkTypeOrder(route.path)
        
    }
  }
});

const allItemsButtonOpen = ref(false)

const allItemsButton = function(){
  allItemsButtonOpen.value = !allItemsButtonOpen.value
}
</script>
<style scoop>

@media (max-width: 979px){

}
</style>
<template>
  <LazyNavbar :categories="categories"></LazyNavbar>
  <main>
  <!-- <div> -->
    
    <slot />
    
  <!-- </div> -->
  </main>
  <LazyFooter :categories="categories"></LazyFooter>
</template>

<script lang="ts" setup>
import { useAuthStore } from '@/stores/auth';
const store = useAuthStore();
const {categories} = storeToRefs(store);
</script>

<style>

</style>
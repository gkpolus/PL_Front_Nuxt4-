<template>
  <!-- <div></div> -->
    <LazyNavbar></LazyNavbar>
    <main>
    <slot />
    <!-- <IndexInfoProducts></IndexInfoProducts> -->
    <!-- <IndexTrends></IndexTrends> -->
    <!-- <IndexGiveLead></IndexGiveLead> -->
    <!-- <IndexLoremIpsum></IndexLoremIpsum> -->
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
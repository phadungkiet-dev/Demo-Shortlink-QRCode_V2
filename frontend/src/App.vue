<template>
  <div class="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
    <TopBar />
    <main class="flex-1">
      <router-view />
    </main>
    <AppFooter />
  </div>
</template>


<script setup>
import TopBar from "./components/TopBar.vue";
import AppFooter from "./components/AppFooter.vue";
</script>
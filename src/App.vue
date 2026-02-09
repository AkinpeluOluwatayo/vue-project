<script setup>
import { RouterView, useRoute } from 'vue-router'
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'


const route = useRoute()
</script>

<template>
  <Navbar v-if="!route.meta.hideNav" />

  <main>
    <RouterView />
  </main>

  <Footer v-if="!route.meta.hideNav" />
</template>

<style>

html {
  scroll-behavior: smooth;
  background-color: #0c0a09;
}


main {
  min-height: 100vh;
}
</style>
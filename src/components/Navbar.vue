<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)

// Handle scroll effect to change navbar background
const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
  <nav
      :class="[
      'fixed top-0 w-full z-50 transition-all duration-500 px-6 py-4 flex justify-between items-center',
      isScrolled ? 'bg-stone-950/90 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent'
    ]"
  >
    <div class="flex items-center gap-2">
      <div class="w-8 h-8 bg-emerald-500 rounded-lg rotate-45 flex items-center justify-center">
        <span class="text-white -rotate-45 font-black text-xl">W</span>
      </div>
      <span class="text-2xl font-black tracking-tighter text-white uppercase italic">
        Wild<span class="text-emerald-500">Vista</span>
      </span>
    </div>

    <div class="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-stone-300">
      <router-link to="/" class="hover:text-emerald-400 transition-colors">Home</router-link>
      <a href="#" class="hover:text-emerald-400 transition-colors">Animals</a>
      <a href="#" class="hover:text-emerald-400 transition-colors">Conservation</a>
      <a href="#" class="hover:text-emerald-400 transition-colors">Membership</a>
    </div>

    <router-link
        to="/signup"
        class="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-full text-xs font-black uppercase transition-all inline-block text-center"
    >
      Get Tickets
    </router-link>
  </nav>
</template>
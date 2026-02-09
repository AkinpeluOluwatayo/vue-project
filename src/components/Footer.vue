<script setup>
const currentYear = new Date().getFullYear()

const links = {
  explore: ['Animals', 'Gallery', 'Live Cams', 'Virtual Tours'],
  visit: ['Tickets', 'Zoo Map', 'Events', 'Dining'],
  support: ['Donate', 'Volunteer', 'Adopt an Animal', 'Membership']
}
</script>

<template>
  <footer class="bg-stone-950 border-t border-white/5 pt-20 pb-10 px-6">
    <div class="container mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">

        <div class="lg:col-span-2">
          <div class="flex items-center gap-2 mb-6">
            <div class="w-6 h-6 bg-emerald-500 rounded rotate-45 flex items-center justify-center">
              <span class="text-white -rotate-45 font-black text-sm">W</span>
            </div>
            <span class="text-xl font-black text-white uppercase italic tracking-tighter">
              Wild<span class="text-emerald-500">Vista</span>
            </span>
          </div>
          <p class="text-stone-400 mb-8 max-w-sm">
            Join our mailing list to receive updates on new arrivals, conservation efforts, and exclusive events.
          </p>
          <div class="flex gap-2">
            <input
                type="email"
                placeholder="Email address"
                class="bg-stone-900 border border-stone-800 rounded-lg px-4 py-2 text-white w-full focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <button class="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-lg font-bold transition-all">
              Join
            </button>
          </div>
        </div>

        <div v-for="(group, title) in links" :key="title">
          <h4 class="text-white font-bold uppercase tracking-widest text-xs mb-6">{{ title }}</h4>
          <ul class="space-y-4">
            <li v-for="link in group" :key="link">
              <a href="#" class="text-stone-500 hover:text-emerald-400 transition-colors text-sm italic">{{ link }}</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p class="text-stone-600 text-xs">
          © {{ currentYear }} WildVista Sanctuary. All rights reserved.
          <span class="mx-2">|</span>
          Designed for the Wild.
        </p>
        <div class="flex gap-6 text-stone-500">
          <a href="#" class="hover:text-white transition-colors"><i class="fab fa-facebook"></i> FB</a>
          <a href="#" class="hover:text-white transition-colors"><i class="fab fa-instagram"></i> IG</a>
          <a href="#" class="hover:text-white transition-colors"><i class="fab fa-twitter"></i> TW</a>
        </div>
      </div>
    </div>
  </footer>
</template>
<script setup>
const categories = [
  {
    name: 'Mammals',
    img: 'https://images.unsplash.com/photo-1557008075-7f2c5efa4cfd?auto=format&fit=crop&q=80&w=800',
    desc: 'Meet our majestic lions and elephants.'
  },
  {
    name: 'Reptiles',
    img: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=800',
    desc: 'Explore the world of ancient scales.'
  },
  {
    name: 'Aviary',
    img: 'https://images.unsplash.com/photo-1522739467316-25911da21603?auto=format&fit=crop&q=80&w=800',
    desc: 'Vibrant birds from every continent.'
  }
]
</script>

<template>
  <div class="min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-emerald-500 selection:text-white">

    <header class="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <video
          autoplay
          muted
          loop
          playsinline
          class="absolute inset-0 w-full h-full object-cover scale-105"
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-majestic-lion-in-the-grass-4025-large.mp4" type="video/mp4">
      </video>

      <div class="absolute inset-0 bg-linear-to-b from-black/70 via-stone-950/20 to-stone-950"></div>
      <div class="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      <div class="relative z-10 text-center px-6 mt-20">
        <div class="overflow-hidden">
          <span class="uppercase tracking-[0.5em] text-emerald-400 font-bold mb-6 block animate-fade-in-up">
            WildVista Sanctuary
          </span>
        </div>

        <div class="overflow-hidden">
          <h1 class="text-6xl md:text-[9rem] font-black mb-8 tracking-tighter uppercase leading-[0.85] animate-text-reveal">
            THE <span class="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-emerald-600">WILD</span><br/>
            IS CALLING
          </h1>
        </div>

        <p class="text-lg md:text-xl text-stone-300 max-w-xl mx-auto mb-12 leading-relaxed opacity-0 animate-fade-in delay-700">
          Step into a world where boundaries vanish and the heartbeat of the jungle takes over.
        </p>

        <div class="flex flex-col sm:flex-row justify-center gap-6 opacity-0 animate-fade-in delay-1000">
          <button class="group relative bg-emerald-600 px-12 py-5 rounded-full overflow-hidden transition-all">
            <span class="relative z-10 font-black uppercase tracking-widest text-white transition-colors group-hover:text-stone-950">Secure Entry</span>
            <div class="absolute left-0 top-0 h-full w-0 bg-white transition-all duration-300 group-hover:w-full"></div>
          </button>

          <button class="border border-white/20 backdrop-blur-md px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-white/10 transition-all">
            Plan Visit
          </button>
        </div>
      </div>

      <div class="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-50">
        <div class="w-[1px] h-20 bg-linear-to-b from-emerald-500 to-transparent animate-scroll-line"></div>
      </div>
    </header>

    <section class="py-32 px-6">
      <div class="container mx-auto">
        <div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <h2 class="text-5xl font-black uppercase tracking-tighter italic">Our Residents</h2>
            <p class="text-stone-500 mt-2 text-lg">Curated encounters with the world's rarest species.</p>
          </div>
          <button class="text-emerald-500 font-bold tracking-widest uppercase text-sm border-b-2 border-emerald-500/30 hover:border-emerald-500 transition-all pb-1">
            Explore All Species
          </button>
        </div>

        <div class="flex overflow-x-auto snap-x snap-mandatory gap-8 no-scrollbar pb-10">
          <div
              v-for="cat in categories"
              :key="cat.name"
              class="min-w-[85vw] md:min-w-[450px] snap-center group relative h-[600px] overflow-hidden rounded-[2rem] cursor-pointer"
          >
            <img :src="cat.img" class="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
            <div class="absolute inset-0 bg-linear-to-t from-stone-950 via-stone-950/20 to-transparent opacity-90"></div>

            <div class="absolute bottom-0 p-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <span class="text-emerald-400 font-bold uppercase tracking-widest text-xs mb-2 block">Category</span>
              <h3 class="text-4xl font-black uppercase mb-3">{{ cat.name }}</h3>
              <p class="text-stone-400 max-w-xs opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {{ cat.desc }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
/* High-End Animations */
@keyframes text-reveal {
  0% { transform: translateY(100%); }
  100% { transform: translateY(0); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeIn {
  to { opacity: 1; }
}

@keyframes scroll-line {
  0% { transform: scaleY(0); transform-origin: top; }
  50% { transform: scaleY(1); transform-origin: top; }
  51% { transform: scaleY(1); transform-origin: bottom; }
  100% { transform: scaleY(0); transform-origin: bottom; }
}

.animate-text-reveal {
  animation: text-reveal 1.5s cubic-bezier(0.77, 0, 0.175, 1) forwards;
}

.animate-fade-in-up {
  animation: fadeInUp 1.2s ease-out forwards;
}

.animate-fade-in {
  animation: fadeIn 1.2s ease-out forwards;
}

.animate-scroll-line {
  animation: scroll-line 2s infinite;
}

.delay-700 { animation-delay: 0.7s; }
.delay-1000 { animation-delay: 1s; }

/* Masking the text reveal container */
h1 {
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0% 100%);
}
</style>
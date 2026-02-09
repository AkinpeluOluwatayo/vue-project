<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const password = ref('')

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/

const isEmailValid = computed(() => emailRegex.test(email.value))
const isPassValid = computed(() => passRegex.test(password.value))
const canSubmit = computed(() => isEmailValid.value && isPassValid.value)

const handleLogin = () => {
  if (canSubmit.value) {
    console.log('Login:', email.value)
  }
}

const goBack = () => router.back()
</script>

<template>
  <div class="min-h-screen grid lg:grid-cols-2 bg-stone-950 relative overflow-hidden">
    <button
        @click="goBack"
        class="absolute top-8 left-8 z-50 flex items-center gap-2 text-white/50 hover:text-white transition-all group"
    >
      <div class="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-emerald-500 transition-colors">
        <span class="text-xl">←</span>
      </div>
      <span class="text-xs font-black uppercase tracking-widest">Go Back</span>
    </button>

    <div class="hidden lg:block relative overflow-hidden">
      <img
          src="https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?auto=format&fit=crop&q=80&w=1200"
          class="absolute inset-0 w-full h-full object-cover"
          alt="Gorilla"
      />
      <div class="absolute inset-0 bg-emerald-900/20 mix-blend-multiply"></div>
      <div class="absolute bottom-12 left-12 z-10 text-white p-4">
        <h2 class="text-4xl font-black uppercase italic tracking-tighter">Protect the <span class="text-emerald-400">Wild.</span></h2>
        <p class="text-stone-300 mt-2 font-medium">Access your WildVista member portal.</p>
      </div>
    </div>

    <div class="flex items-center justify-center p-8 md:p-16">
      <div class="w-full max-w-md">
        <router-link to="/" class="inline-block mb-12">
          <span class="text-2xl font-black text-white uppercase italic tracking-tighter">
            Wild<span class="text-emerald-500">Vista</span>
          </span>
        </router-link>

        <h1 class="text-4xl font-bold text-white mb-2 tracking-tight">Welcome Back</h1>
        <p class="text-stone-400 mb-10 italic">Enter your credentials to manage your visits.</p>

        <form @submit.prevent="handleLogin" class="space-y-6">
          <div>
            <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500 mb-3">Email Address</label>
            <input
                v-model="email"
                type="email"
                placeholder="explorer@wildvista.com"
                :class="[
                  'w-full bg-stone-900 border px-5 py-4 text-white focus:outline-none transition-all rounded-2xl text-sm',
                  email === '' ? 'border-stone-800' : (isEmailValid ? 'border-emerald-500/50' : 'border-red-500/50')
                ]"
            />
          </div>

          <div>
            <label class="block text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500 mb-3">Password</label>
            <input
                v-model="password"
                type="password"
                placeholder="••••••••"
                :class="[
                  'w-full bg-stone-900 border px-5 py-4 text-white focus:outline-none transition-all rounded-2xl text-sm',
                  password === '' ? 'border-stone-800' : (isPassValid ? 'border-emerald-500/50' : 'border-red-500/50')
                ]"
            />
          </div>

          <button
              type="submit"
              :disabled="!canSubmit"
              :class="[
              'w-full font-black uppercase tracking-widest py-5 rounded-2xl transition-all transform mt-4',
              canSubmit ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-900/20 hover:scale-[1.01]' : 'bg-stone-800 text-stone-600 cursor-not-allowed'
            ]"
          >
            Sign In
          </button>
        </form>

        <p class="mt-10 text-stone-500 text-center text-xs tracking-wide">
          New to the sanctuary?
          <router-link to="/signup" class="text-emerald-400 font-black hover:text-emerald-300 transition-colors ml-1 uppercase underline underline-offset-4">
            Create an account
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>
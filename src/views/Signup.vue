<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Form Data
const form = ref({
  name: '',
  username: '',
  email: '',
  password: ''
})

// Regex Patterns
const patterns = {
  name: /^[a-zA-Z]{2,}(?: [a-zA-Z]{2,})+$/, // At least two names
  username: /^[a-z0-9_-]{3,16}$/,           // Alphanumeric 3-16 chars
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,      // Basic email regex
  password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/ // 8 chars, 1 letter, 1 number
}

// Validation Logic
const isNameValid = computed(() => patterns.name.test(form.value.name))
const isUserValid = computed(() => patterns.username.test(form.value.username))
const isEmailValid = computed(() => patterns.email.test(form.value.email))
const isPassValid = computed(() => patterns.password.test(form.value.password))

const isFormValid = computed(() =>
    isNameValid.value && isUserValid.value && isEmailValid.value && isPassValid.value
)

const handleSignup = () => {
  if (isFormValid.value) {
    console.log('Sending to Spring Boot:', form.value)
    alert('Welcome to the Pride! Form is valid.')
  } else {
    alert('Please check the requirements for each field.')
  }
}

const goBack = () => router.back()
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-stone-950 px-6 py-12 relative overflow-hidden">
    <div class="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
    <div class="absolute -top-24 -left-24 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl"></div>

    <button
        @click="goBack"
        class="absolute top-8 left-8 z-50 flex items-center gap-2 text-white/50 hover:text-white transition-all group"
    >
      <div class="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-emerald-500 transition-colors">
        <span class="text-xl">←</span>
      </div>
      <span class="text-xs font-black uppercase tracking-widest">Back to Wild</span>
    </button>

    <div class="w-full max-w-lg bg-stone-900/50 backdrop-blur-xl border border-white/5 p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative z-10">
      <div class="text-center mb-10">
        <h1 class="text-4xl font-black text-white uppercase italic tracking-tighter mb-2">
          Join the <span class="text-emerald-500">Pride</span>
        </h1>
        <p class="text-stone-400 italic">Start your journey into the wild today.</p>
      </div>

      <form @submit.prevent="handleSignup" class="space-y-5">
        <div class="grid md:grid-cols-2 gap-5">
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-stone-500 mb-2">Full Name</label>
            <input
                v-model="form.name"
                type="text"
                placeholder="John Doe"
                :class="[
                'w-full bg-stone-950 border rounded-xl px-4 py-3 text-sm text-white outline-none transition-all',
                form.name === '' ? 'border-stone-800' : (isNameValid ? 'border-emerald-500/50' : 'border-red-500/50')
              ]"
            />
          </div>
          <div>
            <label class="block text-[10px] font-black uppercase tracking-widest text-stone-500 mb-2">Username</label>
            <input
                v-model="form.username"
                type="text"
                placeholder="explorer_01"
                :class="[
                'w-full bg-stone-950 border rounded-xl px-4 py-3 text-sm text-white outline-none transition-all',
                form.username === '' ? 'border-stone-800' : (isUserValid ? 'border-emerald-500/50' : 'border-red-500/50')
              ]"
            />
          </div>
        </div>

        <div>
          <label class="block text-[10px] font-black uppercase tracking-widest text-stone-500 mb-2">Email Address</label>
          <input
              v-model="form.email"
              type="email"
              placeholder="nature@wildvista.com"
              :class="[
                'w-full bg-stone-950 border rounded-xl px-4 py-3 text-sm text-white outline-none transition-all',
                form.email === '' ? 'border-stone-800' : (isEmailValid ? 'border-emerald-500/50' : 'border-red-500/50')
            ]"
          />
        </div>

        <div>
          <label class="block text-[10px] font-black uppercase tracking-widest text-stone-500 mb-2">Password</label>
          <input
              v-model="form.password"
              type="password"
              placeholder="••••••••"
              :class="[
                'w-full bg-stone-950 border rounded-xl px-4 py-3 text-sm text-white outline-none transition-all',
                form.password === '' ? 'border-stone-800' : (isPassValid ? 'border-emerald-500/50' : 'border-red-500/50')
            ]"
          />
          <p v-if="form.password && !isPassValid" class="text-[10px] text-red-400 mt-2 italic">
            Must be 8+ characters with at least one letter and number.
          </p>
        </div>

        <button
            :disabled="!isFormValid"
            :class="[
            'w-full font-black uppercase py-4 rounded-xl mt-4 transition-all shadow-lg',
            isFormValid
              ? 'bg-linear-to-r from-emerald-600 to-emerald-400 text-white shadow-emerald-900/20 hover:scale-[1.02]'
              : 'bg-stone-800 text-stone-500 cursor-not-allowed'
          ]"
        >
          Create Account
        </button>
      </form>

      <div class="mt-8 pt-8 border-t border-white/5 text-center">
        <p class="text-stone-500 text-sm">
          Already a member?
          <router-link to="/login" class="text-white hover:text-emerald-400 transition-colors underline decoration-emerald-500 underline-offset-4 font-bold">
            Log in here
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>
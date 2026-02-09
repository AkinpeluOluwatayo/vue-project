import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/Login.vue'
import SignupView from '../views/Signup.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,

      meta: { hideNav: true }
    },
    {
      path: '/signup',
      name: 'signup',
      component: SignupView,

      meta: { hideNav: true }
    }
  ],
})

export default router
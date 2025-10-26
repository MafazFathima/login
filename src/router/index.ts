// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '../views/LoginPage.vue'
import OtpLoginPage from '../views/OtpLoginPage.vue'

const routes = [
  { path: '/', name: 'Login', component: LoginPage },
  { path: '/otp-login', name: 'OtpLogin', component: OtpLoginPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router

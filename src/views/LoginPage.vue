<script setup>
import { ref } from 'vue'
import 'primeicons/primeicons.css'
import { useRouter } from 'vue-router'

import PasswordInput from '../components/PasswordInput.vue'
import LoginButton from '../components/LoginButton.vue'
import EmailInput from '../components/EmailInput.vue'

const email = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()

const handleLogin = async () => {
  error.value = ''
  if (!email.value || !password.value) {
    error.value = 'Please enter email and password'
    return
  }

  try {
    const response = await fetch('https://example.com/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value, password: password.value }),
    })
    const data = await response.json()
    console.log('Login success:', data)
  } catch (err) {
    console.error(err)
    error.value = 'Login failed. Please try again.'
  }
}
  const goToOtpLogin = () => {
  router.push('/otp-login')   // ✅ Navigate to OtpLoginPage.vue
}

</script>

<template>
    <div class="flex flex-col items-center justify-center min-h-screen bg-white sm:px-6 md:px-10">
      <div class="mb-10 text-left leading-[32px]">
      <h2 class="font-kanit font-medium mb-[0.1875rem] text-[32px] w-[22.75rem] h-[2.0rem] leading-[32px] tracking-[0px] text-[#000000]">Welcome to</h2>
      <h1 class="text-[42px] sm:text-[46px] font-kanit w-[22.75rem] h-[2.0rem] font-semibold text-[#01135D]"
      >Hyosung<span class="text-[42px] sm:text-[46px] font-kanit font-semibold text-amber-500"> Pay</span></h1>
      <h2 class="text-[32px] sm:text-[34px] mt-[0.5rem] font-kanit font-medium w-[22.75rem] h-[2.0rem] text-black tracking-normal">customer experience.</h2>
      </div>
      <div class="w-full max-w-[369px] sm:max-w-[420px] flex flex-col items-center bg-white">
      <EmailInput v-model="email" />
      <PasswordInput v-model="password" />
      <div class=" h-[20px] w-[328px] mt-[0.375rem] "> <a href="#" class="text-[0.75rem]  text-[#01135D]  hover:underline">Forgot password?</a> </div> 
      <p v-if="error" class="text-red-500 text-sm mt-3 mb-3 text-center">{{ error }}</p>
      <LoginButton text="Login" @click="handleLogin" />
      <a href="#" @click.prevent="goToOtpLogin" class="text-[#01135D] text-center mt-[0.9375rem] font-medium text-[1.125rem] hover:underline"
>Alternate login</a>
</div>
    <div class="text-center mt-[4.5rem] px-2">
      <div class="font-kanit font-light italic text-[14px] sm:text-[13px] text-[#000000] leading-relaxed px-2">
        For technical help with your account access,<br />please call<span class="font-kanit font-medium italic text-[14px] leading-[20px] tracking-normal text-[#000000]">469-482-9602</span>
        or<br />
        email
        <a
          href="mailto:Hyosungpaysupport@nhousa.com"
          class="font-kanit font-medium italic text-[14px] leading-[20px] tracking-normal text-[#000000] hover:underline">Hyosungpaysupport@nhousa.com
        </a>.
      </div>
    </div>
  </div>
</template>

<style scoped>
input::placeholder {
  color: #a0aec0;
}
</style>

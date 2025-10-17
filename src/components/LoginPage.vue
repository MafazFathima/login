<script setup>
import { ref } from 'vue'
import 'primeicons/primeicons.css'

const email = ref('')
const password = ref('')
const isPasswordVisible = ref(false)
const error = ref('')

// Toggle password visibility
const togglePassword = () => {
  isPasswordVisible.value = !isPasswordVisible.value
}

// Handle login
const handleLogin = async () => {
  error.value = ''
  if (!email.value || !password.value) {
    error.value = 'Please enter email and password'
    return
  }

  try {
    // Example dynamic login logic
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
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-white  sm:px-6 md:px-10">
    <!-- Title -->
    <div class="text-center mb-10">
      <h2
        class="mt-3 font-kanit font-medium text-[32px]  leading-[32px] tracking-[0px] text-[#000000]"
      >
        Welcome to
      </h2>

      <h1
        class="text-[42px] sm:text-[42px] font-kanit font-semibold text-[#002D74]"
      >
        Hyosung<span class="text-[42px] sm:text-[42px] font-kanit font-semibold text-amber-500"> Pay</span>
      </h1>

      <h2
        class="text-[32px] font-kanit font-medium text-black tracking-normal"
      >
        customer experience.
      </h2>
    </div>

    <!-- Form -->
    <div class="w-full max-w-[340px] sm:max-w-sm">
      <div class="mb-5">
        <label class="block text-[#000000] text-sm mb-1 font-light">Email address</label>
        <input
          v-model="email"
          type="email"
          placeholder="Enter your email address"
          class="w-full h-[46px] border-b-[1.5px] border-[#E7EBFF] bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-0 focus:border-[#E7EBFF]"
        />
      </div>

      <div class="mb-4">
        <label class="block text-[#000000] text-sm mb-1 font-light">Password</label>
        <div class="relative">
          <input
            v-model="password"
            :type="isPasswordVisible ? 'text' : 'password'"
            placeholder="Enter password"
            class="w-full h-[46px] border-b-[1.5px] border-[#E7EBFF] bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-0 focus:border-[#E7EBFF]"
          />
          <button
            type="button"
            @click="togglePassword"
            class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500"
          >
            <svg
              v-if="isPasswordVisible"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-5 h-5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3.98 8.223A10.477 10.477 0 0112 5.25c3.042 0 5.815 1.282 7.98 3.473m-15.96 0a10.454 10.454 0 00-.712.935 10.451 10.451 0 0016.384 0 10.454 10.454 0 00-.712-.935m-15.96 0L3 12m18-3.777L21 12m-9 3.75a3.75 3.75 0 110-7.5 3.75 3.75 0 010 7.5z"
              />
            </svg>
            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="w-5 h-5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3.98 8.223A10.477 10.477 0 0112 5.25c3.042 0 5.815 1.282 7.98 3.473m-15.96 0A10.454 10.454 0 003 12m18-3.777A10.454 10.454 0 0121 12m-9 3.75a3.75 3.75 0 110-7.5 3.75 3.75 0 010 7.5z"
              />
            </svg>
          </button>
        </div>
      </div>

      <div class="text-right mb-4">
        <a href="#" class="text-xs text-[#002D74] hover:underline">Forgot password?</a>
      </div>

      <!-- Error message -->
      <p v-if="error" class="text-red-500 text-sm mb-3 text-center">{{ error }}</p>

      <!-- Login button -->
      <button
        @click="handleLogin"
        class="w-full  h-[60px] bg-[#002D74]  text-white py-2 rounded-md hover:bg-[#001a4f] transition-colors"
      >
        Login
      </button>

      <!-- Alternate login -->
      <div class="text-center mt-4">
        <a href="#" class="text-[#002D74] font-medium text-sm hover:underline">Alternate login</a>
      </div>

      <!-- Footer -->
      <div
        class="text-center mt-10 text-[11px] sm:text-xs text-gray-600 leading-relaxed px-2"
      >
        For technical help with your account access,<br />
        please call <span class="font-semibold">469-482-9602</span> or<br />
        email
        <a
          href="mailto:Hyosungpaysupport@nhousa.com"
          class="text-[#002D74] hover:underline"
          >Hyosungpaysupport@nhousa.com</a
        >.
      </div>
    </div>
  </div>
</template>

<style scoped>
input::placeholder {
  color: #a0aec0;
}
</style>
<!-- ******************************************************************************************************* -->
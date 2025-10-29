<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import "primeicons/primeicons.css";

import PasswordInput from "../components/PasswordInput.vue";
import LoginButton from "../components/LoginButton.vue";
import EmailInput from "../components/EmailInput.vue";

const email = ref("");
const password = ref("");
const error = ref("");
const router = useRouter();

const handleLogin = async () => {
  error.value = "";

  if (!email.value || !password.value) {
    error.value = "Please enter email and password";
    return;
  }

  try {
    const response = await fetch("https://example.com/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.value, password: password.value }),
    });

    const data = await response.json();
    console.log("Login success:", data);
  } catch (err) {
    console.error(err);
    error.value = "Login failed. Please try again.";
  }
};

// --- Navigate to OTP Login Page ---
const goToOtpLogin = () => {
  router.push("/otp-login");
};
</script>

<template>
  <div class="w-full flex flex-col justify-center  min-h-screen bg-white md:px-10">
   
    <div class=" pl-4 ">
      <h2 class="font-kanit font-medium text-[32px] md:text-[64px] text-black  leading-[1]">
        Welcome to
      </h2>
      <h1 class="text-[42px] md:text-[63px] font-kanit font-semibold text-[#01135D] leading-[1]">
        Hyosung
        <span class="text-amber-500">Pay</span>
      </h1>
      <h2 class="text-[32px] md:text-[48px] font-kanit font-medium text-black leading-[1]">
        customer experience.
      </h2>
    </div>

       <div class="w-full flex flex-col items-center justify-center mt-10 space-y-4">
      <EmailInput v-model="email" />
      <PasswordInput v-model="password" />

      <div class="w-[328px] md:w-[656px] md:mt-[20px] ">
        <a href="#" class="text-[12px]  md:text-[18px] text-[#01135D] hover:underline">Forgot password?</a>
      </div>

      <p v-if="error" class="text-red-500 text-sm mt-2 text-center">
        {{ error }}
      </p>
    </div>
<div class="flex flex-col items-center justify-center">
      <LoginButton text="Login" @click="handleLogin" />

      <button
        @click="goToOtpLogin"
        class="text-[#01135D] text-center mt-4 font-medium text-[18px]  md:text-[27px] hover:underline"
      >
        Alternate login
      </button>
    </div>

        <div class="text-center mt-14 px-2">
      <p class="font-kanit font-light italic text-[14px] md:text-[21px] text-black leading-relaxed">
        For technical help with your account access,<br />
        please call
        <span class="font-medium">469-482-9602</span>
        or<br />
        email
        <a
          href="mailto:Hyosungpaysupport@nhousa.com"
          class="font-medium hover:underline"
        >
          Hyosungpaysupport@nhousa.com
        </a>
        .
      </p>
    </div>
  </div>
</template>

<style scoped>
input::placeholder {
  color: #a0aec0;
}
</style>

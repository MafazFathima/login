<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import 'primeicons/primeicons.css'
import InputOtp from 'primevue/inputotp';
import LoginButton from '../components/LoginButton.vue'

const router = useRouter()
const phone = ref('')
const otp = ref('')
const showResend = ref(false)
const resendTimer = ref(59)

const startTimer = () => {
  resendTimer.value = 59
  showResend.value = false
  const interval = setInterval(() => {
    resendTimer.value--
    if (resendTimer.value <= 0) {
      clearInterval(interval)
      showResend.value = true
    }
  }, 1000)
}

const handleSendOtp = () => {
  if (!phone.value) return
  startTimer()
  console.log('OTP sent to:', phone.value)
}

const handleOtpLogin = () => {
  console.log('Phone:', phone.value)
  console.log('OTP:', otp.value)
}

const goToAlternateLogin = () => {
  router.push('/login') 
}
</script>

<template>
  <div class="flex flex-col items-center justify-center h-full min-h-screen bg-white sm:px-6">
    <div class="w-full max-w-[369px] sm:max-w-[420px] flex flex-col items-center bg-white ">
            <div class="mb-10 text-left  w-full">
      <h2 class="font-kanit font-medium px-4 text-[32px] h-[2rem] sm:text-[34px] w-[22.75rem] text-[#000000]">Welcome to</h2>
      <h1 class="text-[42px] sm:text-[46px] px-4 h-[2rem] sm:text-[46px]  w-[22.75rem] font-kanit font-semibold text-[#01135D]">Hyosung
        <span class="text-[42px] h-[2rem] w-[22.75rem] sm:text-[46px] font-kanit font-semibold text-[#FBBF24]">Pay</span></h1>
      <h2 class="text-[32px] sm:text-[34px] px-4 mt-[0.5rem] font-kanit font-medium h-[2rem]  w-[22.75rem] text-black">customer experience.</h2>
    </div>
    <div class="w-full max-w-[369px] sm:max-w-[420px] flex flex-col items-center bg-white">
           <div class="w-full px-4 mb-6">
        <label class="block text-[#000000] text-[16px] font-light">Phone number</label>
        <div class="flex items-center ">
        <div class="flex items-center flex-1 h-[2.875rem] border-b-[1.5px] border-[#E7EBFF]">
          <span class="text-black text-[14px] pr-2">+1</span>
          <input
            v-model="phone"
            type="tel"
            placeholder="Enter phone number"
            class="flex-1 h-[46px] bg-transparent text-[14px] text-sm focus:outline-none"
          /> </div>
          <button
            @click="handleSendOtp"
            class="bg-[#01135D] text-white w-[4.1875rem] h-[2.875rem] flex items-center ml-[1.375rem] justify-center rounded-[6px] hover:bg-[#001a4f]"
          >
            <i class="pi pi-arrow-right"></i>
          </button>
        </div>
      </div>
      <div class="w-full px-4 mb-6">
        <label class="block text-[#000000] text-[16px] mb-1 font-light">6-digit OTP</label>
        <InputOtp
          v-model="otp"
          integerOnly
          :length="6"
          class="flex justify-between"
          inputClass="border border-[#E7EBFF] rounded-[6px] text-center w-10 h-10 sm:w-11 sm:h-11"
        />
        <p class="text-gray-500 text-[12px] mt-2">
          <span v-if="showResend">
            <button class="text-[#01135D] hover:underline" @click="handleSendOtp">
              Resend OTP
            </button>
          </span>
          <span v-else>
            <b>Resend OTP </b>in 00:{{ resendTimer.toString().padStart(2, '0') }}
          </span>
        </p>
      </div>
      <LoginButton text="Login" @click="handleOtpLogin" class="w-full px-4" />
   <button
    class="text-[#01135D] text-[15px] mt-4 hover:underline px-4"
    @click="goToAlternateLogin"> Alternate login</button></div>
    <div class="text-center mt-[4.5rem] px-2">
      <div class="font-kanit font-light italic text-[14px] sm:text-[13px] text-[#000000] leading-relaxed px-2">
        For technical help with your account access,<br />
        please call
        <span class="font-kanit font-medium italic text-[14px]">469-482-9602</span>
        or<br />
        send email at
        <a
          href="mailto:Hyosungpaysupport@nhousa.com"
          class="font-kanit font-medium italic text-[14px] hover:underline"
        >
          Hyosungpaysupport@nhousa.com
        </a>.
      </div>
    </div>
  </div>
  </div>
</template>
<style scoped>
:deep(.p-inputotp-input)
{
    width: 48px;;
    height:48px ;
}
:deep(.p-inputtext)
{
    border-radius: 6px
}

</style>
<!-- ********************************************************************************************************* -->
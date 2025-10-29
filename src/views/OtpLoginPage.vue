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
  <div class="w-full flex flex-col justify-center min-h-screen bg-white pt-3  md:px-10 ">
    <div class=" pl-4  ">
      <h2 class="font-kanit font-medium text-[32px] md:text-[64px] text-black leading-[32px] md:leading-[42px] ">
        Welcome to
      </h2>
      <h1 class="text-[42px] md:text-[84px] font-kanit font-semibold text-[#01135D] leading-[32px] md:leading-[76px]">
        Hyosung
        <span class="text-amber-500">Pay</span>
      </h1>
      <h2 class="text-[32px] md:text-[64px] font-kanit font-medium text-black leading-[32px] md:leading-[48px]">
        customer experience.
      </h2>
    </div> 
    
    <div class="w-full mt-[95px] md:mt-[70px]  flex flex-col items-center justify-center  "> 
        <label class="block text-[#000000]  text-[16px] md:text-[32px] w-[330px] md:w-[660px] font-light">Phone number</label>
        <div class="flex w-[330px] md:w-[660px] mb-[11px] md:mb-[16.5px] gap-[12px] md:gap-[24px] ">
        <div class="flex items-center h-[2.875rem] md:h-[5.75rem] w-[250px] md:w-[500px] border-b-[1.5px] border-[#E7EBFF]">
          <span class="text-black text-[14px] md:text-[28px] pr-2">+1</span>
          <input
            v-model="phone"
            type="tel"
            placeholder="Enter phone number"
            class="flex-1 h-[46px] md:h-[92px] bg-transparent text-[14px] md:text-[28px] focus:outline-none"
          /> </div>
          <button
            @click="handleSendOtp"
            class="bg-[#01135D] text-white w-[4.1875rem] md:w-[8.375rem] h-[2.875rem] md:h-[5.75rem] flex items-center  justify-center rounded-[6px] hover:bg-[#001a4f]"
          >
            <i class="pi pi-arrow-right w-[20px] h-[20px] "></i>
          </button>
        </div>
      
      <div class="w-full px-4  flex flex-col justify-center items-center ">
        <label class="block text-[#000000] text-[16px] md:text-[32px] w-[326px] md:w-[652px] mb-[9px] md:mb-[13.5px] font-light">6-digit OTP</label>
        <InputOtp
          v-model="otp"
          integerOnly
          :length="6"
          class="flex justify-between w-[328px] md:w-[656px]"
          inputClass="border border-[#E7EBFF] rounded-[6px] text-center w-[48px] md:w-[96px] h-[48px] md:h-[96px] "
        />
        <p class="text-gray-500 text-[12px] md:text-[24px] w-[328px] md:w-[656px] mt-[7px] md:mt-[10.5px]">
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
            <LoginButton text="Login" @click="handleOtpLogin" class="w-full mt-[21px] md:mt-[31.5px] mb-[15px] md:mb-[22.5px] px-4" /></div>
   <button
    class="text-[#01135D] text-[15px] md:text-[30px] hover:underline px-4"
    @click="goToAlternateLogin"> Alternate login</button>
    <div class="text-center mt-[4.5rem]   px-2">
      <div class="font-kanit font-light italic text-[14px] md:text-[28px] text-[#000000] leading-[20px] md:leading-[32px] px-2">
        For technical help with your account access,<br />
        please call
        <span class="font-kanit font-medium italic text-[14px] md:text-[28px]">469-482-9602</span>
        or<br />
        send email at
        <a
          href="mailto:Hyosungpaysupport@nhousa.com"
          class="font-kanit font-medium italic text-[14px] md:text-[28px] hover:underline"
        >
          Hyosungpaysupport@nhousa.com
        </a>.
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
@media (min-width: 768px) { 
  :deep(.p-inputotp-input) {
    width: 96px;
    height: 96px;
  }
}

:deep(.p-inputtext)
{
    border-radius: 6px
}
:deep(.pi) {
    width: 20px;
  height: 20px;

}

@media (min-width: 768px) {
  :deep(.pi) {
    font-size: 40px;
    width: 40px;
    height: 40px;
  }
}

</style>

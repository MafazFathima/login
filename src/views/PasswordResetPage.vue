<script setup>
import { ref, computed, watch } from 'vue';
import { useRouter } from 'vue-router';
import arrow from '../assets/icons/arrow.svg';
import InputOtp from 'primevue/inputotp';
import PasswordInput from '../components/PasswordInput.vue';
import BaseButton from '../components/BaseButton.vue'; 
import 'primeicons/primeicons.css'; 

const router = useRouter();

const otp = ref('');
const newPassword = ref('');
const confirmPassword = ref('');
const isPasswordResetSuccessful = ref(false);

const RESEND_TIME_SECONDS = 59;
const resendTimer = ref(RESEND_TIME_SECONDS);
const showResendLink = ref(false);
let timerInterval = null;

const passwordRules = [
    { name: ' (8-20)', regex: /^.{8,20}$/ },
    { name: 'At least one Uppercase character', regex: /[A-Z]/ },
    { name: 'At least one Special Character', regex: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/ },
    { name: 'At least one Numeric Digit', regex: /[0-9]/ },
    { name: 'At least one Lowercase', regex: /[a-z]/ }
];
const allValidationResults = computed(() => {
    return passwordRules.map(rule => ({
        name: rule.name,
        isValid: rule.regex.test(newPassword.value)
    }));
});

const displayedValidationResults = computed(() => {
       return allValidationResults.value.filter(rule => rule.name !== ' (8-20)');
});

const isFormValid = computed(() => {
      const isOtpComplete = otp.value.length === 6;
      const passwordsMatch = newPassword.value === confirmPassword.value && newPassword.value !== '';
    const allRulesValid = allValidationResults.value.every(result => result.isValid);
      return isOtpComplete && passwordsMatch && allRulesValid;
});

const isLengthRuleValid = computed(() => {
        const lengthRule = allValidationResults.value.find(rule => rule.name === ' (8-20)');
    return lengthRule ? lengthRule.isValid : false;
});

const areBulletedRulesValid = computed(() => {
       return displayedValidationResults.value.every(rule => rule.isValid);
});
const allRulesValid = computed(() => {
       return allValidationResults.value.every(rule => rule.isValid);
});

const startTimer = () => {
    if (timerInterval) clearInterval(timerInterval);
    resendTimer.value = RESEND_TIME_SECONDS;
    showResendLink.value = false;
    timerInterval = setInterval(() => {
        resendTimer.value--;
        if (resendTimer.value <= 0) {
            clearInterval(timerInterval);
            showResendLink.value = true;
        }
    }, 1000);
};
startTimer();

const handleResendOtp = () => {
    console.log('OTP Resent');
    startTimer();
};

const handleConfirm = () => {
    if (!isFormValid.value) {
        console.error('Form is invalid. Cannot reset password.');
        return;
    }
      console.log('Password reset initiated with:', { otp: otp.value, newPassword: newPassword.value });
       isPasswordResetSuccessful.value = true;
};

const handleModalOk = () => {
        isPasswordResetSuccessful.value = false;
    router.push('/login'); 
};

const goBack = () => {
    router.back();
};

watch(() => router, () => {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
}, { immediate: false });
</script>

<template>
<div class="w-full min-h-screen bg-white overflow-hidden">
      <img :src="arrow" alt="arrowsymbol" class="w-[34px] h-[34px] md:w-[68px] md:h-[68px] ml-[4px] md:ml-[34px]  mt-[15px] md:mb-[1px] mb-[12px]  " />
      <div class="flex flex-col items-center justify-center ">
      <div class="flex flex-col items-center justify-center pl-3  w-full">
      <h1 class="text-[32px] w-[364px] h-[64px] md:w-[680px] md:h-[128px] md:text-[64px]  leading-[32px] md:leading-[50px] mb-[35px] md:mb-[8px] ">
      <span class="text-black font-kanit font-medium">Reset</span><br>
      <span class="text-[#01135D] font-kanit font-semibold">password</span></h1></div>
    <div class="w-[352px] md:w-[670px] flex flex-col justify-center items-start ">
                <label class="text-[#000000] text-[16px] md:text-[32px] font-light mb-[11px] md:mb-[13.5px] md:h-[40px] h-[20px] w-[67px] md:w-[134px] text-left">OTP code</label></div>
        <div class="w-full flex flex-col justify-center items-center ">
        <InputOtp
          v-model="otp"
          integerOnly
          :length="6"
          class="flex justify-center w-[342px] h-[52px] md:w-[684px] md:h-[104px]"
          inputClass="border border-[#E7EBFF] rounded-[6px] text-center  "/>
        <p class="text-gray-500 text-[12px] font-kanit font-normal md:text-[24px] h-[20px] md:h-[40px] w-[242px] md:w-[656px] mt-[13px] md:mt-[10.5px] mb-[13px] md:mb-[1px]">Didn't receive the code? 
          <span v-if="showResendLink">
            <button class="text-[#01135D] hover:underline" @click="handleResendOtp">Resend OTP</button></span>
          <span v-else>
          <span class="text-[#01135D] font-medium">Resend OTP</span> in 00:{{ resendTimer.toString().padStart(2, '0') }}</span></p></div>
          <form autocomplete="off" class="flex flex-col items-center justify-center w-[350px] h[138px] md:w-[656px] md:h-[190px] md:space-y-6">
        <PasswordInput 
        label="Enter new password"
        placeholder="Enter new password"
        :modelValue="newPassword"
        @update:modelValue="newPassword = $event"
        autocomplete="new-password"/>
        <PasswordInput 
        label="Confirm password"
        placeholder="Re enter password"
        :modelValue="confirmPassword"
        @update:modelValue="confirmPassword = $event"
        autocomplete="off"/>
    </form>
          <div class=" flex flex-col items-start justify-center mt-[18px] md:mt-[39px] text-gray-700 w-[356px] h-[149px] md:w-[656px] md:h-[190px] text-[12px] md:text-[28px] font-light  leading-[22px] md:leading-[34px] text-left">
       <p :class="isLengthRuleValid ? 'text-[#000000]' : 'text-gray-500'">
 Password should be of minimum 8-20 characters.
 </p>
  <p :class="areBulletedRulesValid ? 'text-[#000000]' : 'text-gray-500'">
 Password should have:</p>
     <ul class="list-none pl-4 ">
<li v-for="rule in displayedValidationResults" :key="rule.name" 
:class="rule.isValid ? 'text-[#000000]' : 'text-gray-500'">
<i :class="[
 rule.isValid ? 'text-gray-900' : 'text-gray-400', 
 'text-xs mr-2 font-bold' 
 ]"
 >
 &bullet; 
 </i>
 {{ rule.name }}
</li>
 </ul>
 </div>

   <BaseButton 
    text="Confirm" 
      :disabled="!isFormValid"
      @click="handleConfirm"
    />
        <div v-if="isPasswordResetSuccessful" class="fixed inset-0 inset-0 bg-[rgba(0,0,0,0.8)] flex items-center justify-center z-50">
        <div class="bg-white p-8 shadow-2xl  w-[313px] h-[215px] flex flex-col items-center justify-center md:w-[313px] md:h-[215px] rounded-[16px] text-center leading-[20px]">
            <h3 class="text-[20px] flex items-center justify-center md:text-[20px] font-medium text-[#000000] mb-4">Password reset successfully.</h3>
            <p class="text-[#000000] mb-[10px]  w-[205px] h-[51px] font-light  text-[15px]">Login with new password to continue</p>
            <button 
                @click="handleModalOk" 
                class="bg-[#01135D] w-[232px] flex items-center justify-center text-white py-3 md:py-6 px-6 rounded-lg h-[45px] font-semibold hover:bg-blue-900 transition text-[14px] md:text-2xl">Ok</button>
        </div>
    </div>
</div>
  </div>
</template>
<style scoped>
:deep(.p-inputotp-input) {
  width: 52px;
  height: 52px;
}
@media (min-width: 768px) { 
  :deep(.p-inputotp-input) {
    width: 104px;
    height: 104px;
  }
}
:deep(.p-inputtext)
{
    border-radius: 6px
}
</style>





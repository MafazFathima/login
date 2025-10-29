<script setup>
import { computed } from 'vue';
import EmailInput from './EmailInput.vue';
import LoginButton from './LoginButton.vue'; 
import arrow from "../assets/icons/arrow.svg"
// --- PROPS (One-way binding from parent) ---
const props = defineProps({
  // Binds to the value of the EmailInput via v-model:email shorthand in parent
  email: {
    type: String,
    required: true,
    default: '',
  },
  // Controls the button's loading state
  isLoading: {
    type: Boolean,
    default: false,
  },
});

// --- EMITS (Sending changes/actions back to parent) ---
const emit = defineEmits(['update:email', 'submitForm']);

// --- LOCAL COMPUTED STATE ---
// Determines if the form is valid enough to allow submission
const isFormValid = computed(() => {
  // Basic validation: check for minimum length and '@' symbol
  return props.email.trim().length > 5 && props.email.includes('@');
});

// --- EVENT HANDLERS ---

// Passes the input's 'update:modelValue' event up as 'update:email' 
// to ensure the parent's v-model:email binding works.
const handleEmailUpdate = (newEmail) => {
    emit('update:email', newEmail);
}

// Handles the button click, checking local validity and loading state before emitting.
const handleSubmit = () => {
  if (!props.isLoading && isFormValid.value) {
    emit('submitForm');
  }
};
</script>

<template>
  <div class="w-full flex flex-col items-start justify-start min-h-screen bg-white overflow-hidden"> 
      <img :src="arrow" alt="arrowsymbol" class="w-[34px] h-[34px] md:w-[68px] md:h-[68px]  md:ml-[35px] mt-[14px] md:mt-[28px] ml-[10px] mb-[3px] md:mb-[4.5px]" />
<div class="p-6 md:p-10 flex flex-col w-full items-center justify-center  ">
    <h1 class="text-[32px] w-[364px] h-[64px] md:w-[666px] md:h-[128px] md:text-[64px] font kanit font-medium leading-[32px] ml-[24px] md:ml-[1px] md:leading-[64px] mb-[20px] md:mb-[40px]">
  <span class="text-black">Forgot</span><br>
  <span class="text-[#01135D]">password</span>
</h1>
     <p class="text-[16px] md:text-[32px]  w-[333px] md:w-[666px] h-[53px] md:h-[106px] font-normal text-[#000000] mb-[29px] md:mb-[43.5px] leading-[20px] md:leading-[40px]">
      Enter the email address to receive a <br><strong class="font-medium text-[#01135D]">verification code</strong>
    </p>

    <form @submit.prevent="handleSubmit" >
      <div class="mb-[5.9375rem] md:mb-[8.90625rem] w-full flex flex-col items-center justify-center">
        <EmailInput 
          :modelValue="email"
          @update:modelValue="handleEmailUpdate" 
        />
      </div>

      <LoginButton 
        :text="isLoading ? 'Sending...' : 'Continue'"
        @click="handleSubmit"
                :disabled="!isFormValid || isLoading"
        :class="{ 
          'opacity-50 cursor-not-allowed': !isFormValid || isLoading,
                }"
      />
    </form>
</div>
  </div>
</template>

<style scoped>
:host {
  overflow-x: hidden;
  overflow-y: auto;
}
</style>
<!-- ********************************************************************************************* -->

<!-- ******************************************************************************************************************** -->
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
  
  
    
    <img :src="arrow" alt="arrowsymbol" class="w-[34px] h-[34px] ml-[18px] sm:ml-[34px] mt-[14px] mb-[3px]" />
<div class="p-6 sm:p-10 ">
    <h1 class="text-[32px] font kanit font-medium leading-[32px] mb-[20px]">
  <span class="text-black">Forgot</span><br>
  <span class="text-[#01135D]">password</span>
</h1>
 
    <p class="text-[16px] font-normal text-[#000000] mb-[29px]">
      Enter the email address to receive a <br><strong class="font-medium text-[#01135D]">verification code</strong>
    </p>

    <form @submit.prevent="handleSubmit" class="flex flex-col items-center">
      <div class="mb-[5.9375rem] w-full">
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
</template>

<style scoped>
/* You can add component-specific layout styles here if necessary */
</style>
<!-- ********************************************************************************************* -->

<!-- ******************************************************************************************************************** -->
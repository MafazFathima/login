<script setup>
import { ref } from 'vue';
import ForgotPasswordForm from '../components/ForgotPasswordForm.vue';

const email = ref('');
const isLoading = ref(false);
const message = ref(''); 

const handleFormSubmission = async () => {
  if (isLoading.value) return;

  isLoading.value = true;
  message.value = 'Sending request...';

  try {
    // API CALL SIMULATION
    await new Promise(resolve => setTimeout(resolve, 1500)); 
    
    message.value = `Success! A verification code has been sent to ${email.value}.`;

  } catch (error) {
    message.value = 'Error: Could not process request. Please check the email.';
    console.error('Password reset error:', error);
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="min-h-screen flex flex-col items-center bg-white">
    
    <div v-if="message" class="w-full max-w-sm mx-auto px-6 pt-4">
      <p :class="['text-sm p-3 rounded-md', message.includes('Success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700']">
        {{ message }}
      </p>
    </div>

    <div class="w-full min-h-screen ">
      <ForgotPasswordForm
        v-model:email="email"           :isLoading="isLoading"         @submitForm="handleFormSubmission" />
    
        <!-- <ForgotPasswordForm
  v-model:email="email"
  :isLoading="isLoading"
  @submitForm="handleFormSubmission" 

/> -->
    
      </div>

  </div>
</template>

<style scoped>
</style>


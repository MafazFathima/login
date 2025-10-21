<template>
  <div class="w-[328px] h-[63px] sm:w-[369px] mt-[0.375rem]">
    <label class="block text-[#000000] text-[16px] font-light">{{ label }}</label>

    <div class="relative flex justify-center">
      <input
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
        :type="isVisible ? 'text' : 'password'"
        :placeholder="placeholder"
        class="w-[328px] sm:w-[369px] h-[40px] border-b-[1.5px] border-[#E7EBFF] 
               bg-transparent px-3  text-sm focus:outline-none focus:ring-0 focus:border-[#E7EBFF]"
      />

      <button
        type="button"
        @click="toggleVisibility"
        class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500"
      >
        <i v-if="isVisible" class="pi pi-eye-slash text-gray-500 text-lg"></i>
        <i v-else class="pi pi-eye text-gray-500 text-lg"></i>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  modelValue: String,
  label: {
    type: String,
    default: 'Password',
  },
  placeholder: {
    type: String,
    default: 'Enter password',
  },
})

const isVisible = ref(false)
const toggleVisibility = () => {
  isVisible.value = !isVisible.value
}
</script>

<style scoped>
input::placeholder {
  color: #a0aec0;
}
</style>

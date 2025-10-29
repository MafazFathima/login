<template>
  <div class=" w-[328px] h-[63px] md:w-[656px] md:h-[126px] ">
    <label class="block text-[#000000] text-[16px] md:text-[32px] font-light">{{ label }}</label>
    <div class="relative flex justify-center">
    <input
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      type="email"
      :placeholder="placeholder"
      class=" w-[328px] md:w-[656px] h-[42px]  border-b-[1.5px]  border-[#E7EBFF] 
             bg-transparent text-[14px] md:text-[24px]  focus:outline-none focus:ring-0 focus:border-[#E7EBFF]"
    />
    
    </div>
  </div>
</template>

<script setup>
defineProps({
  modelValue: String,
  label: {
    type: String,
    default: 'Email address',
  },
  placeholder: {
    type: String,
    default: 'Enter your email address',
  },
})
</script>

<style scoped>
input::placeholder {
  color: #a0aec0;
}
</style>

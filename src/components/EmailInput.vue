<template>
  <div class=" w-[328px] h-[63px] sm:w-[369px]">
    <label class="block text-[#000000] text-[16px] font-light">{{ label }}</label>
    <input
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      type="email"
      :placeholder="placeholder"
      class=" w-[328px] sm:w-[369px] h-[40px] border-b-[1.5px]  border-[#E7EBFF] 
             bg-transparent px-3 text-sm  focus:outline-none focus:ring-0 focus:border-[#E7EBFF]"
    />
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

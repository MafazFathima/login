<template>
  <button
    @click="$emit('click')"
    class="w-[369px] md:w-[738px] h-[60px] md:h-[120px] bg-[#01135D] mt-[2.875rem] md:mt-[4.313rem] flex flex-col items-center justify-center 
           text-[1.375rem]  md:text-[2.75rem] text-white py-2 rounded-[10px] hover:bg-[#001a4f] transition-colors"
  >
    {{ text }}
  </button>
</template>

<script setup>
defineProps({
  text: {
    type: String,
    default: 'Login',
  },
})
</script>

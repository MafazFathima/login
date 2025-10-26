<template>
  <button
    @click="$emit('click')"
    class="w-[369px] sm:w-[700px] h-[60px] bg-[#01135D] mt-[2.75rem] 
           text-[1.375rem] text-white py-2 rounded-[10px] hover:bg-[#001a4f] transition-colors"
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

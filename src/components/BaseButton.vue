<template>
  <button
    @click="handleClick"
    :disabled="disabled"
    :class="[
      // Base styling applied to match your LoginButton dimensions
      'w-[369px] md:w-[738px] h-[60px] md:h-[120px] mt-[11px] md:mt-[50px] flex flex-col items-center justify-center text-[1.375rem] md:text-[2.75rem] py-2 rounded-[10px] transition-colors',
      // Dynamic styling based on 'disabled' prop
      disabled
        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
        : 'bg-[#01135D] text-white hover:bg-[#001a4f]'
    ]"
  >
    {{ text }}
  </button>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  text: {
    type: String,
    default: 'Login',
  },
  // MANDATORY prop for the active component to control button state
  disabled: {
    type: Boolean,
    default: false,
  }
});

const emit = defineEmits(['click']);

// Method to ensure click event is only emitted if the button is NOT disabled
const handleClick = () => {
    if (!props.disabled) {
        emit('click');
    }
};
</script>

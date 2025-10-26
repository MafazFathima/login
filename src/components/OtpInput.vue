<script setup>
import { ref, watch, defineEmits } from 'vue'
import InputOtp from 'primevue/inputotp'

const props = defineProps({
  modelValue: String,
  length: { type: Number, default: 6 },
})

const emit = defineEmits(['update:modelValue'])

const internalOtp = ref(props.modelValue)

watch(internalOtp, (newVal) => {
  emit('update:modelValue', newVal)
})
</script>

<template>
  <InputOtp
    v-model="internalOtp"
    integerOnly
    :length="length"
    class="flex justify-between"
    inputClass="border border-[#E7EBFF] rounded-[6px] text-center w-10 h-10 sm:w-11 sm:h-11"
  />
</template>

<style scoped>
:deep(.p-inputotp-input) {
  width: 48px;
  height: 48px;
}
</style>

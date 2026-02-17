<template>
  <div class="stars">
    <span
      v-for="i in 5"
      :key="i"
      class="star"
      :class="i <= (hover || modelValue) ? 'filled' : 'empty'"
      @mouseenter="readonly ? null : (hover = i)"
      @mouseleave="readonly ? null : (hover = 0)"
      @click="readonly ? null : $emit('update:modelValue', i)"
    >★</span>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const props = defineProps({
  modelValue: { type: Number, default: 0 },
  readonly: { type: Boolean, default: false }
})
defineEmits(['update:modelValue'])
const hover = ref(0)
</script>

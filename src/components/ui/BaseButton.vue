<template>
  <button :class="['btn-base', variantClass]" :type="type">
    <slot name="icon-left" />
    <slot />
    <slot name="icon-right" />
  </button>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  variant: {
    type: String,
    default: 'primary'
  },
  type: {
    type: String,
    default: 'button'
  }
});

const variantClass = computed(() => {
  return `btn-${props.variant}`;
});
</script>

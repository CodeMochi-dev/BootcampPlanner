<template>
  <div class="input-wrapper">
    <label v-if="label" class="label">{{ label }}</label>
    <input 
      :type="type" 
      :value="modelValue" 
      class="input-base" 
      :placeholder="placeholder"
      @input="$emit('update:modelValue', $event.target.value)"
    >
  </div>
</template>

<script setup>
defineProps({
  modelValue: String,
  label: String,
  placeholder: String,
  type: {
    type: String,
    default: 'text'
  }
});
defineEmits(['update:modelValue']);
</script>

<style scoped>
.input-wrapper {
  margin-bottom: 20px;
}
.label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
}
</style>

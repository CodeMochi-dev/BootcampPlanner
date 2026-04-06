<template>
  <div class="empty-state">
    <div class="icon-holder">
      <slot name="icon">✨</slot>
    </div>
    <h3 class="title">{{ title }}</h3>
    <p class="description">{{ description }}</p>
    <div class="actions">
      <slot name="actions"></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  description: String
});
</script>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
  background-color: var(--surface-color);
  border: 2px dashed var(--border-color);
  border-radius: var(--border-radius);
  max-width: 500px;
  margin: 40px auto;
}

.icon-holder {
  font-size: 48px;
  margin-bottom: 24px;
  opacity: 0.8;
}

.title {
  margin-bottom: 12px;
  font-size: 20px;
}

.description {
  color: var(--text-secondary);
  font-size: 14px;
  margin-bottom: 24px;
  line-height: 1.6;
}
</style>

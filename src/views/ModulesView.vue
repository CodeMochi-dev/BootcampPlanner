<template>
  <div class="modules-view">
    <div class="page-header">
      <h1 class="page-title">Curriculum Modules</h1>
      <BaseButton variant="secondary">Download Syllabus (PDF)</BaseButton>
    </div>

    <div class="modules-grid">
      <div v-for="mod in modules" :key="mod" class="module-card card-base">
        <div class="module-icon">📖</div>
        <div class="module-info">
          <h3 class="module-title">{{ mod }}</h3>
          <p class="module-desc">Detailed learning path for {{ mod }}. Includes practical exercises and theory.</p>
          <div class="module-meta">
            <span class="meta-item">4 Lessons</span>
            <span class="meta-item">8h Estimated</span>
          </div>
        </div>
        <div class="module-actions">
          <BaseButton variant="secondary" class="view-btn">View Lessons</BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import BaseButton from '../components/ui/BaseButton.vue';
import { modules } from '../data/mockTasks';
</script>

<style scoped>
.modules-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;
}

.module-card {
  display: flex;
  flex-direction: column;
  padding: 32px;
  text-align: center;
}

.module-icon {
  font-size: 40px;
  margin-bottom: 20px;
}

.module-title {
  font-size: 20px;
  margin-bottom: 12px;
}

.module-desc {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 24px;
}

.module-meta {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-bottom: 24px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-muted);
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.meta-item::before {
  content: '•';
  color: var(--primary-color);
  font-weight: 900;
}

.view-btn {
  width: 100%;
}
</style>

<template>
  <div class="progress-card card-base">
    <div class="progress-info">
      <h3 class="progress-title">{{ title }}</h3>
      <div class="progress-stats">
        <span class="progress-current">{{ current }} / {{ total }} Tasks Completed</span>
        <span class="progress-percent">{{ percent }}%</span>
      </div>
    </div>
    
    <div class="progress-bar-container">
      <div class="progress-bar-bg">
        <div 
          class="progress-bar-fill" 
          :style="{ width: `${percent}%` }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'Program Progress'
  },
  current: Number,
  total: Number,
  percent: Number
});
</script>

<style scoped>
.progress-card {
  padding: 24px;
}

.progress-info {
  margin-bottom: 20px;
}

.progress-title {
  font-size: 18px;
  margin-bottom: 8px;
}

.progress-stats {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: var(--text-secondary);
}

.progress-percent {
  font-weight: 700;
  color: var(--primary-color);
}

.progress-bar-container {
  height: 12px;
  width: 100%;
}

.progress-bar-bg {
  background-color: #f1f5f9;
  height: 100%;
  width: 100%;
  border-radius: 99px;
  overflow: hidden;
}

.progress-bar-fill {
  background: linear-gradient(90deg, var(--primary-color), #818cf8);
  height: 100%;
  border-radius: 99px;
  transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
}
</style>

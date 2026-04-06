<template>
  <div class="stats-card card-base">
    <div class="stats-header">
      <div class="stats-icon" :style="{ backgroundColor: iconBgColor, color: iconColor }">
        <slot name="icon">📊</slot>
      </div>
      <div class="stats-trend" v-if="trend" :class="trendClass">
        <span class="trend-icon">{{ trend > 0 ? '↑' : '↓' }}</span>
        <span class="trend-value">{{ Math.abs(trend) }}%</span>
      </div>
    </div>
    
    <div class="stats-content">
      <h3 class="stats-value">{{ value }}</h3>
      <p class="stats-label">{{ label }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  label: String,
  value: [String, Number],
  trend: Number,
  iconBgColor: {
    type: String,
    default: 'rgba(255, 255, 255, 0.05)'
  },
  iconColor: {
    type: String,
    default: '#818cf8'
  }
});

const trendClass = computed(() => {
  return props.trend > 0 ? 'trend-up' : 'trend-down';
});
</script>

<style scoped>
.stats-card {
  padding: 24px;
}

.stats-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.stats-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.stats-trend {
  font-size: 13px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.trend-up {
  background-color: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.trend-down {
  background-color: rgba(244, 63, 94, 0.1);
  color: #f43f5e;
}

.stats-value {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 4px;
  line-height: 1;
}

.stats-label {
  color: var(--text-muted);
  font-size: 14px;
  font-weight: 500;
}
</style>

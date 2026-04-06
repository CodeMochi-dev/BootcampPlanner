<template>
  <div class="stats-view">
    <div class="page-header">
      <h1 class="page-title">Performance Analytics</h1>
      <BaseButton variant="secondary">View Full Report</BaseButton>
    </div>

    <div class="stats-summary">
      <StatsCard label="Completion Rate" value="78%" :trend="5" />
      <StatsCard label="Weekly Goal" value="12/15" iconBgColor="rgba(52, 211, 153, 0.15)" iconColor="#34d399" />
      <StatsCard label="Learning Hours" value="94 hrs" iconBgColor="rgba(129, 140, 248, 0.15)" iconColor="#818cf8" />
      <StatsCard label="Top Category" value="Vue.js" iconBgColor="rgba(251, 191, 36, 0.15)" iconColor="#fbbf24" />
    </div>

    <div class="stats-grid">
      <div class="stats-chart-card card-base lg">
        <h3>Activity Over Time</h3>
        <p class="chart-subtitle">Tasks completed throughout the bootcamp.</p>
        <div class="chart-placeholder">
          <div v-for="n in 12" :key="n" :style="{ height: `${Math.random() * 100}%` }" class="bar">
            <span>{{ n }} Oct</span>
          </div>
        </div>
      </div>
      
      <div class="stats-status-card card-base">
        <h3>Tasks by Status</h3>
        <div class="status-list">
          <div class="status-item">
            <span class="status-label">Completed</span>
            <div class="status-bar-bg"><div class="status-bar-fill completed" style="width: 48%"></div></div>
            <span class="status-value">48%</span>
          </div>
          <div class="status-item">
            <span class="status-label">In Progress</span>
            <div class="status-bar-bg"><div class="status-bar-fill progress" style="width: 32%"></div></div>
            <span class="status-value">32%</span>
          </div>
          <div class="status-item">
            <span class="status-label">To Do</span>
            <div class="status-bar-bg"><div class="status-bar-fill todo" style="width: 15%"></div></div>
            <span class="status-value">15%</span>
          </div>
          <div class="status-item">
            <span class="status-label">Blocked</span>
            <div class="status-bar-bg"><div class="status-bar-fill blocked" style="width: 5%"></div></div>
            <span class="status-value">5%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import StatsCard from '../components/progress/StatsCard.vue';
import BaseButton from '../components/ui/BaseButton.vue';
</script>

<style scoped>
.stats-summary {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 24px;
}

.lg { grid-column: auto; }

.stats-view h3 {
  margin-bottom: 8px;
}

.chart-subtitle {
  font-size: 14px;
  color: var(--text-muted);
  margin-bottom: 32px;
}

.chart-placeholder {
  height: 300px;
  display: flex;
  align-items: flex-end;
  gap: 12px;
  padding-top: 24px;
  border-bottom: 1px solid var(--border-color);
}

.bar {
  flex-grow: 1;
  background: linear-gradient(180deg, var(--primary-color), var(--primary-light));
  border-radius: 6px 6px 0 0;
  position: relative;
  transition: opacity 0.2s;
  cursor: pointer;
}

.bar:hover {
  opacity: 0.8;
}

.bar span {
  position: absolute;
  bottom: -24px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 10px;
  color: var(--text-muted);
  font-weight: 500;
  white-space: nowrap;
}

.status-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 24px;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 16px;
}

.status-label {
  flex-basis: 100px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
}

.status-bar-bg {
  flex-grow: 1;
  height: 8px;
  background-color: var(--bg-color);
  border-radius: 4px;
  overflow: hidden;
}

.status-bar-fill {
  height: 100%;
  border-radius: 4px;
}

.completed { background-color: var(--status-completed); }
.progress { background-color: var(--status-in-progress); }
.todo { background-color: var(--status-todo); }
.blocked { background-color: var(--status-blocked); }

.status-value {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
  flex-basis: 40px;
  text-align: right;
}
</style>

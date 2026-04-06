<template>
  <div class="dashboard-view">
    <div class="page-header">
      <h1 class="page-title">Welcome back, {{ userName }}! 👋</h1>
      <div class="page-actions">
        <BaseButton variant="secondary">Download Syllabus</BaseButton>
        <BaseButton @click="$router.push('/tasks')">Add New Task</BaseButton>
      </div>
    </div>

    <div class="stats-grid">
      <StatsCard label="Total Tasks" :value="stats.total" :trend="12" />
      <StatsCard label="In Progress" :value="stats.inProgress" :trend="-5" iconBgColor="rgba(96, 165, 250, 0.15)" iconColor="#60a5fa" />
      <StatsCard label="Completed" :value="stats.completed" :trend="8" iconBgColor="rgba(52, 211, 153, 0.15)" iconColor="#34d399" />
      <StatsCard label="Bootcamp Day" value="24 / 90" iconBgColor="rgba(251, 191, 36, 0.15)" iconColor="#fbbf24" />
    </div>

    <div class="dashboard-content">
      <div class="main-stats">
        <ProgressCard 
          title="Curriculum Progress" 
          :current="stats.completed" 
          :total="stats.total" 
          :percent="stats.percent" 
        />
        
        <div class="upcoming-tasks card-base">
          <div class="section-header">
            <h3>Recent Tasks</h3>
            <router-link to="/tasks" class="view-all">View Board</router-link>
          </div>
          
          <div class="task-list">
            <div v-for="task in tasks.slice(0, 3)" :key="task.id" class="mini-task-item">
              <div :class="['mini-dot', `dot-${task.status}`]"></div>
              <div class="mini-content">
                <span class="mini-title">{{ task.title }}</span>
                <span class="mini-module">{{ task.module }}</span>
              </div>
              <span class="mini-date">{{ task.dueDate }}</span>
            </div>
            
            <div v-if="tasks.length === 0" class="mini-empty">
              No tasks for today. Time to relax! ☕
            </div>
          </div>
        </div>
      </div>

      <aside class="sidebar-secondary">
        <div class="calendar-card card-base">
          <h3>Upcoming Events</h3>
          <div class="event-item">
            <div class="event-day">12 <small>Oct</small></div>
            <div class="event-details">
              <h4>Module 4 Workshop</h4>
              <p>Technical Mentorship</p>
            </div>
          </div>
          <div class="event-item">
            <div class="event-day">15 <small>Oct</small></div>
            <div class="event-details">
              <h4>Career Coaching</h4>
              <p>Personal Branding Session</p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import StatsCard from '../components/progress/StatsCard.vue';
import ProgressCard from '../components/progress/ProgressCard.vue';
import BaseButton from '../components/ui/BaseButton.vue';
import { useUser } from '../composables/useUser';

const { tasks, stats } = useTasks();
const { userName } = useUser();
</script>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
}

.dashboard-content {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 32px;
}

.main-stats {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.upcoming-tasks {
  padding: 24px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.view-all {
  font-size: 14px;
  color: var(--primary-color);
  font-weight: 600;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.mini-task-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px;
  background-color: var(--bg-color);
  border-radius: 12px;
  transition: all 0.2s ease;
}

.mini-task-item:hover {
  transform: translateX(4px);
  background-color: rgba(255, 255, 255, 0.05);
}

.mini-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.dot-completed { background-color: var(--status-completed); }
.dot-in-progress { background-color: var(--status-in-progress); }
.dot-todo { background-color: var(--status-todo); }
.dot-blocked { background-color: var(--status-blocked); }

.mini-content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.mini-title {
  font-weight: 600;
  font-size: 14px;
  color: var(--text-primary);
}

.mini-module {
  font-size: 12px;
  color: var(--text-muted);
}

.mini-date {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
}

.mini-empty {
  text-align: center;
  padding: 40px;
  color: var(--text-muted);
  font-style: italic;
}

.calendar-card h3 {
  margin-bottom: 24px;
}

.event-item {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-color);
}

.event-item:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.event-day {
  background-color: var(--primary-light);
  color: var(--primary-color);
  width: 50px;
  height: 54px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 18px;
  line-height: 1;
}

.event-day small {
  font-size: 10px;
  text-transform: uppercase;
}

.event-details h4 {
  font-size: 14px;
  margin-bottom: 4px;
}

.event-details p {
  font-size: 12px;
  color: var(--text-muted);
}
</style>

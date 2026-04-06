<template>
  <div class="task-card card-base">
    <div class="task-header">
      <span :class="['badge', `badge-${task.status}`]">
        {{ task.status.replace('-', ' ') }}
      </span>
      <div class="priority-indicator" :class="`priority-${task.priority}`">
        {{ task.priority }}
      </div>
    </div>
    
    <h3 class="task-title">{{ task.title }}</h3>
    <p class="task-description">{{ task.description }}</p>
    
    <div class="task-meta">
      <div class="meta-item">
        <span class="meta-label">Module:</span>
        <span class="meta-value">{{ task.module }}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">Due:</span>
        <span class="meta-value">{{ task.dueDate }}</span>
      </div>
    </div>
    
    <div class="task-actions">
      <div class="status-dropdown">
        <select 
          :value="task.status" 
          @change="$emit('update-status', task.id, $event.target.value)"
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="blocked">Blocked</option>
        </select>
      </div>
      <button @click="$emit('delete', task.id)" class="delete-btn">Delete</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  task: {
    type: Object,
    required: true
  }
});
defineEmits(['update-status', 'delete']);
</script>

<style scoped>
.task-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.priority-indicator {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 2px 8px;
  border-radius: 4px;
}

.priority-high { color: var(--secondary-color); background-color: #fee2e2; }
.priority-medium { color: #f59e0b; background-color: #fef3c7; }
.priority-low { color: #10b981; background-color: #d1fae5; }

.task-title {
  font-size: 18px;
  margin-bottom: 12px;
  color: var(--text-primary);
}

.task-description {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 24px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex-grow: 1;
}

.task-meta {
  border-top: 1px solid var(--border-color);
  padding-top: 16px;
  margin-bottom: 20px;
}

.meta-item {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 8px;
}

.meta-label {
  color: var(--text-muted);
}

.meta-value {
  font-weight: 500;
  color: var(--text-secondary);
}

.task-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

select {
  padding: 6px 10px;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  font-size: 12px;
  background-color: white;
  cursor: pointer;
}

.delete-btn {
  background: none;
  border: none;
  color: var(--text-muted);
  font-size: 12px;
  cursor: pointer;
  transition: color 0.2s ease;
}

.delete-btn:hover {
  color: var(--secondary-color);
}
</style>

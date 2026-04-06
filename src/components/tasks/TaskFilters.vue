<template>
  <div class="filters-container card-base">
    <div class="search-box">
      <BaseInput 
        :modelValue="searchQuery" 
        placeholder="Search tasks..." 
        @update:modelValue="$emit('update-search', $event)"
      />
    </div>
    
    <div class="status-filters">
      <button 
        v-for="status in filters" 
        :key="status.id" 
        :class="['filter-btn', { active: statusFilter === status.id }]"
        @click="$emit('update-status-filter', status.id)"
      >
        {{ status.label }}
      </button>
    </div>
  </div>
</template>

<script setup>
import BaseInput from '../ui/BaseInput.vue';

defineProps({
  searchQuery: String,
  statusFilter: String
});

defineEmits(['update-search', 'update-status-filter']);

const filters = [
  { id: 'all', label: 'All Tasks' },
  { id: 'todo', label: 'To Do' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'completed', label: 'Completed' },
  { id: 'blocked', label: 'Blocked' }
];
</script>

<style scoped>
.filters-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
}

.search-box {
  flex-basis: 300px;
}

.status-filters {
  display: flex;
  gap: 8px;
}

.filter-btn {
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  background: none;
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  transition: all 0.2s ease;
}

.filter-btn:hover {
  background-color: var(--bg-color);
  border-color: var(--text-muted);
}

.filter-btn.active {
  background-color: var(--primary-color);
  color: white;
  border-color: var(--primary-color);
}
</style>

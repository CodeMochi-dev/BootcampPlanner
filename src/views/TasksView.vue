<template>
  <div class="tasks-view">
    <div class="page-header">
      <h1 class="page-title">Personal Task Board</h1>
      <div class="page-actions">
        <BaseButton @click="showForm = !showForm">
          {{ showForm ? 'Close Board' : 'Create Task' }}
        </BaseButton>
      </div>
    </div>

    <transition name="fade">
      <div v-if="showForm" class="form-container">
        <TaskForm @submit="handleAddTask" />
      </div>
    </transition>

    <div class="filters-section">
      <TaskFilters 
        :searchQuery="searchQuery" 
        :statusFilter="statusFilter"
        @update-search="searchQuery = $event"
        @update-status-filter="statusFilter = $event"
      />
    </div>

    <div v-if="tasks.length > 0" class="tasks-grid">
      <div v-for="task in tasks" :key="task.id" class="task-col">
        <TaskCard 
          :task="task" 
          @update-status="updateTaskStatus" 
          @delete="deleteTask"
        />
      </div>
    </div>

    <EmptyState 
      v-else 
      title="No results found" 
      description="It seems we couldn't find any tasks matching your criteria. Try adjusting your filters or search term."
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import TaskCard from '../components/tasks/TaskCard.vue';
import TaskForm from '../components/tasks/TaskForm.vue';
import TaskFilters from '../components/tasks/TaskFilters.vue';
import EmptyState from '../components/ui/EmptyState.vue';
import BaseButton from '../components/ui/BaseButton.vue';
import { useTasks } from '../composables/useTasks';

const { 
  tasks, 
  searchQuery, 
  statusFilter, 
  addTask, 
  updateTaskStatus, 
  deleteTask 
} = useTasks();

const showForm = ref(false);

const handleAddTask = (task) => {
  addTask(task);
  showForm.value = false;
};
</script>

<style scoped>
.form-container {
  margin-bottom: 32px;
  max-width: 800px;
}

.filters-section {
  margin-bottom: 32px;
}

.tasks-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
}

.task-col {
  height: 100%;
}
</style>

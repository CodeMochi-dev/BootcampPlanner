<template>
  <div class="task-form card-base">
    <h3 class="form-title">Create New Task</h3>
    <form @submit.prevent="handleSubmit">
      <BaseInput 
        v-model="form.title" 
        label="Task Title" 
        placeholder="e.g. Master Vue Essentials" 
        required
      />
      
      <div class="input-wrapper">
        <label class="label">Description</label>
        <textarea 
          v-model="form.description" 
          class="input-base textarea" 
          placeholder="Describe your task..." 
          rows="3"
          required
        ></textarea>
      </div>

      <div class="form-row">
        <div class="input-wrapper">
          <label class="label">Priority</label>
          <select v-model="form.priority" class="input-base">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        
        <div class="input-wrapper">
          <label class="label">Module</label>
          <select v-model="form.module" class="input-base">
            <option v-for="mod in modules" :key="mod" :value="mod">{{ mod }}</option>
          </select>
        </div>
      </div>

      <BaseInput 
        v-model="form.dueDate" 
        label="Due Date" 
        type="date" 
        required
      />

      <div class="form-actions">
        <BaseButton type="submit" class="submit-btn">
          Create Task
        </BaseButton>
      </div>
    </form>
  </div>
</template>

<script setup>
import { reactive } from 'vue';
import BaseInput from '../ui/BaseInput.vue';
import BaseButton from '../ui/BaseButton.vue';
import { modules } from '../../data/mockTasks';

const emit = defineEmits(['submit']);

const form = reactive({
  title: '',
  description: '',
  priority: 'medium',
  module: modules[0],
  dueDate: ''
});

const handleSubmit = () => {
  emit('submit', { ...form });
  // Reset form
  form.title = '';
  form.description = '';
  form.priority = 'medium';
  form.dueDate = '';
};
</script>

<style scoped>
.form-title {
  margin-bottom: 24px;
}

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

.textarea {
  resize: vertical;
  min-height: 80px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.submit-btn {
  width: 100%;
  margin-top: 10px;
}
</style>

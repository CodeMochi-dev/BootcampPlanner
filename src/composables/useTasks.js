import { ref, computed } from 'vue';
import { mockTasks as initialTasks } from '../data/mockTasks';

export function useTasks() {
  const tasks = ref([...initialTasks]);
  const searchQuery = ref('');
  const statusFilter = ref('all');

  const filteredTasks = computed(() => {
    return tasks.value.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                          task.description.toLowerCase().includes(searchQuery.value.toLowerCase());
      const matchesStatus = statusFilter.value === 'all' || task.status === statusFilter.value;
      
      return matchesSearch && matchesStatus;
    });
  });

  const stats = computed(() => {
    const total = tasks.value.length;
    const completed = tasks.value.filter(t => t.status === 'completed').length;
    const inProgress = tasks.value.filter(t => t.status === 'in-progress').length;
    
    return {
      total,
      completed,
      inProgress,
      percent: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  });

  const addTask = (task) => {
    tasks.value.push({
      ...task,
      id: Date.now(),
      status: 'todo'
    });
  };

  const updateTaskStatus = (id, status) => {
    const index = tasks.value.findIndex(t => t.id === id);
    if (index !== -1) {
      tasks.value[index].status = status;
    }
  };

  const deleteTask = (id) => {
    tasks.value = tasks.value.filter(t => t.id !== id);
  };

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    searchQuery,
    statusFilter,
    stats,
    addTask,
    updateTaskStatus,
    deleteTask
  };
}

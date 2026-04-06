import { createRouter, createWebHistory } from 'vue-router';
import DashboardView from '../views/DashboardView.vue';
import TasksView from '../views/TasksView.vue';
import ModulesView from '../views/ModulesView.vue';
import StatsView from '../views/StatsView.vue';

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: DashboardView
  },
  {
    path: '/tasks',
    name: 'tasks',
    component: TasksView
  },
  {
    path: '/modules',
    name: 'modules',
    component: ModulesView
  },
  {
    path: '/stats',
    name: 'stats',
    component: StatsView
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

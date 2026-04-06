<template>
  <header class="app-header">
    <div class="header-content">
      <div class="search-container">
        <input type="text" placeholder="Find learning modules, tasks..." class="search-input">
      </div>
      
      <div class="user-actions">
        <div class="notification-badge">
          <span class="dot"></span>
        </div>
        <div class="user-profile" @click="changeName">
          <div class="avatar">{{ userAvatar }}</div>
          <span class="user-name">{{ userName }}</span>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useUser } from '../../composables/useUser';

const { userName, userAvatar, setUserName } = useUser();

const changeName = () => {
  const newName = prompt('Enter your name:', userName.value);
  if (newName !== null) {
    setUserName(newName);
  }
};
</script>

<style scoped>
.app-header {
  height: var(--header-height);
  background-color: var(--surface-color);
  border-bottom: 3px solid var(--bg-color); /* Subtle contrast */
  display: flex;
  align-items: center;
  padding: 0 40px;
  position: sticky;
  top: 0;
  z-index: 10;
}

.header-content {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.search-input {
  width: 320px;
  padding: 10px 16px;
  border: 1px solid var(--border-color);
  border-radius: 99px;
  background-color: var(--bg-color);
  font-size: 14px;
  transition: var(--transition);
}

.search-input:focus {
  outline: none;
  border-color: var(--primary-color);
  background-color: var(--surface-color);
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 24px;
}

.notification-badge {
  width: 40px;
  height: 40px;
  border: 1px solid var(--border-color);
  border-radius: 12px;
  display: flex;
  position: relative;
  cursor: pointer;
  background-color: var(--surface-color);
}

.notification-badge::after {
  content: '🔔';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 18px;
}

.dot {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 8px;
  height: 8px;
  background-color: var(--secondary-color);
  border-radius: 50%;
  border: 2px solid var(--surface-color);
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}

.avatar {
  width: 36px;
  height: 36px;
  background-color: var(--primary-color);
  color: white;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
}

.user-name {
  font-weight: 600;
  font-size: 14px;
}
</style>

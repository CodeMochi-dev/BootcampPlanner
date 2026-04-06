<template>
  <aside class="sidebar">
    <div class="logo-section">
      <div class="logo-icon">🚀</div>
      <h1 class="logo-text">Bootcamp<span class="highlight">Planner</span></h1>
    </div>
    
    <nav class="nav-menu">
      <router-link to="/" class="nav-item">
        <span class="icon">🏠</span>
        <span class="label">Dashboard</span>
      </router-link>
      
      <router-link to="/tasks" class="nav-item">
        <span class="icon">📋</span>
        <span class="label">Task Board</span>
      </router-link>
      
      <router-link to="/modules" class="nav-item">
        <span class="icon">📚</span>
        <span class="label">Modules</span>
      </router-link>
      
      <router-link to="/stats" class="nav-item">
        <span class="icon">📈</span>
        <span class="label">Stats & Progress</span>
      </router-link>
    </nav>
    
    <div class="sidebar-footer">
      <div class="help-card">
        <p class="help-title">Need help?</p>
        <p class="help-desc">Check the bootcamp resources</p>
        <button class="help-btn">Get Support</button>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: var(--sidebar-width);
  height: 100vh;
  background-color: var(--surface-color);
  border-right: 1px solid var(--border-color);
  padding: 32px 24px;
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 48px;
}

.logo-icon {
  font-size: 28px;
}

.logo-text {
  font-size: 22px;
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: -0.5px;
}

.logo-text .highlight {
  color: var(--primary-color);
}

.nav-menu {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  color: var(--text-secondary);
  transition: var(--transition);
}

.nav-item:hover {
  background-color: #f8fafc;
  color: var(--text-primary);
}

.nav-item.router-link-active {
  background-color: var(--primary-light);
  color: var(--primary-color);
}

.icon {
  font-size: 18px;
}

.sidebar-footer {
  margin-top: 40px;
}

.help-card {
  background: linear-gradient(135deg, var(--primary-color), #818cf8);
  padding: 20px;
  border-radius: 20px;
  color: white;
}

.help-title {
  font-weight: 700;
  margin-bottom: 4px;
}

.help-desc {
  font-size: 13px;
  opacity: 0.8;
  margin-bottom: 16px;
  line-height: 1.4;
}

.help-btn {
  width: 100%;
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 10px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
  transition: all 0.2s;
}

.help-btn:hover {
  background-color: white;
  color: var(--primary-color);
}
</style>

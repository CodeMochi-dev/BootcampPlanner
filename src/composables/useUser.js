import { ref, computed } from 'vue';

// Use localStorage to persist the name across sessions
const storedName = localStorage.getItem('bootcamp_user_name') || 'Guest User';
const userName = ref(storedName);

export function useUser() {
  const userAvatar = computed(() => {
    return userName.value
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2) || '?';
  });

  const setUserName = (newName) => {
    if (newName && newName.trim()) {
      userName.value = newName.trim();
      localStorage.setItem('bootcamp_user_name', userName.value);
    }
  };

  return {
    userName,
    userAvatar,
    setUserName
  };
}

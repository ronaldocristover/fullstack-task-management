// Persistent storage utilities using localStorage
export const storage = {
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return defaultValue;
    }
  },

  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  },

  remove: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  },

  clear: () => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }
};

export const STORAGE_KEYS = {
  TASKS: 'kanban_tasks',
  COLUMNS: 'kanban_columns',
  ARCHIVED_TASKS: 'kanban_archived_tasks',
  DARK_MODE: 'kanban_dark_mode',
  FILTERS: 'kanban_filters',
  AUTH_TOKEN: 'kanban_auth_token',
  USER: 'kanban_user'
};


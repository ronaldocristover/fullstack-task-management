import api from './api';

/**
 * Task service
 * Handles all task-related API calls
 */

export const taskService = {
  /**
   * Get all tasks with optional filters
   * @param {Object} filters - { workspaceId, archived, search, priority, tag, status }
   * @returns {Promise} Array of tasks
   */
  getAll: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value);
      }
    });
    const response = await api.get(`/tasks?${params.toString()}`);
    console.log('Get all tasks API response:', response);
    // Backend returns { success: true, data: [...] }
    const data = response.data?.data || response.data || [];
    return Array.isArray(data) ? data : [];
  },

  /**
   * Get task by ID
   * @param {string} id - Task ID
   * @returns {Promise} Task data
   */
  getById: async (id) => {
    const response = await api.get(`/tasks/${id}`);
    // Backend returns { success: true, data: {...} }
    return response.data?.data || response.data;
  },

  /**
   * Create new task
   * @param {Object} data - Task data
   * @returns {Promise} Created task data
   */
  create: async (data) => {
    const response = await api.post('/tasks', data);
    console.log('Create task API response:', response);
    // Backend returns { success: true, data: {...} }
    return response.data?.data || response.data;
  },

  /**
   * Update task
   * @param {string} id - Task ID
   * @param {Object} data - Task data
   * @returns {Promise} Updated task data
   */
  update: async (id, data) => {
    const response = await api.put(`/tasks/${id}`, data);
    // Backend returns { success: true, data: {...} }
    return response.data?.data || response.data;
  },

  /**
   * Delete task
   * @param {string} id - Task ID
   * @returns {Promise} Success response
   */
  delete: async (id) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  },

  /**
   * Archive task
   * @param {string} id - Task ID
   * @returns {Promise} Updated task data
   */
  archive: async (id) => {
    const response = await api.post(`/tasks/${id}/archive`);
    // Backend returns { success: true, data: {...} }
    return response.data?.data || response.data;
  },

  /**
   * Unarchive task
   * @param {string} id - Task ID
   * @returns {Promise} Updated task data
   */
  unarchive: async (id) => {
    const response = await api.post(`/tasks/${id}/unarchive`);
    // Backend returns { success: true, data: {...} }
    return response.data?.data || response.data;
  },

  /**
   * Reorder tasks
   * @param {Object} data - { taskId, columnId, newOrder }
   * @returns {Promise} Success response
   */
  reorder: async (data) => {
    const response = await api.post('/tasks/reorder', data);
    console.log('Reorder tasks API response:', response);
    // Backend returns { success: true, data: {...} }
    return response.data?.data || response.data;
  },
};


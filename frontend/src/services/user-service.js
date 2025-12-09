import api from './api';

/**
 * User service
 * Handles all user-related API calls (for team members)
 */

export const userService = {
  /**
   * Get all users for a workspace
   * @param {string} workspaceId - Workspace ID
   * @returns {Promise} Array of users
   */
  getAll: async (workspaceId) => {
    const response = await api.get(`/users?workspaceId=${workspaceId}`);
    return response.data;
  },

  /**
   * Create new user (team member)
   * @param {Object} data - { name, email, avatar, workspaceId }
   * @returns {Promise} Created user data
   */
  create: async (data) => {
    const response = await api.post('/users', data);
    return response.data;
  },

  /**
   * Update user
   * @param {string} id - User ID
   * @param {Object} data - { name, email, avatar }
   * @returns {Promise} Updated user data
   */
  update: async (id, data) => {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
  },

  /**
   * Delete user
   * @param {string} id - User ID
   * @returns {Promise} Success response
   */
  delete: async (id) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  },

  /**
   * Assign user to task
   * @param {string} taskId - Task ID
   * @param {string} userId - User ID
   * @returns {Promise} Updated task data
   */
  assignToTask: async (taskId, userId) => {
    const response = await api.post(`/tasks/${taskId}/assign`, { userId });
    return response.data;
  },

  /**
   * Unassign user from task
   * @param {string} taskId - Task ID
   * @param {string} userId - User ID
   * @returns {Promise} Updated task data
   */
  unassignFromTask: async (taskId, userId) => {
    const response = await api.delete(`/tasks/${taskId}/assign/${userId}`);
    return response.data;
  },
};


import api from './api';

/**
 * Label service
 * Handles all label-related API calls
 */

export const labelService = {
  /**
   * Get all labels for a workspace
   * @param {string} workspaceId - Workspace ID
   * @returns {Promise} Array of labels
   */
  getAll: async (workspaceId) => {
    const response = await api.get(`/labels?workspaceId=${workspaceId}`);
    return response.data;
  },

  /**
   * Create new label
   * @param {Object} data - { name, color, workspaceId }
   * @returns {Promise} Created label data
   */
  create: async (data) => {
    const response = await api.post('/labels', data);
    return response.data;
  },

  /**
   * Update label
   * @param {string} id - Label ID
   * @param {Object} data - { name, color }
   * @returns {Promise} Updated label data
   */
  update: async (id, data) => {
    const response = await api.put(`/labels/${id}`, data);
    return response.data;
  },

  /**
   * Delete label
   * @param {string} id - Label ID
   * @returns {Promise} Success response
   */
  delete: async (id) => {
    const response = await api.delete(`/labels/${id}`);
    return response.data;
  },

  /**
   * Add label to task
   * @param {string} taskId - Task ID
   * @param {string} labelId - Label ID
   * @returns {Promise} Updated task data
   */
  addToTask: async (taskId, labelId) => {
    const response = await api.post(`/tasks/${taskId}/labels`, { labelId });
    return response.data;
  },

  /**
   * Remove label from task
   * @param {string} taskId - Task ID
   * @param {string} labelId - Label ID
   * @returns {Promise} Updated task data
   */
  removeFromTask: async (taskId, labelId) => {
    const response = await api.delete(`/tasks/${taskId}/labels/${labelId}`);
    return response.data;
  },
};


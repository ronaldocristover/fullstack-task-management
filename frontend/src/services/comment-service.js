import api from './api';

/**
 * Comment service
 * Handles all comment-related API calls
 */

export const commentService = {
  /**
   * Get all comments for a task
   * @param {string} taskId - Task ID
   * @returns {Promise} Array of comments
   */
  getAll: async (taskId) => {
    const response = await api.get(`/tasks/${taskId}/comments`);
    return response.data;
  },

  /**
   * Create new comment
   * @param {string} taskId - Task ID
   * @param {Object} data - { content, authorName }
   * @returns {Promise} Created comment data
   */
  create: async (taskId, data) => {
    const response = await api.post(`/tasks/${taskId}/comments`, data);
    return response.data;
  },

  /**
   * Update comment
   * @param {string} commentId - Comment ID
   * @param {Object} data - { content }
   * @returns {Promise} Updated comment data
   */
  update: async (commentId, data) => {
    const response = await api.put(`/comments/${commentId}`, data);
    return response.data;
  },

  /**
   * Delete comment
   * @param {string} commentId - Comment ID
   * @returns {Promise} Success response
   */
  delete: async (commentId) => {
    const response = await api.delete(`/comments/${commentId}`);
    return response.data;
  },
};


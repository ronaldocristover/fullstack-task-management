import api from './api';

/**
 * Attachment service
 * Handles all attachment-related API calls
 */

export const attachmentService = {
  /**
   * Upload attachment to task
   * @param {string} taskId - Task ID
   * @param {Object} fileData - { filename, filepath, fileSize, mimeType }
   * @returns {Promise} Updated task data with new attachment
   */
  upload: async (taskId, fileData) => {
    const response = await api.post(`/tasks/${taskId}/attachments`, fileData);
    return response.data;
  },

  /**
   * Get all attachments for a task
   * @param {string} taskId - Task ID
   * @returns {Promise} Array of attachments
   */
  getAll: async (taskId) => {
    const response = await api.get(`/tasks/${taskId}/attachments`);
    return response.data;
  },

  /**
   * Delete attachment
   * @param {string} attachmentId - Attachment ID
   * @returns {Promise} Updated task data without deleted attachment
   */
  delete: async (attachmentId) => {
    const response = await api.delete(`/attachments/${attachmentId}`);
    return response.data;
  },

  /**
   * Download attachment
   * @param {string} attachmentId - Attachment ID
   * @returns {Promise} File blob
   */
  download: async (attachmentId) => {
    const response = await api.get(`/attachments/${attachmentId}/download`, {
      responseType: 'blob',
    });
    return response.data;
  },
};


import api from './api';

/**
 * Column service
 * Handles all column-related API calls
 */

export const columnService = {
  /**
   * Get all columns for a workspace
   * @param {string} workspaceId - Workspace ID
   * @returns {Promise} Array of columns
   */
  getAll: async (workspaceId) => {
    const response = await api.get(`/columns?workspaceId=${workspaceId}`);
    console.log('Get columns API response:', response);
    // Backend returns { success: true, data: [...] }
    const data = response.data?.data || response.data || [];
    return Array.isArray(data) ? data : [];
  },

  /**
   * Create new column
   * @param {Object} data - { name, workspaceId, order }
   * @returns {Promise} Created column data
   */
  create: async (data) => {
    const response = await api.post('/columns', data);
    // Backend returns { success: true, data: {...} }
    return response.data?.data || response.data;
  },

  /**
   * Update column
   * @param {string} id - Column ID
   * @param {Object} data - { name, order }
   * @returns {Promise} Updated column data
   */
  update: async (id, data) => {
    const response = await api.put(`/columns/${id}`, data);
    // Backend returns { success: true, data: {...} }
    return response.data?.data || response.data;
  },

  /**
   * Delete column
   * @param {string} id - Column ID
   * @returns {Promise} Success response
   */
  delete: async (id) => {
    const response = await api.delete(`/columns/${id}`);
    return response.data;
  },

  /**
   * Reorder columns
   * @param {Array} columns - Array of { id, order }
   * @returns {Promise} Success response
   */
  reorder: async (columns) => {
    // Convert array of { id, order } to array of columnIds
    const columnIds = columns.map(col => col.id);
    const response = await api.post('/columns/reorder', { columnIds });
    console.log('Reorder columns API response:', response);
    // Backend returns { success: true, data: [...] }
    const data = response.data?.data || response.data || [];
    return Array.isArray(data) ? data : [];
  },
};


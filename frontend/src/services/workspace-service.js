import api from './api';

/**
 * Workspace service
 * Handles all workspace-related API calls
 */

export const workspaceService = {
  /**
   * Get all workspaces for current user
   * @returns {Promise} Array of workspaces
   */
  getAll: async () => {
    const response = await api.get('/workspaces');
    // Backend returns { success: true, data: [...] }
    return response.data?.data || response.data || [];
  },

  /**
   * Get workspace by ID
   * @param {string} id - Workspace ID
   * @returns {Promise} Workspace data
   */
  getById: async (id) => {
    const response = await api.get(`/workspaces/${id}`);
    // Backend returns { success: true, data: {...} }
    return response.data?.data || response.data;
  },

  /**
   * Create new workspace
   * @param {Object} data - { name, description, backgroundImage }
   * @returns {Promise} Created workspace data
   */
  create: async (data) => {
    const response = await api.post('/workspaces', data);
    // Backend returns { success: true, data: {...} }
    return response.data?.data || response.data;
  },

  /**
   * Update workspace
   * @param {string} id - Workspace ID
   * @param {Object} data - { name, description, backgroundImage }
   * @returns {Promise} Updated workspace data
   */
  update: async (id, data) => {
    const response = await api.put(`/workspaces/${id}`, data);
    // Backend returns { success: true, data: {...} }
    return response.data?.data || response.data;
  },

  /**
   * Delete workspace
   * @param {string} id - Workspace ID
   * @returns {Promise} Success response
   */
  delete: async (id) => {
    const response = await api.delete(`/workspaces/${id}`);
    // Backend returns 204 No Content or { success: true }
    return response.data;
  },
};


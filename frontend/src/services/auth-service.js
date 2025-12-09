import api from './api';

/**
 * Authentication service
 * Handles all authentication-related API calls
 */

export const authService = {
  /**
   * Register a new user
   * @param {Object} credentials - { name, email, password }
   * @returns {Promise} User data and token
   */
  register: async (credentials) => {
    const response = await api.post('/auth/register', credentials);
    return response.data;
  },

  /**
   * Login user
   * @param {Object} credentials - { email, password }
   * @returns {Promise} User data and token
   */
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    console.log('Login API response:', response);
    // Backend returns { success: true, data: { user, token } }
    return response.data;
  },

  /**
   * Get current authenticated user
   * @returns {Promise} User data
   */
  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    console.log('GetCurrentUser API response:', response);
    // Backend returns { success: true, data: { user } }
    return response.data;
  },

  /**
   * Update user profile
   * @param {Object} data - { name, avatar }
   * @returns {Promise} Updated user data
   */
  updateProfile: async (data) => {
    const response = await api.put('/auth/profile', data);
    return response.data;
  },

  /**
   * Update user password
   * @param {Object} data - { currentPassword, newPassword }
   * @returns {Promise} Success message
   */
  updatePassword: async (data) => {
    const response = await api.put('/auth/password', data);
    return response.data;
  },
};


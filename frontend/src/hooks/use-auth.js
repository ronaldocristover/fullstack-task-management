import { useState, useEffect } from 'react';
import { storage, STORAGE_KEYS } from '../utils/storage';
import { authService } from '../services';
import toast from 'react-hot-toast';

/**
 * Custom hook for authentication
 * Manages authentication state and provides auth methods
 */
export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Check if user is authenticated by verifying token
   */
  const checkAuth = async () => {
    try {
      const token = storage.get(STORAGE_KEYS.AUTH_TOKEN);
      if (!token) {
        setIsAuthenticated(false);
        setIsLoading(false);
        return;
      }

      // Verify token by fetching current user
      const response = await authService.getCurrentUser();
      // Handle both response formats: { user } or { success: true, data: { user } }
      const user = response.data || response;
      
      console.log('CheckAuth response:', { response, user });
      
      if (!user || !user.id) {
        throw new Error('Invalid user data');
      }
      
      setCurrentUser(user);
      setIsAuthenticated(true);
    } catch (error) {
      console.error('CheckAuth error:', error);
      // Token invalid or expired
      storage.remove(STORAGE_KEYS.AUTH_TOKEN);
      storage.remove(STORAGE_KEYS.USER);
      setIsAuthenticated(false);
      setCurrentUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Login or register user
   * @param {Object} credentials - Login/register credentials
   * @param {string} mode - 'login' or 'register'
   */
  const login = async (credentials, mode = 'login') => {
    try {
      const endpoint = mode === 'login' ? authService.login : authService.register;
      const response = await endpoint(credentials);
      
      // Handle both response formats: { user, token } or { success: true, data: { user, token } }
      const { user, token } = response.data || response;

      console.log('Login response:', { response, user, token, hasData: !!response.data });

      if (!user || !token) {
        throw new Error('Invalid response format from server');
      }

      // Store token and user
      storage.set(STORAGE_KEYS.AUTH_TOKEN, token);
      storage.set(STORAGE_KEYS.USER, user);

      // Update state
      setCurrentUser(user);
      setIsAuthenticated(true);

      toast.success(mode === 'login' ? 'Welcome back!' : 'Account created successfully!');
      return { user, token };
    } catch (error) {
      console.error('Login error:', error);
      const errorMessage = error.response?.data?.error || error.message ||
        (mode === 'login' ? 'Failed to login' : 'Failed to register');
      toast.error(errorMessage);
      throw error;
    }
  };

  /**
   * Logout user
   */
  const logout = () => {
    storage.remove(STORAGE_KEYS.AUTH_TOKEN);
    storage.remove(STORAGE_KEYS.USER);
    storage.remove('current_workspace_id');
    setIsAuthenticated(false);
    setCurrentUser(null);
    toast.success('Logged out successfully');
  };

  // Check auth on mount
  useEffect(() => {
    checkAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    isAuthenticated,
    currentUser,
    isLoading,
    login,
    logout,
    checkAuth,
  };
};


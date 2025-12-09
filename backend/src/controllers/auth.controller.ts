import { Context } from 'hono';
import { AuthService } from '../services/auth.service';
import { successResponse, createdResponse, errorResponse } from '../utils/response';
import { AuthenticatedContext } from '../types';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  register = async (c: Context) => {
    try {
      const validated = c.get('validated');
      const result = await this.authService.register(validated);
      return createdResponse(c, result, 'User registered successfully');
    } catch (error: any) {
      throw error;
    }
  };

  login = async (c: Context) => {
    try {
      const validated = c.get('validated');
      const result = await this.authService.login(validated);
      return successResponse(c, result, 'Login successful');
    } catch (error: any) {
      throw error;
    }
  };

  getCurrentUser = async (c: AuthenticatedContext) => {
    try {
      const user = c.get('user');
      const result = await this.authService.getCurrentUser(user.id);
      return successResponse(c, result);
    } catch (error: any) {
      throw error;
    }
  };

  updateProfile = async (c: AuthenticatedContext) => {
    try {
      const user = c.get('user');
      const validated = c.get('validated');
      const result = await this.authService.updateProfile(user.id, validated);
      return successResponse(c, result, 'Profile updated successfully');
    } catch (error: any) {
      throw error;
    }
  };

  updatePassword = async (c: AuthenticatedContext) => {
    try {
      const user = c.get('user');
      const validated = c.get('validated');
      const result = await this.authService.updatePassword(user.id, validated);
      return successResponse(c, result);
    } catch (error: any) {
      throw error;
    }
  };
}


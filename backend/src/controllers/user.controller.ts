import { Context } from 'hono';
import { UserService } from '../services/user.service';
import { successResponse } from '../utils/response';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  getAllUsers = async (c: Context) => {
    try {
      const users = await this.userService.getAllUsers();
      return successResponse(c, users);
    } catch (error: any) {
      throw error;
    }
  };

  getUserById = async (c: Context) => {
    try {
      const id = c.req.param('id');
      const user = await this.userService.getUserById(id);
      return successResponse(c, user);
    } catch (error: any) {
      throw error;
    }
  };
}


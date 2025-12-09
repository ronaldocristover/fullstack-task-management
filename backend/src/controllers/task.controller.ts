import { Context } from 'hono';
import { TaskService } from '../services/task.service';
import { successResponse, createdResponse, noContentResponse } from '../utils/response';
import { AuthenticatedContext } from '../types';

export class TaskController {
  private taskService: TaskService;

  constructor() {
    this.taskService = new TaskService();
  }

  getTasks = async (c: Context) => {
    try {
      const validated = c.get('validated');
      const tasks = await this.taskService.getTasks(validated);
      return successResponse(c, tasks);
    } catch (error: any) {
      throw error;
    }
  };

  getTaskById = async (c: Context) => {
    try {
      const id = c.req.param('id');
      const task = await this.taskService.getTaskById(id);
      return successResponse(c, task);
    } catch (error: any) {
      throw error;
    }
  };

  createTask = async (c: Context) => {
    try {
      const validated = c.get('validated');
      const task = await this.taskService.createTask(validated);
      return createdResponse(c, task, 'Task created successfully');
    } catch (error: any) {
      throw error;
    }
  };

  updateTask = async (c: Context) => {
    try {
      const id = c.req.param('id');
      const validated = c.get('validated');
      const task = await this.taskService.updateTask(id, validated);
      return successResponse(c, task, 'Task updated successfully');
    } catch (error: any) {
      throw error;
    }
  };

  deleteTask = async (c: Context) => {
    try {
      const id = c.req.param('id');
      await this.taskService.deleteTask(id);
      return noContentResponse(c);
    } catch (error: any) {
      throw error;
    }
  };

  reorderTask = async (c: Context) => {
    try {
      const validated = c.get('validated');
      const task = await this.taskService.reorderTask(
        validated.taskId,
        validated.newColumnId,
        validated.newOrder
      );
      return successResponse(c, task, 'Task reordered successfully');
    } catch (error: any) {
      throw error;
    }
  };

  archiveTask = async (c: Context) => {
    try {
      const id = c.req.param('id');
      const task = await this.taskService.archiveTask(id);
      return successResponse(c, task, 'Task archived successfully');
    } catch (error: any) {
      throw error;
    }
  };

  unarchiveTask = async (c: Context) => {
    try {
      const id = c.req.param('id');
      const task = await this.taskService.unarchiveTask(id);
      return successResponse(c, task, 'Task unarchived successfully');
    } catch (error: any) {
      throw error;
    }
  };
}


import { TaskRepository } from '../repositories/task.repository';
import { ColumnRepository } from '../repositories/column.repository';
import { NotFoundError, ForbiddenError } from '../utils/error';
import { TaskFilters, FormattedTask } from '../types';
import { formatTask } from '../utils/helpers';
import { generateId } from '../config/constants';

export class TaskService {
  private taskRepository: TaskRepository;
  private columnRepository: ColumnRepository;

  constructor() {
    this.taskRepository = new TaskRepository();
    this.columnRepository = new ColumnRepository();
  }

  async getTasks(filters: TaskFilters): Promise<FormattedTask[]> {
    let tasks = await this.taskRepository.findMany(filters);

    // Apply client-side filters
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      tasks = tasks.filter(t =>
        t.title.toLowerCase().includes(searchLower) ||
        t.description?.toLowerCase().includes(searchLower) ||
        t.notes?.toLowerCase().includes(searchLower) ||
        (Array.isArray(t.tags) && (t.tags as string[]).some(tag => tag.toLowerCase().includes(searchLower)))
      );
    }

    if (filters.tag) {
      tasks = tasks.filter(t => Array.isArray(t.tags) && (t.tags as string[]).includes(filters.tag!));
    }

    return tasks.map(formatTask);
  }

  async getTaskById(id: string): Promise<FormattedTask> {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new NotFoundError('Task');
    }
    return formatTask(task);
  }

  async createTask(data: any): Promise<FormattedTask> {
    // Validate column exists and belongs to workspace
    const column = await this.columnRepository.findById(data.columnId);
    if (!column) {
      throw new NotFoundError('Column');
    }
    if (column.workspaceId !== data.workspaceId) {
      throw new ForbiddenError('Column does not belong to workspace');
    }

    // Get max order
    const maxOrder = await this.taskRepository.getMaxOrder(data.columnId);
    
    // Prepare task data
    const taskData = {
      id: generateId('task'),
      title: data.title,
      description: data.description || '',
      columnId: data.columnId,
      workspaceId: data.workspaceId,
      order: maxOrder + 1,
      priority: data.priority || 'Medium',
      tags: Array.isArray(data.tags) ? data.tags : [],
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
      estimatedTime: data.estimatedTime !== null && data.estimatedTime !== undefined
        ? (typeof data.estimatedTime === 'string' ? parseInt(data.estimatedTime, 10) : data.estimatedTime)
        : null,
      actualTime: data.actualTime !== null && data.actualTime !== undefined
        ? (typeof data.actualTime === 'string' ? parseInt(data.actualTime, 10) : data.actualTime)
        : 0,
      subtasks: Array.isArray(data.subtasks) ? data.subtasks : [],
      notes: data.notes || '',
      color: data.color,
      createdAt: data.createdAt ? new Date(data.createdAt) : new Date(),
    };

    const task = await this.taskRepository.create(taskData);
    return formatTask(task);
  }

  async updateTask(id: string, data: any): Promise<FormattedTask> {
    const existingTask = await this.taskRepository.findById(id);
    if (!existingTask) {
      throw new NotFoundError('Task');
    }

    // Prepare update data
    const updateData: any = {};
    if (data.title !== undefined) updateData.title = data.title;
    if (data.description !== undefined) updateData.description = data.description;
    if (data.columnId !== undefined) updateData.columnId = data.columnId;
    if (data.order !== undefined) updateData.order = data.order;
    if (data.priority !== undefined) updateData.priority = data.priority;
    if (data.tags !== undefined) updateData.tags = Array.isArray(data.tags) ? data.tags : [];
    if (data.dueDate !== undefined) updateData.dueDate = data.dueDate ? new Date(data.dueDate) : null;
    if (data.estimatedTime !== undefined) {
      updateData.estimatedTime = data.estimatedTime !== null && data.estimatedTime !== undefined
        ? (typeof data.estimatedTime === 'string' ? parseInt(data.estimatedTime, 10) : data.estimatedTime)
        : null;
    }
    if (data.actualTime !== undefined) {
      updateData.actualTime = typeof data.actualTime === 'string'
        ? parseInt(data.actualTime, 10)
        : data.actualTime;
    }
    if (data.subtasks !== undefined) updateData.subtasks = Array.isArray(data.subtasks) ? data.subtasks : [];
    if (data.notes !== undefined) updateData.notes = data.notes;
    if (data.color !== undefined) updateData.color = data.color;

    const task = await this.taskRepository.update(id, updateData);
    return formatTask(task);
  }

  async deleteTask(id: string): Promise<void> {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new NotFoundError('Task');
    }
    await this.taskRepository.delete(id);
  }

  async reorderTask(taskId: string, newColumnId: string, newOrder: number): Promise<FormattedTask> {
    const task = await this.taskRepository.findById(taskId);
    if (!task) {
      throw new NotFoundError('Task');
    }

    const oldColumnId = task.columnId;

    // Use transaction for atomic updates
    await this.taskRepository.update(taskId, {
      columnId: newColumnId,
      order: newOrder,
    });

    // Reorder tasks in both columns
    await this.taskRepository.reorderTasksInColumn(oldColumnId, taskId);
    await this.taskRepository.reorderTasksInColumn(newColumnId);

    return this.getTaskById(taskId);
  }

  async archiveTask(id: string): Promise<FormattedTask> {
    const task = await this.taskRepository.update(id, {
      archived: true,
      archivedAt: new Date(),
    });
    return formatTask(task);
  }

  async unarchiveTask(id: string): Promise<FormattedTask> {
    const task = await this.taskRepository.update(id, {
      archived: false,
      archivedAt: null,
    });
    return formatTask(task);
  }
}


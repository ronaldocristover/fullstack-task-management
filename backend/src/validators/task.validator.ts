import { z } from 'zod';
import { PRIORITIES } from '../config/constants';

const subtaskSchema = z.object({
  id: z.number(),
  text: z.string(),
  completed: z.boolean(),
});

export const createTaskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(500, 'Title is too long'),
  description: z.string().optional(),
  columnId: z.string().min(1, 'Column ID is required'),
  workspaceId: z.string().min(1, 'Workspace ID is required'),
  priority: z.enum(PRIORITIES).default('Medium'),
  tags: z.array(z.string()).default([]),
  dueDate: z.string().datetime().optional().nullable(),
  estimatedTime: z.union([z.string(), z.number()]).optional().nullable(),
  actualTime: z.union([z.string(), z.number()]).default(0),
  subtasks: z.array(subtaskSchema).default([]),
  notes: z.string().optional(),
  color: z.string().optional().nullable(),
});

export const updateTaskSchema = z.object({
  title: z.string().min(1).max(500).optional(),
  description: z.string().optional(),
  columnId: z.string().optional(),
  order: z.number().optional(),
  priority: z.enum(PRIORITIES).optional(),
  tags: z.array(z.string()).optional(),
  dueDate: z.string().datetime().optional().nullable(),
  estimatedTime: z.union([z.string(), z.number()]).optional().nullable(),
  actualTime: z.union([z.string(), z.number()]).optional(),
  subtasks: z.array(subtaskSchema).optional(),
  notes: z.string().optional(),
  color: z.string().optional().nullable(),
});

export const reorderTaskSchema = z.object({
  taskId: z.string().min(1, 'Task ID is required'),
  newColumnId: z.string().min(1, 'New column ID is required'),
  newOrder: z.number().int().min(0, 'Order must be non-negative'),
});

export const taskFiltersSchema = z.object({
  workspaceId: z.string().min(1, 'Workspace ID is required'),
  archived: z.string().optional(),
  search: z.string().optional(),
  priority: z.string().optional(),
  tag: z.string().optional(),
  status: z.string().optional(),
});


import { z } from 'zod';

export const createColumnSchema = z.object({
  name: z.string().min(1, 'Column name is required').max(255, 'Name is too long'),
  workspaceId: z.string().min(1, 'Workspace ID is required'),
});

export const updateColumnSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  order: z.number().int().min(0).optional(),
});

export const reorderColumnsSchema = z.object({
  columnIds: z.array(z.string()).min(1, 'At least one column ID is required'),
});


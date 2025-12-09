import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { env } from '../config/env';

export const ensureUploadsDir = () => {
  const uploadsDir = join(process.cwd(), env.UPLOADS_DIR);
  if (!existsSync(uploadsDir)) {
    mkdirSync(uploadsDir, { recursive: true });
  }
  return uploadsDir;
};

// generateId moved to constants.ts

export const formatTask = (task: any) => {
  return {
    id: task.id,
    title: task.title,
    description: task.description || '',
    columnId: task.columnId,
    workspaceId: task.workspaceId,
    order: task.order,
    priority: task.priority,
    tags: Array.isArray(task.tags) ? task.tags : [],
    dueDate: task.dueDate ? new Date(task.dueDate).toISOString() : null,
    estimatedTime: task.estimatedTime,
    actualTime: task.actualTime || 0,
    subtasks: Array.isArray(task.subtasks) ? task.subtasks : [],
    notes: task.notes || '',
    color: task.color,
    archived: task.archived === true,
    archivedAt: task.archivedAt ? new Date(task.archivedAt).toISOString() : null,
    createdAt: new Date(task.createdAt).toISOString(),
    updatedAt: new Date(task.updatedAt).toISOString(),
    labels: task.labels ? task.labels.map((tl: any) => ({
      id: tl.label.id,
      name: tl.label.name,
      color: tl.label.color,
    })) : [],
    attachments: task.attachments ? task.attachments.map((att: any) => ({
      id: att.id,
      filename: att.filename,
      filepath: att.filepath,
      fileSize: att.fileSize,
      mimeType: att.mimeType,
      uploadedAt: new Date(att.uploadedAt).toISOString(),
    })) : [],
    assignedUsers: task.assignments ? task.assignments.map((a: any) => ({
      id: a.user.id,
      name: a.user.name,
      email: a.user.email,
      avatar: a.user.avatar,
    })) : [],
  };
};


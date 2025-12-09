import { Task, Label, Attachment, User, Comment } from '@prisma/client';

export interface TaskWithRelations extends Task {
  labels: Array<{
    id: string;
    label: Label;
  }>;
  attachments: Attachment[];
  assignments: Array<{
    id: string;
    user: User;
  }>;
  comments?: Comment[];
}

export interface FormattedTask {
  id: string;
  title: string;
  description: string;
  columnId: string;
  workspaceId: string;
  order: number;
  priority: string;
  tags: string[];
  dueDate: string | null;
  estimatedTime: number | null;
  actualTime: number;
  subtasks: Array<{ id: number; text: string; completed: boolean }>;
  notes: string;
  color: string | null;
  archived: boolean;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
  labels: Array<{
    id: string;
    name: string;
    color: string;
  }>;
  attachments: Array<{
    id: string;
    filename: string;
    filepath: string;
    fileSize: number;
    mimeType: string;
    uploadedAt: string;
  }>;
  assignedUsers: Array<{
    id: string;
    name: string;
    email: string;
    avatar: string | null;
  }>;
}

export interface TaskFilters {
  workspaceId: string;
  archived?: boolean;
  search?: string;
  priority?: string;
  tag?: string;
  status?: string;
}


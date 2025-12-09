import { Workspace } from '@prisma/client';

export interface CreateWorkspaceInput {
  name: string;
  description?: string;
  backgroundImage?: string;
}

export interface UpdateWorkspaceInput {
  name?: string;
  description?: string;
  backgroundImage?: string;
}

export interface WorkspaceResponse extends Omit<Workspace, 'userId'> {
  userId: string;
}


import { WorkspaceRepository } from '../repositories/workspace.repository';
import prisma from '../config/database';
import { NotFoundError, ForbiddenError } from '../utils/error';
import { CreateWorkspaceInput, UpdateWorkspaceInput } from '../types';
import { DEFAULT_COLUMNS, generateId } from '../config/constants';

export class WorkspaceService {
  private workspaceRepository: WorkspaceRepository;

  constructor() {
    this.workspaceRepository = new WorkspaceRepository();
  }

  async getWorkspaces(userId: string) {
    return this.workspaceRepository.findMany(userId);
  }

  async getWorkspaceById(id: string, userId: string) {
    const workspace = await this.workspaceRepository.findById(id);
    if (!workspace) {
      throw new NotFoundError('Workspace');
    }
    if (workspace.userId !== userId) {
      throw new ForbiddenError('You do not have access to this workspace');
    }
    return workspace;
  }

  async createWorkspace(userId: string, input: CreateWorkspaceInput) {
    const id = generateId('workspace');
    
    const workspace = await this.workspaceRepository.create({
      id,
      name: input.name,
      description: input.description || null,
      backgroundImage: input.backgroundImage || null,
      userId,
    });

    // Create default columns
    await prisma.column.createMany({
      data: DEFAULT_COLUMNS.map((col, index) => ({
        id: `${col.name.toLowerCase().replace(' ', '')}-${id}`,
        name: col.name,
        order: index,
        workspaceId: id,
      })),
    });

    return workspace;
  }

  async updateWorkspace(id: string, userId: string, input: UpdateWorkspaceInput) {
    const workspace = await this.workspaceRepository.findById(id);
    if (!workspace) {
      throw new NotFoundError('Workspace');
    }
    if (workspace.userId !== userId) {
      throw new ForbiddenError('You do not have permission to update this workspace');
    }

    return this.workspaceRepository.update(id, {
      name: input.name,
      description: input.description,
      backgroundImage: input.backgroundImage,
    });
  }

  async deleteWorkspace(id: string, userId: string) {
    const workspace = await this.workspaceRepository.findById(id);
    if (!workspace) {
      throw new NotFoundError('Workspace');
    }
    if (workspace.userId !== userId) {
      throw new ForbiddenError('You do not have permission to delete this workspace');
    }

    await this.workspaceRepository.delete(id);
  }
}


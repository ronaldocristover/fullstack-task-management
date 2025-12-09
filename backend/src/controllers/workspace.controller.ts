import { AuthenticatedContext } from '../types';
import { WorkspaceService } from '../services/workspace.service';
import { successResponse, createdResponse, noContentResponse } from '../utils/response';

export class WorkspaceController {
  private workspaceService: WorkspaceService;

  constructor() {
    this.workspaceService = new WorkspaceService();
  }

  getWorkspaces = async (c: AuthenticatedContext) => {
    try {
      const user = c.get('user');
      const workspaces = await this.workspaceService.getWorkspaces(user.id);
      return successResponse(c, workspaces);
    } catch (error: any) {
      throw error;
    }
  };

  getWorkspaceById = async (c: AuthenticatedContext) => {
    try {
      const id = c.req.param('id');
      const user = c.get('user');
      const workspace = await this.workspaceService.getWorkspaceById(id, user.id);
      return successResponse(c, workspace);
    } catch (error: any) {
      throw error;
    }
  };

  createWorkspace = async (c: AuthenticatedContext) => {
    try {
      const user = c.get('user');
      const validated = c.get('validated');
      const workspace = await this.workspaceService.createWorkspace(user.id, validated);
      return createdResponse(c, workspace, 'Workspace created successfully');
    } catch (error: any) {
      throw error;
    }
  };

  updateWorkspace = async (c: AuthenticatedContext) => {
    try {
      const id = c.req.param('id');
      const user = c.get('user');
      const validated = c.get('validated');
      const workspace = await this.workspaceService.updateWorkspace(id, user.id, validated);
      return successResponse(c, workspace, 'Workspace updated successfully');
    } catch (error: any) {
      throw error;
    }
  };

  deleteWorkspace = async (c: AuthenticatedContext) => {
    try {
      const id = c.req.param('id');
      const user = c.get('user');
      await this.workspaceService.deleteWorkspace(id, user.id);
      return noContentResponse(c);
    } catch (error: any) {
      throw error;
    }
  };
}


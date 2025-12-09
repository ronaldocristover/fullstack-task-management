import { Context } from 'hono';
import { ColumnService } from '../services/column.service';
import { successResponse, createdResponse, noContentResponse, errorResponse } from '../utils/response';
import { HTTP_STATUS } from '../config/constants';

export class ColumnController {
  private columnService: ColumnService;

  constructor() {
    this.columnService = new ColumnService();
  }

  getColumns = async (c: Context) => {
    try {
      const workspaceId = c.req.query('workspaceId');
      if (!workspaceId) {
        return errorResponse(c, 'workspaceId is required', HTTP_STATUS.BAD_REQUEST);
      }
      const columns = await this.columnService.getColumns(workspaceId);
      return successResponse(c, columns);
    } catch (error: any) {
      throw error;
    }
  };

  createColumn = async (c: Context) => {
    try {
      const validated = c.get('validated');
      const column = await this.columnService.createColumn(validated.workspaceId, validated.name);
      return createdResponse(c, {
        id: column.id,
        name: column.name,
        order: column.order,
        workspaceId: column.workspaceId,
      });
    } catch (error: any) {
      throw error;
    }
  };

  updateColumn = async (c: Context) => {
    try {
      const id = c.req.param('id');
      const validated = c.get('validated');
      const column = await this.columnService.updateColumn(id, validated);
      return successResponse(c, {
        id: column.id,
        name: column.name,
        order: column.order,
        workspaceId: column.workspaceId,
      });
    } catch (error: any) {
      throw error;
    }
  };

  deleteColumn = async (c: Context) => {
    try {
      const id = c.req.param('id');
      await this.columnService.deleteColumn(id);
      return noContentResponse(c);
    } catch (error: any) {
      throw error;
    }
  };

  reorderColumns = async (c: Context) => {
    try {
      const validated = c.get('validated');
      const columns = await this.columnService.reorderColumns(validated.columnIds);
      return successResponse(c, columns);
    } catch (error: any) {
      throw error;
    }
  };
}


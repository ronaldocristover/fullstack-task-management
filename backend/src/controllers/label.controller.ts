import { Context } from 'hono';
import { LabelService } from '../services/label.service';
import { successResponse, createdResponse, noContentResponse, errorResponse } from '../utils/response';
import { HTTP_STATUS } from '../config/constants';

export class LabelController {
  private labelService: LabelService;

  constructor() {
    this.labelService = new LabelService();
  }

  getLabels = async (c: Context) => {
    try {
      const workspaceId = c.req.query('workspaceId') || null;
      const labels = await this.labelService.getLabels(workspaceId || undefined);
      return successResponse(c, labels);
    } catch (error: any) {
      throw error;
    }
  };

  createLabel = async (c: Context) => {
    try {
      const body = await c.req.json();
      const { name, color, workspaceId } = body;

      if (!name || !color) {
        return errorResponse(c, 'Name and color are required', HTTP_STATUS.BAD_REQUEST);
      }

      const label = await this.labelService.createLabel({
        name,
        color,
        workspaceId: workspaceId || null,
      });

      return createdResponse(c, label, 'Label created successfully');
    } catch (error: any) {
      throw error;
    }
  };

  updateLabel = async (c: Context) => {
    try {
      const id = c.req.param('id');
      const body = await c.req.json();
      const { name, color } = body;

      const label = await this.labelService.updateLabel(id, { name, color });
      return successResponse(c, label, 'Label updated successfully');
    } catch (error: any) {
      throw error;
    }
  };

  deleteLabel = async (c: Context) => {
    try {
      const id = c.req.param('id');
      await this.labelService.deleteLabel(id);
      return noContentResponse(c);
    } catch (error: any) {
      throw error;
    }
  };
}


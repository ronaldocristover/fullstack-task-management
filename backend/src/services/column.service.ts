import { ColumnRepository } from '../repositories/column.repository';
import { NotFoundError, ForbiddenError } from '../utils/error';
import { generateId } from '../config/constants';
import prisma from '../config/database';

export class ColumnService {
  private columnRepository: ColumnRepository;

  constructor() {
    this.columnRepository = new ColumnRepository();
  }

  async getColumns(workspaceId: string) {
    return this.columnRepository.findMany(workspaceId);
  }

  async createColumn(workspaceId: string, name: string) {
    // Verify workspace exists (you might want to add workspace ownership check)
    const maxOrder = await this.columnRepository.getMaxOrder(workspaceId);
    const id = generateId('column');

    return this.columnRepository.create({
      id,
      name,
      workspaceId,
      order: maxOrder + 1,
    });
  }

  async updateColumn(id: string, data: { name?: string; order?: number }) {
    const column = await this.columnRepository.findById(id);
    if (!column) {
      throw new NotFoundError('Column');
    }

    return this.columnRepository.update(id, data);
  }

  async deleteColumn(id: string) {
    const column = await this.columnRepository.findById(id);
    if (!column) {
      throw new NotFoundError('Column');
    }

    // Get all columns in workspace
    const allColumns = await this.columnRepository.findMany(column.workspaceId);
    const firstColumn = allColumns.find(c => c.id !== id);

    if (firstColumn) {
      // Move all tasks to first column
      await prisma.task.updateMany({
        where: { columnId: id },
        data: { columnId: firstColumn.id },
      });
    } else {
      // Delete all tasks if last column
      await prisma.task.deleteMany({
        where: { columnId: id },
      });
    }

    await this.columnRepository.delete(id);
  }

  async reorderColumns(columnIds: string[]) {
    if (columnIds.length === 0) {
      return [];
    }
    
    // Get workspaceId from first column
    const firstColumn = await this.columnRepository.findById(columnIds[0]);
    if (!firstColumn) {
      throw new NotFoundError('Column');
    }
    
    await this.columnRepository.reorder(columnIds);
    
    // Return updated columns
    return this.columnRepository.findMany(firstColumn.workspaceId);
  }
}


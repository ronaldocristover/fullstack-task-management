import prisma from '../config/database';
import { TaskFilters } from '../types';

export class TaskRepository {
  async findMany(filters: TaskFilters) {
    const where: any = {
      workspaceId: filters.workspaceId,
    };

    if (filters.archived === true || filters.archived === 'true') {
      where.archived = true;
    } else if (filters.archived === false || filters.archived === 'false' || !filters.archived) {
      where.archived = false;
    }

    if (filters.status) {
      where.columnId = filters.status;
    }

    if (filters.priority) {
      where.priority = filters.priority;
    }

    return prisma.task.findMany({
      where,
      include: {
        labels: {
          include: {
            label: true,
          },
        },
        attachments: true,
        assignments: {
          include: {
            user: true,
          },
        },
      },
      orderBy: [{ columnId: 'asc' }, { order: 'asc' }],
    });
  }

  async findById(id: string) {
    return prisma.task.findUnique({
      where: { id },
      include: {
        labels: {
          include: {
            label: true,
          },
        },
        attachments: true,
        assignments: {
          include: {
            user: true,
          },
        },
      },
    });
  }

  async create(data: any) {
    return prisma.task.create({
      data,
      include: {
        labels: {
          include: {
            label: true,
          },
        },
        attachments: true,
        assignments: {
          include: {
            user: true,
          },
        },
      },
    });
  }

  async update(id: string, data: any) {
    return prisma.task.update({
      where: { id },
      data,
      include: {
        labels: {
          include: {
            label: true,
          },
        },
        attachments: true,
        assignments: {
          include: {
            user: true,
          },
        },
      },
    });
  }

  async delete(id: string) {
    return prisma.task.delete({
      where: { id },
    });
  }

  async getMaxOrder(columnId: string) {
    const result = await prisma.task.aggregate({
      where: { columnId },
      _max: { order: true },
    });
    return result._max.order ?? -1;
  }

  async reorderTasksInColumn(columnId: string, excludeTaskId?: string) {
    const tasks = await prisma.task.findMany({
      where: {
        columnId,
        archived: false,
        ...(excludeTaskId && { id: { not: excludeTaskId } }),
      },
      orderBy: { order: 'asc' },
      select: { id: true },
    });

    const updates = tasks.map((task, index) =>
      prisma.task.update({
        where: { id: task.id },
        data: { order: index },
      })
    );

    return Promise.all(updates);
  }
}


import prisma from '../config/database';

export class ColumnRepository {
  async findMany(workspaceId: string) {
    return prisma.column.findMany({
      where: { workspaceId },
      orderBy: { order: 'asc' },
      select: {
        id: true,
        name: true,
        order: true,
        workspaceId: true,
      },
    });
  }

  async findById(id: string) {
    return prisma.column.findUnique({
      where: { id },
    });
  }

  async create(data: { id: string; name: string; workspaceId: string; order: number }) {
    return prisma.column.create({
      data,
    });
  }

  async update(id: string, data: { name?: string; order?: number }) {
    return prisma.column.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.column.delete({
      where: { id },
    });
  }

  async getMaxOrder(workspaceId: string) {
    const result = await prisma.column.aggregate({
      where: { workspaceId },
      _max: { order: true },
    });
    return result._max.order ?? -1;
  }

  async reorder(columnIds: string[]) {
    return prisma.$transaction(
      columnIds.map((columnId, index) =>
        prisma.column.update({
          where: { id: columnId },
          data: { order: index },
        })
      )
    );
  }
}


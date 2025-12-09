import prisma from '../config/database';

export class LabelRepository {
  async findMany(workspaceId?: string | null) {
    const where: any = {};
    if (workspaceId !== undefined) {
      where.workspaceId = workspaceId;
    }

    return prisma.label.findMany({
      where,
      orderBy: { name: 'asc' },
    });
  }

  async findById(id: string) {
    return prisma.label.findUnique({
      where: { id },
    });
  }

  async create(data: { id: string; name: string; color: string; workspaceId?: string | null }) {
    return prisma.label.create({
      data,
    });
  }

  async update(id: string, data: { name?: string; color?: string }) {
    return prisma.label.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.label.delete({
      where: { id },
    });
  }
}


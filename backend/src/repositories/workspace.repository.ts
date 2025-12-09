import prisma from '../config/database';

export class WorkspaceRepository {
  async findMany(userId: string) {
    return prisma.workspace.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        description: true,
        backgroundImage: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async findById(id: string) {
    return prisma.workspace.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        description: true,
        backgroundImage: true,
        createdAt: true,
        updatedAt: true,
        userId: true,
      },
    });
  }

  async create(data: { id: string; name: string; description?: string | null; backgroundImage?: string | null; userId: string }) {
    return prisma.workspace.create({
      data,
      select: {
        id: true,
        name: true,
        description: true,
        backgroundImage: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async update(id: string, data: { name?: string; description?: string | null; backgroundImage?: string | null }) {
    return prisma.workspace.update({
      where: { id },
      data,
      select: {
        id: true,
        name: true,
        description: true,
        backgroundImage: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async delete(id: string) {
    return prisma.workspace.delete({
      where: { id },
    });
  }
}


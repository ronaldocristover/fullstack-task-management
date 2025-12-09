import { LabelRepository } from '../repositories/label.repository';
import { NotFoundError } from '../utils/error';
import { generateId } from '../config/constants';

export class LabelService {
  private labelRepository: LabelRepository;

  constructor() {
    this.labelRepository = new LabelRepository();
  }

  async getLabels(workspaceId?: string | null) {
    return this.labelRepository.findMany(workspaceId);
  }

  async getLabelById(id: string) {
    const label = await this.labelRepository.findById(id);
    if (!label) {
      throw new NotFoundError('Label');
    }
    return label;
  }

  async createLabel(data: { name: string; color: string; workspaceId?: string | null }) {
    const id = generateId('label');
    return this.labelRepository.create({
      id,
      name: data.name,
      color: data.color,
      workspaceId: data.workspaceId || null,
    });
  }

  async updateLabel(id: string, data: { name?: string; color?: string }) {
    const label = await this.labelRepository.findById(id);
    if (!label) {
      throw new NotFoundError('Label');
    }
    return this.labelRepository.update(id, data);
  }

  async deleteLabel(id: string) {
    const label = await this.labelRepository.findById(id);
    if (!label) {
      throw new NotFoundError('Label');
    }
    await this.labelRepository.delete(id);
  }
}


import { Plan } from './plan.model';
import { IPlan } from './plan.types';

export const planService = {
  async getAll(): Promise<IPlan[]> {
    return Plan.find({ isActive: true }).sort({ accessLevel: 1 });
  },

  async getById(id: string): Promise<IPlan | null> {
    return Plan.findById(id);
  },

  async create(data: Partial<IPlan>): Promise<IPlan> {
    return Plan.create(data);
  },

  async update(id: string, data: Partial<IPlan>): Promise<IPlan | null> {
    return Plan.findByIdAndUpdate(id, data, { new: true });
  },
};

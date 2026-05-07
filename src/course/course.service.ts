import { Course } from './course.model';
import { ICourse } from './course.types';

export const courseService = {
  async getAll(): Promise<ICourse[]> {
    return Course.find({ isPublished: true }).sort({ createdAt: -1 });
  },

  async getBySlug(slug: string): Promise<ICourse | null> {
    return Course.findOne({ slug, isPublished: true });
  },

  async create(data: Partial<ICourse>): Promise<ICourse> {
    return Course.create(data);
  },

  async update(id: string, data: Partial<ICourse>): Promise<ICourse | null> {
    return Course.findByIdAndUpdate(id, data, { new: true });
  },
};

import { Video } from './video.model';
import { IVideo } from './video.types';

export const videoService = {
  async getAll(): Promise<IVideo[]> {
    return Video.find().sort({ order: 1 });
  },

  async getByCourse(courseId: string): Promise<IVideo[]> {
    return Video.find({ courseId }).sort({ order: 1 });
  },

  async getById(id: string): Promise<IVideo | null> {
    return Video.findById(id);
  },

  async create(data: Partial<IVideo>): Promise<IVideo> {
    return Video.create(data);
  },

  async update(id: string, data: Partial<IVideo>): Promise<IVideo | null> {
    return Video.findByIdAndUpdate(id, data, { new: true });
  },
};

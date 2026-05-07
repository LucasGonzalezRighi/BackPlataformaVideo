import { Document, ObjectId } from 'mongoose';

export interface IVideo extends Document {
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  courseId: ObjectId;
  order: number;
  duration?: string;
  isPreview: boolean;
  requiredAccessLevel: number;
  createdAt: Date;
  updatedAt: Date;
}

import { Document, ObjectId } from 'mongoose';

export interface ICourse extends Document {
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  objectives: string[];
  syllabus: string[];
  duration: string;
  level: string;
  category: string;
  coverImage?: string;
  requiredAccessLevel: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

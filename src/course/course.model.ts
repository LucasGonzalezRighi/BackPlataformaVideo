import { Schema, model } from 'mongoose';
import { ICourse } from './course.types';

const courseSchema = new Schema<ICourse>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    shortDescription: { type: String, required: true },
    objectives: { type: [String], default: [] },
    syllabus: { type: [String], default: [] },
    duration: { type: String, required: true },
    level: { type: String, required: true },
    category: { type: String, required: true },
    coverImage: { type: String },
    requiredAccessLevel: { type: Number, required: true, default: 1 },
    isPublished: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

export const Course = model<ICourse>('Course', courseSchema);

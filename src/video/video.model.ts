import { Schema, model } from 'mongoose';
import { IVideo } from './video.types';

const videoSchema = new Schema<IVideo>(
  {
    title: { type: String, required: true },
    description: { type: String },
    videoUrl: { type: String, required: true },
    thumbnailUrl: { type: String },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    order: { type: Number, required: true, default: 0 },
    duration: { type: String },
    isPreview: { type: Boolean, default: false },
    requiredAccessLevel: { type: Number, required: true, default: 1 },
  },
  {
    timestamps: true,
  }
);

export const Video = model<IVideo>('Video', videoSchema);

import { Schema, model } from 'mongoose';
import { IPlan } from './plan.types';

const planSchema = new Schema<IPlan>(
  {
    name: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    accessLevel: { type: Number, required: true, min: 1, max: 10 },
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

export const Plan = model<IPlan>('Plan', planSchema);

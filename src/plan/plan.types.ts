import { Document } from 'mongoose';

export interface IPlan extends Document {
  name: string;
  description: string;
  price: number;
  accessLevel: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

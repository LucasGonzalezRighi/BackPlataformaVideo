import { Document } from 'mongoose';

export interface ISupplier extends Document {
  name: string;
  contactEmail: string;
  phone?: string;
  address?: string;
  createdAt: Date;
  updatedAt: Date;
}

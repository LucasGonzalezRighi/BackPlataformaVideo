import { Schema, model } from 'mongoose';
import { ISupplier } from './supplier.types';

const supplierSchema = new Schema<ISupplier>(
  {
    name: { type: String, required: true },
    contactEmail: { type: String, required: true },
    phone: { type: String },
    address: { type: String },
  },
  {
    timestamps: true,
  }
);

export const Supplier = model<ISupplier>('Supplier', supplierSchema);

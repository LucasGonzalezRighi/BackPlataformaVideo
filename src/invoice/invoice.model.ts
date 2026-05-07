import { Schema, model } from 'mongoose';
import { IInvoice } from './invoice.types';

const invoiceSchema = new Schema<IInvoice>(
  {
    invoiceNumber: { type: String, required: true, unique: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ['paid', 'pending', 'cancelled'], default: 'pending' },
    userId: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

export const Invoice = model<IInvoice>('Invoice', invoiceSchema);

import { Document } from 'mongoose';

export interface IInvoice extends Document {
  invoiceNumber: string;
  amount: number;
  status: 'paid' | 'pending' | 'cancelled';
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

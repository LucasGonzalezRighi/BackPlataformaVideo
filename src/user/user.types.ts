import { Document, ObjectId } from 'mongoose';

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  name?: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  planId?: ObjectId;
  accessStatus: 'active' | 'inactive' | 'pending' | 'blocked';
  createdAt: Date;
  updatedAt: Date;
}

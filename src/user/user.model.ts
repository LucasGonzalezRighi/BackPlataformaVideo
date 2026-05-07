import { Schema, model } from 'mongoose';
import { IUser } from './user.types';

const userSchema = new Schema<IUser>(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    name: { type: String },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    planId: { type: Schema.Types.ObjectId, ref: 'Plan' },
    accessStatus: { 
      type: String, 
      enum: ['active', 'inactive', 'pending', 'blocked'], 
      default: 'active' 
    },
  },
  {
    timestamps: true,
  }
);

userSchema.pre('save', function(next) {
  if (this.firstName && this.lastName) {
    this.name = `${this.firstName} ${this.lastName}`;
  }
  next();
});

export const User = model<IUser>('User', userSchema);

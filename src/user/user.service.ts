import { User } from './user.model';
import { IUser } from './user.types';

export const getAllUsers = async () => {
  return await User.find();
};

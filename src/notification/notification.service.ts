import { Notification } from './notification.model';

export const getUserNotifications = async (userId: string) => {
  return await Notification.find({ userId });
};

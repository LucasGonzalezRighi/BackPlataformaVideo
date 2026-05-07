import { env } from '../utils/env';

export const dbConfig = {
  mongoUri: env.MONGO_URI,
  nodeEnv: env.NODE_ENV,
};

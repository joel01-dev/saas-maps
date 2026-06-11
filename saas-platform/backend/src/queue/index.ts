import { Queue } from 'bullmq';

export const searchQueue = new Queue('search', {
  connection: { host: process.env.REDIS_HOST || 'localhost', port: 6379 }
});
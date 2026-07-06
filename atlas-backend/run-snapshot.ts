import { getPrisma } from './src/config/db.js';
import { runStartupMetricsSnapshot } from './src/modules/company-profile/snapshot-job.js';
import * as dotenv from 'dotenv';
dotenv.config();

const prisma = getPrisma({ DATABASE_URL: process.env.DATABASE_URL as string });

runStartupMetricsSnapshot(prisma)
  .then(console.log)
  .catch(console.error)
  .finally(() => prisma.$disconnect());

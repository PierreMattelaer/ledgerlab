import { Pool } from 'pg';
import { config } from './config';

export const pool = new Pool({
  connectionString: process.env.TEST_DATABASE_URL || process.env.DATABASE_URL || config.databaseUrl
});

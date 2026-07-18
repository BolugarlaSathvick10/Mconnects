import { neon } from '@neondatabase/serverless';
import { ensureDatabaseSchema } from './schema';
import { seedDefaultUsers } from './seed';

let sqlClient: any = null;
let schemaReady = false;

function getDatabaseUrl() {
  const databaseUrl = process.env.DATABASE_URL || process.env.NEON_DATABASE_URL;

  if (!databaseUrl) {
    throw new Error('DATABASE_URL or NEON_DATABASE_URL is required for the Neon backend.');
  }

  return databaseUrl;
}

export function getDb() {
  if (!sqlClient) {
    sqlClient = neon(getDatabaseUrl());
  }

  return sqlClient;
}

export async function initDatabase() {
  if (schemaReady) {
    return;
  }

  const sql = getDb();
  await ensureDatabaseSchema(sql);
  await seedDefaultUsers(sql);
  schemaReady = true;
}
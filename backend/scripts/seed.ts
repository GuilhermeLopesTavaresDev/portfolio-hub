import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config();

function resolveSeedFile(): string {
  const candidates = [
    path.resolve(process.cwd(), 'src/modules/portfolio_hub/sql/migrations/002_seed.sql'),
    path.resolve(process.cwd(), 'dist/modules/portfolio_hub/sql/migrations/002_seed.sql'),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error('Seed file 002_seed.sql not found in src/ or dist/.');
}

async function runSeed(): Promise<void> {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error('DATABASE_URL environment variable is required.');
  }

  const seedFile = resolveSeedFile();
  const sqlContent = fs.readFileSync(seedFile, 'utf8');
  const pool = new Pool({ connectionString: databaseUrl });

  try {
    console.log(`[seed] Applying ${path.basename(seedFile)}...`);
    await pool.query(sqlContent);
    console.log('[seed] Seed completed successfully.');
  } finally {
    await pool.end();
  }
}

runSeed().catch((err: unknown) => {
  console.error('[seed] Failed:', err);
  process.exit(1);
});

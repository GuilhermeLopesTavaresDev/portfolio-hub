import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config();

function resolveMigrationsDir(): string {
  const srcPath = path.resolve(process.cwd(), 'src/modules/portfolio_hub/sql/migrations');
  if (fs.existsSync(srcPath)) {
    return srcPath;
  }
  const distPath = path.resolve(process.cwd(), 'dist/modules/portfolio_hub/sql/migrations');
  if (fs.existsSync(distPath)) {
    return distPath;
  }
  throw new Error('Migrations directory not found in src/ or dist/.');
}

async function runMigrations(): Promise<void> {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error('DATABASE_URL environment variable is required.');
  }

  const migrationsDir = resolveMigrationsDir();
  const files = fs
    .readdirSync(migrationsDir)
    .filter((file) => file.endsWith('.sql'))
    .sort((a, b) => a.localeCompare(b));

  const pool = new Pool({ connectionString: databaseUrl });

  try {
    for (const file of files) {
      const fullPath = path.join(migrationsDir, file);
      const sqlContent = fs.readFileSync(fullPath, 'utf8');
      console.log(`[migrate] Executing ${file}...`);
      await pool.query(sqlContent);
      console.log(`[migrate] Completed ${file}.`);
    }
  } finally {
    await pool.end();
  }
}

runMigrations().catch((err: unknown) => {
  console.error('[migrate] Failed:', err);
  process.exit(1);
});

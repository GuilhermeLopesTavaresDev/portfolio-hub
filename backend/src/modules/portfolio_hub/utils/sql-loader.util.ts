import fs from 'node:fs';
import path from 'node:path';

const sqlCache = new Map<string, string>();
const srcRoot = path.resolve(__dirname, '../../../');

export function loadSql(relativePathFromSrc: string): string {
  const normalized = relativePathFromSrc.replace(/^\/+/, '');
  const cached = sqlCache.get(normalized);
  if (cached !== undefined) {
    return cached;
  }

  const fullPath = path.resolve(srcRoot, normalized);
  if (!fullPath.startsWith(srcRoot)) {
    throw new Error(`Invalid SQL path outside root: ${relativePathFromSrc}`);
  }

  if (!fs.existsSync(fullPath)) {
    throw new Error(`SQL file not found: ${normalized}`);
  }

  const content = fs.readFileSync(fullPath, 'utf8').trim();
  sqlCache.set(normalized, content);
  return content;
}

export function clearSqlCache(): void {
  sqlCache.clear();
}

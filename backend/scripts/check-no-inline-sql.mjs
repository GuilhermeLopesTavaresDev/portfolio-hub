import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendRoot = path.resolve(__dirname, '..');

const TARGET_DIRS = [
  path.join(backendRoot, 'src'),
  path.join(backendRoot, 'scripts'),
];

const INLINE_SQL_PATTERNS = [
  { name: 'SELECT ... FROM', regex: /\bSELECT\b[\s\S]{1,200}\bFROM\b/i },
  { name: 'INSERT INTO', regex: /\bINSERT\s+INTO\b/i },
  { name: 'UPDATE ... SET', regex: /\bUPDATE\b[\s\S]{1,120}\bSET\b/i },
  { name: 'DELETE FROM', regex: /\bDELETE\s+FROM\b/i },
  { name: 'CREATE TABLE', regex: /\bCREATE\s+TABLE\b/i },
  { name: 'ALTER TABLE', regex: /\bALTER\s+TABLE\b/i },
  { name: 'DROP TABLE', regex: /\bDROP\s+TABLE\b/i },
];

function collectTsFiles(dir, acc = []) {
  if (!fs.existsSync(dir)) {
    return acc;
  }

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectTsFiles(fullPath, acc);
    } else if (entry.isFile() && entry.name.endsWith('.ts')) {
      acc.push(fullPath);
    }
  }
  return acc;
}

const files = TARGET_DIRS.flatMap((dir) => collectTsFiles(dir));
const violations = [];

for (const filePath of files) {
  const content = fs.readFileSync(filePath, 'utf8');
  for (const pattern of INLINE_SQL_PATTERNS) {
    const match = content.match(pattern.regex);
    if (match) {
      const prefix = content.slice(0, match.index ?? 0);
      const line = prefix.split('\n').length;
      violations.push({
        file: path.relative(backendRoot, filePath),
        line,
        rule: pattern.name,
        snippet: match[0].replace(/\s+/g, ' ').slice(0, 80),
      });
    }
  }
}

if (violations.length > 0) {
  console.error('[check-no-inline-sql] Inline SQL detected in TypeScript files:');
  for (const v of violations) {
    console.error(`  - ${v.file}:${v.line} [${v.rule}] -> "${v.snippet}"`);
  }
  process.exit(1);
}

console.log(`[check-no-inline-sql] OK: scanned ${files.length} .ts file(s), 0 inline SQL statements found.`);

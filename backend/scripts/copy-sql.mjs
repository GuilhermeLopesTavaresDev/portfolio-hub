import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendRoot = path.resolve(__dirname, '..');
const srcDir = path.join(backendRoot, 'src');
const distDir = path.join(backendRoot, 'dist');

function copySqlRecursive(currentSrc, currentDist) {
  if (!fs.existsSync(currentSrc)) {
    return 0;
  }

  let copied = 0;
  const entries = fs.readdirSync(currentSrc, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(currentSrc, entry.name);
    const distPath = path.join(currentDist, entry.name);

    if (entry.isDirectory()) {
      copied += copySqlRecursive(srcPath, distPath);
    } else if (entry.isFile() && entry.name.endsWith('.sql')) {
      fs.mkdirSync(path.dirname(distPath), { recursive: true });
      fs.copyFileSync(srcPath, distPath);
      copied += 1;
    }
  }

  return copied;
}

const count = copySqlRecursive(srcDir, distDir);
console.log(`[copy-sql] Copied ${count} .sql file(s) from src/ to dist/.`);

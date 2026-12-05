import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = '/output';

const line =
  'Your grandma\u2019s secret recipe is just butter, salt, and nobody being allowed to taste it before the guests arrive.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
writeFileSync(join(outputDir, 'line.txt'), line + '\n');

const files = ['entry.txt', 'line.txt'];
for (const name of files) {
  const content = readFileSync(join(outputDir, name), 'utf8');
  if (content !== line + '\n') {
    throw new Error(`deterministic output mismatch: ${name}`);
  }
}

try {
  const raw = readFileSync(join(inputDir, 'prompt.txt'), 'utf8');
  if (raw.trim().length > 0) {
    writeFileSync(join(outputDir, 'prompt_copy.txt'), raw.endsWith('\n') ? raw : raw + '\n');
  }
} catch {
  // No input file is present in the deterministic run; the entry line is still produced.
}

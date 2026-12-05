import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = '/output';

const line =
  'Your grandma\u2019s secret recipe is just butter, salt, and nobody being allowed to taste it before the guests arrive.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
writeFileSync(join(outputDir, 'line.txt'), line + '\n');
// rev 5

import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = '/output';

const line =
  'Your grandma\u2019s secret ingredient was MSG all along \u2014 your version \u2018never tastes the same\u2019 because you season yours with nostalgia instead of salt.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
writeFileSync(join(outputDir, 'line.txt'), line + '\n');
// rev 6
// revised in build pass 2: tightened output

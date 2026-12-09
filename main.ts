import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const line = "My Roomba and I have an agreement: it vacuums, I supervise from the couch, and we both pretend the remote hasn't been three feet away since Tuesday.";

writeFileSync(join(output, 'entry.txt'), line, 'utf8');

// A bug-report subject line where the reporter is obviously the one
// at fault. The password was the cat's name. Then, for security,
// somebody renamed the cat.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "BUG: Password manager has forgotten my password ever since I changed it to the cat's name and then, for security, renamed the cat.";

if (line.includes('\n')) throw new Error('the reporter sent more than one line');
if (line.length > 200) throw new Error(`the reporter rambled: ${line.length} characters, gate is 200`);
if (line.length < 40) throw new Error('the reporter was suspiciously brief');
if (!/^BUG:/.test(line)) throw new Error('the subject line forgot it was a bug');
if (line !== line.trim()) throw new Error('the reporter left stray spaces at the edges');
if (!line.endsWith('.')) throw new Error('the reporter never finished the subject line');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`bug line handed in (${line.length}/200 characters):`);
console.log(line);

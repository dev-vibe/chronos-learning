// Reassemble the original ImageGen PNGs. No codec or network access is used.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const masters = fileURLToPath(new URL('./masters/', import.meta.url));
const output = 'tmp/steppe-masters';
const expected = {
  hero: '2d1c824ad8003ac08b7bdb450fd693eeda4cdf9d1f55769d9b8eb9e7149dec60',
  team: '80d8a51da948785cf5f3b1191d7faabae05abfca758ad9361ed083fd942fef53',
  wagon: '3e756ef1ef02a5a8bcec2b259dcb9122c2655c231be6b6026aaf90c5792c2d61',
};
mkdirSync(output, { recursive: true });
for (const [name, digest] of Object.entries(expected)) {
  const filename = name + '.png';
  const parts = readdirSync(masters).filter(file => file.startsWith(filename + '.')).sort();
  const bytes = Buffer.concat(parts.map(file => readFileSync(join(masters, file))));
  if (createHash('sha256').update(bytes).digest('hex') !== digest) throw Error('Incomplete or altered master ' + name);
  writeFileSync(join(output, filename), bytes);
  console.log('Verified', filename, digest);
}

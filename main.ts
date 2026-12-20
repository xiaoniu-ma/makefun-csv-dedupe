// Fastest CSV Dedupe Sprint in Node (entrypoint: node main.ts).
// Header printed once unchanged; exact duplicate data rows removed, first
// occurrence kept in original order; rows compared as whole lines; a single
// trailing empty line ignored; every output line ends with a newline.
// One read, one indexOf scan, one Set lookup per row, one write. No deps.
import { readFileSync } from 'node:fs';

let text = readFileSync(0, 'utf8');
if (text.endsWith('\n\n')) text = text.slice(0, -1); // ignore 1 trailing empty line
const seen = new Set();
const out = [];
let pos = 0;
let header = true;

while (pos < text.length) {
  let end = text.indexOf('\n', pos);
  if (end === -1) end = text.length;
  let line = text.slice(pos, end);
  if (line.endsWith('\r')) line = line.slice(0, -1);
  pos = end + 1;
  if (header) { out.push(line); header = false; continue; }
  if (!seen.has(line)) { seen.add(line); out.push(line); }
}
// An empty line anywhere else (including a second trailing one) is a real
// row and dedupes like any other.
if (out.length) process.stdout.write(out.join('\n') + '\n');

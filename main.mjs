import { readFileSync } from 'node:fs';
const buf = readFileSync(process.argv[2]);
const out = Buffer.allocUnsafe(buf.length);
let o = 0, pendingSpace = false, lineStart = true;
for (let i = 0; i < buf.length; i++) {
  const c = buf[i];
  if (c === 0x20 || c === 0x09) { if (!lineStart) pendingSpace = true; }
  else if (c === 0x0a) { pendingSpace = false; lineStart = true; out[o++] = c; }
  else {
    if (pendingSpace) { out[o++] = 0x20; pendingSpace = false; }
    lineStart = false; out[o++] = c;
  }
}
process.stdout.write(out.subarray(0, o));

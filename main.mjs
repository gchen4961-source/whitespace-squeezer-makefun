import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
let buf, outPath = null;
if (process.argv[2]) { buf = readFileSync(process.argv[2]); }
else {
  const f = readdirSync('/input').find(n => n.endsWith('.in')) || readdirSync('/input')[0];
  buf = readFileSync('/input/' + f);
  outPath = '/output/' + f.replace(/\.in$/, '.out');
}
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
if (outPath) writeFileSync(outPath, out.subarray(0, o));
else process.stdout.write(out.subarray(0, o));

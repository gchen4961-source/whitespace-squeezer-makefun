import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const arg = process.argv[2];
let input: Buffer;
let outputPath: string | null = null;
if (arg) {
  input = readFileSync(arg);
} else {
  const name = readdirSync("/input").find((n) => n.endsWith(".in")) ?? readdirSync("/input")[0];
  input = readFileSync("/input/" + name);
  outputPath = "/output/" + name.replace(/\.in$/, ".out");
}

const out = Buffer.allocUnsafe(input.length);
const len = input.length;
let o = 0;
let pending = false;
let atLineStart = true;
for (let i = 0; i < len; i++) {
  const c = input[i];
  if (c === 32 || c === 9) {
    if (!atLineStart) pending = true;
  } else if (c === 10) {
    pending = false;
    atLineStart = true;
    out[o++] = 10;
  } else {
    if (pending) {
      out[o++] = 32;
      pending = false;
    }
    atLineStart = false;
    out[o++] = c;
  }
}

const result = out.subarray(0, o);
if (outputPath) writeFileSync(outputPath, result);
else process.stdout.write(result);

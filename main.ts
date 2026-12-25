import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3pm, it's me, your mug. i've been empty since standup — honestly, so have you. one refill and we pretend it's morning.";

if (line.length < 1 || line.length > 160) throw new Error("entry out of gate");

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(out + "/entry.txt", line);
console.log(line.length, line);

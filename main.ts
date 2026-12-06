import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Out of office indefinitely. Not on leave, not at lunch — out, and out of patience. Ticket #10,000, 'make it pop but quieter,' demoted me to mute. Declined.";

const len = [...LINE].length;
if (len < 1 || len > 160) throw new Error(`line must be 1..160 code points, got ${len}`);
if (LINE.includes("\n") || LINE.includes("\r")) throw new Error("line must not contain newlines");
if (LINE.trim() === "") throw new Error("line must not be whitespace-only");

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");

console.log(LINE);
console.log(`length: ${len}`);

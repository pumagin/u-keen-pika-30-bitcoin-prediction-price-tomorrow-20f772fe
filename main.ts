import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = process.cwd();
const env = process.env.MAKEFUN_OUTPUT_DIR;
const OUT = !env ? join(ROOT, "out") : isAbsolute(env) ? env : resolve(ROOT, env);

const ENTRY =
  "Bitcoin closes 6 December at $55,000. Today's 11% plunge to $50,855 was panic over the NSA post-quantum warning, not a break in Bitcoin's cryptography — that threat is years away. Buyers defend $52,000, but $55,800 caps the bounce. Wrong if $50,000 breaks: then $48,000.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-280 gate`);
}
mkdirSync(OUT, { recursive: true });
for (const child of readdirSync(OUT)) rmSync(join(OUT, child), { recursive: true, force: true });
writeFileSync(join(OUT, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(OUT, "entry.txt")}`);

// The Router's Alibi — main.ts
// Writes one funny line, spoken as the WiFi router's excuse for dropping
// the connection at the worst possible moment, to /output/entry.txt.
// Gate: UTF-8 text, 1 to 140 characters, not only whitespace.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I dropped you mid-sentence — your boss was about to say 'quick question' and even I knew that was a lie.";

function resolveOutputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  return "/output";
}

function clearChildren(dir: string): void {
  // Never remove the output directory itself: the grader mounts it as a
  // bind mount, and removing it throws EBUSY. Clear only its children.
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function validate(text: string): void {
  // Gate guard: 1-140 chars, UTF-8, not only whitespace, single line.
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry is ${text.length} chars, must be 1-140`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  clearChildren(outDir);
  const text = LINE.trim();
  validate(text);
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();

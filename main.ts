// Loading screen tip for real life: one sentence, at most 25 words.
import { mkdirSync, writeFileSync } from "node:fs";

// Tightened after a first run: 22 words buried the punchline, so the
// setup is now six words and "Morse code" lands as the final beat.
const tip =
  "Tip: Replace the smoke-alarm battery today; tonight it will chirp its low-battery warning in Morse code.";

// Self-check the gate before writing: one sentence, <=25 words, <=160 chars.
const words = tip.split(/\s+/).length;
if (words > 25 || tip.length > 160 || !tip.endsWith(".")) {
  throw new Error(`tip out of spec: ${words} words, ${tip.length} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, tip + "\n", "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", tip + "\n", "utf8");
}
console.log(tip);

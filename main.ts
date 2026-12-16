import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sharpened draft: concrete escalation (third night this week) plus the
// family-group-chat sting ("act casual") beats a generic smart-home joke.
const line =
  "In 2030, my smart fridge texts Mom before I do: 'He's on his third 2 a.m. stress-cheese this week. Call him, act casual.'";

if (line.length < 1 || line.length > 160) {
  throw new Error(`Line must be 1-160 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Line must be a single line with no newline characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);

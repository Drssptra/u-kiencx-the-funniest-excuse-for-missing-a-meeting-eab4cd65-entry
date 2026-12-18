import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, I clicked dismiss on the reminder with such confidence my brain genuinely thought I'd attended.";

const words = line.trim().split(/\s+/);
if (words.length === 0 || words.length > 20) throw new Error(`Word count must be 1-20, got ${words.length}: ${line}`);
if (!/^[^.!?]+[.!?]$/.test(line.trim())) throw new Error("Must be a single sentence");
if (line.length < 1 || line.length > 150) throw new Error("Length must be 1-150 characters");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);

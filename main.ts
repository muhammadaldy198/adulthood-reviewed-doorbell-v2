import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const review =
  "One star: an unexpected doorbell makes me kill the lights, freeze on my own sofa, and whisper 'don't answer' to nobody.";

// Gate guard: one line, at most 25 words and 160 characters.
if (review.includes("\n") || review.split(/\s+/).length > 25 || review.length > 160) {
  throw new Error("review breaks the bounty format");
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, review, "utf8");

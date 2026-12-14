import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — I was ready early, which gave me time to spill coffee on the only shirt that made me look employable.";

// Gate: UTF-8 text, 1-140 characters, one line, not only whitespace.
const chars = [...excuse].length;
if (chars < 1 || chars > 140 || excuse.trim().length === 0 || /[\r\n]/.test(excuse)) {
  console.error(`Invalid excuse: ${chars} characters, must be one non-blank line of 1-140.`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);

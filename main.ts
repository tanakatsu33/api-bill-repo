import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: frames an expensive, thorough-sounding test that found "zero bugs".
const SETUP =
  "I burned the month's budget stress-testing one button: 40,000 clicks, zero bugs, one discovery.";

// Punchline: the button was 'Retry Payment', so every click spent real money.
const PUNCHLINE = "The button was 'Retry Payment'.";

// Joined with a single space; must stay byte-identical to the original one-liner.
const ENTRY = `${SETUP} ${PUNCHLINE}`;

const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry must not be empty or whitespace-only.");
  }
  const length = [...text].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `Entry length ${length} is outside the allowed range ${MIN_LENGTH}-${MAX_LENGTH}.`
    );
  }
  if (/[\r\n\u2028\u2029]/.test(text)) {
    throw new Error("Entry must be a single line.");
  }
}

function main(): void {
  validate(ENTRY);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const outPath = join(outputDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`Wrote ${[...ENTRY].length} characters to ${outPath}`);
}

try {
  main();
} catch (err) {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
}

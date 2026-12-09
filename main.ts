// Wi-Fi Password Punchline Sprint — entry program.
// Writes one single-line joke about Wi-Fi passwords to /output/entry.txt.
// Gate: UTF-8 text, 1-140 characters, not only whitespace.
// The joke is written exactly as-is, with no trailing newline, so the
// byte count the gate sees is exactly the joke's own character count.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I reset the router and now nobody knows the password — including the router, which keeps asking itself to log in.";

// Guard: refuse to write anything the gate would reject, so a bad
// edit to the joke can never silently ship an invalid entry.
const charCount = [...JOKE].length;
if (charCount === 0 || charCount > 140 || JOKE.trim().length === 0) {
  console.error(`Refusing to write: joke is ${charCount} characters (must be 1-140).`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${charCount} characters to /output/entry.txt`);

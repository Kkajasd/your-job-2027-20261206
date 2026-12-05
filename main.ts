// Your Job in 2027: The Sharpest Line — make.fun entry.
// Writes a single prediction/roast about what AI does to a specific
// job by 2027 to /output/entry.txt. Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 2027, AI will read every résumé, and recruiters will finally have time to do what they always did: hire the boss's nephew.";

// The bounty caps the line at 140 characters; enforce it here so a
// future edit to LINE can never silently produce an invalid entry.
const MAX_CHARS = 140;

if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line is ${LINE.length} chars, exceeds ${MAX_CHARS}-char limit`,
  );
}

const content = LINE.trim();
if (content.includes("\n")) {
  throw new Error("entry must be a single line");
}

// Joke mechanics: the line names a specific job (recruiter) and a
// specific thing AI takes over (reading every résumé), then lands the
// twist on the one part of hiring no model can automate — nepotism.
// The recruiter's "freed-up time" goes to what they always did anyway:
// hiring the boss's nephew. One beat, no setup, no second joke.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", content, "utf8");

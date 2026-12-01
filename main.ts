// Funniest Robot Vacuum Dating Bio — v3.
//
// v1 ate a sock (41,08% in round 1) and v2 denied ghosting, then confessed
// to spinning in a corner before slinking back to its dock (64,24% in
// round 2, rank 59). Both angles are spent, so v3 opens with the oldest
// dating-app lie of all — the height — and lets the machine tell it:
// six-two in the bio, three inches tall on the floor. The middle beat
// stacks two more machine truths (eating dirt, wedging under couches)
// and the closer is a self-own in dating language: short, round, and
// low-maintenance. One line, 153 characters, inside the 1-to-160 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Each beat is one breath of the bio, kept separate so the joke's rhythm
// stays visible: the lie, the machine truth, the self-own.
const BEATS: ReadonlyArray<{ label: string; text: string }> = [
  { label: "height lie", text: `6'2" in my bio, 3 inches tall in real life.` },
  {
    label: "machine truth",
    text: "I eat dirt, wedge myself under couches, and always come home.",
  },
  { label: "self-own", text: "Swipe right: short, round, and low-maintenance." },
];

function compose(beats: ReadonlyArray<{ text: string }>): string {
  return beats.map((beat) => beat.text).join(" ");
}

function lengthInChars(text: string): number {
  return Array.from(text).length;
}

// The gate reads $MAKEFUN_OUTPUT_DIR/entry.txt: UTF-8, one line, 1 to 160
// characters. Fail here, loudly, rather than shipping a line the gate
// would score zero.
function validateEntry(text: string): void {
  const size = lengthInChars(text);
  if (size < 1 || size > 160) {
    throw new Error(`bio is ${size} characters, the gate wants 1-160`);
  }
  if (text.includes("\n")) {
    throw new Error("bio must be a single line");
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error("bio must not start or end with whitespace");
  }
  if (text.includes("  ")) {
    throw new Error("bio must not contain double spaces");
  }
}

function resolveOutputDir(): string {
  const here = fileURLToPath(new URL(".", import.meta.url));
  return process.env.MAKEFUN_OUTPUT_DIR ?? resolve(here, "output");
}

const bio = compose(BEATS);
validateEntry(bio);

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bio, { encoding: "utf8" });
console.log(`wrote entry.txt (${lengthInChars(bio)} chars): ${bio}`);

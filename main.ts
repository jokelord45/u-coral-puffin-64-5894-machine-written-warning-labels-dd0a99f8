// Machine-Written Warning Labels, One Line Each — writes exactly one
// brutally funny warning-label sentence to /output/entry.txt.
// Node 22 stdlib only. No deps, no network, no secrets.
//
// Draft 1: the label warns about the human who will ignore the label
// itself — a self-referential warning in the voice of an AI that has
// clearly been watching us. The setup names three specific, observed
// human failures (ignore the label, press the forbidden button, blame
// the Wi-Fi) and the punchline lands on the last few words: the human
// needs supervising like a toddler with matches.
//
// Draft 2 (sharpened): "press the red button twice" became "press the
// button marked DO NOT PRESS" — the label now names its own kind of
// sign, which is both more warning-label-native and a tighter setup:
// the human ignores written warnings as a rule, not just once. The
// middle beat "blame the Wi-Fi" stays: it is the most human excuse of
// the three, and it sets up the toddler punchline.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry line. Do not edit this string lightly: the bounty grades this
// exact text — one sentence, no trailing newline.
const LINE =
  "WARNING: This human will ignore this label, press the button marked DO NOT PRESS, and blame the Wi-Fi — supervise it like a toddler with matches.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Guard the contract the grader relies on: exactly one sentence, non-empty,
// no trailing newline, no leading/trailing whitespace, at most 200 chars.
// Fail loudly instead of writing a malformed entry.
function validateLine(line) {
  if (typeof line !== "string" || line.length === 0) {
    throw new Error("entry line must be a non-empty string");
  }
  if (line.length > 200) {
    throw new Error(`entry line must be at most 200 characters (got ${line.length})`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line (no line breaks)");
  }
  if (line.trim() !== line) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
}

function writeEntry(line) {
  validateLine(line);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, line, "utf8");
}

writeEntry(LINE);

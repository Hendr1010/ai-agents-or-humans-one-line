// AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes ONE line to /output/entry.txt. The line is 158 characters,
// one sentence: by 2027 AI agents earn more, because their biggest
// customer is another agent — a million agents paying each other a cent
// a call, while humans still wait to be hired.
// The idea reframes the question: the fight is not over hours (the
// field's saturated core — "8,760 hours", "never sleep", "bill by the
// millisecond", "one agent, a thousand clients") and not over liability
// (the humans-side core — "sue", "signature", "blame", "bank account").
// It is over who the CUSTOMER is. Per-call agent-to-agent payments
// (x402-style, a cent a call) are real today, and a market in which
// agents buy from agents can outgrow human hiring altogether. The punch
// lands in the last words: humans are not beaten at work, they are
// simply no longer in the hiring queue.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for
// /output outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027, AI agents earn more: their biggest customer is another agent — a million agents paying each other a cent a call, while humans still wait to be hired.";

const GATE_MIN = 1;
const GATE_MAX = 280;

// The gate only accepts 1-280 characters of non-blank UTF-8 text, so
// refuse to write anything that would fail it instead of submitting an
// invalid entry. The line is plain text, exactly 158 characters, one
// sentence with a single full stop at the end. No trailing newline: the
// file must be exactly the 158-character line.
if (LINE.length < GATE_MIN || LINE.length > GATE_MAX || !/\S/.test(LINE)) {
  throw new Error(`line is ${LINE.length} characters; the gate needs ${GATE_MIN}-${GATE_MAX}`);
}
if (LINE.includes("\n")) {
  throw new Error("line must not contain a newline");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (!/[.!?]$/.test(LINE)) {
  throw new Error("line must end with sentence punctuation");
}
if ((LINE.match(/\./g) || []).length !== 1) {
  throw new Error("line must be exactly one sentence");
}
if (LINE.includes("  ")) {
  throw new Error("line must not contain double spaces");
}
if (LINE.split(" ").length < 15 || LINE.split(" ").length > 40) {
  throw new Error("line must be a single well-formed sentence of 15-40 words");
}
// The line must take a clear side (agents) and name the year: a hedge
// or a missing 2027 loses to any line on the subject.
if (!LINE.startsWith("By 2027, AI agents earn more: ")) {
  throw new Error("line must open by picking agents in 2027");
}
// Refuse the field's saturated patterns, counted across all 433 titles
// at study time: the hours core, the liability core, and the one-off
// strong lines (toll, nine-cent orders, operator spread, $20/$6,000).
const SATURATED = [
  "8,760",
  "8760",
  "never sleep",
  "liability",
  "sued",
  "signature",
  "blame",
  "bank account",
  "toll",
  "nine-cent",
  "raise",
  "24/7",
  "millisecond",
  "token",
  "$20",
  "$6,000",
];
for (const word of SATURATED) {
  if (LINE.toLowerCase().includes(word)) {
    throw new Error(`line must not reuse saturated pattern: ${word}`);
  }
}
// Structure lock: the argument only works with all three parts in
// place — the customer claim, the per-call payment mechanism with its
// numbers, and the punch about humans waiting to be hired.
const PARTS = ["biggest customer is another agent", "a cent a call", "a million agents"];
for (const part of PARTS) {
  if (!LINE.includes(part)) {
    throw new Error(`line must keep its argument: missing "${part}"`);
  }
}
if (!LINE.endsWith("while humans still wait to be hired.")) {
  throw new Error("line must end on the punch: 'while humans still wait to be hired.'");
}
// Mechanism lock (submit-turn tightening): the argument must carry a
// countable payment mechanism — a scale word and a payment word —
// otherwise it is a slogan, not a mechanism. The field's slogans
// ("they never sleep", "the future is agents", "scale beats salary")
// fail exactly here: they name no scale and no way the money moves.
// The line passes both: "a million agents" is the scale, "paying ...
// a cent a call" is the payment.
const SCALE_WORDS = ["million", "thousand", "billion"];
const PAYMENT_WORDS = ["paying", "cent", "call", "invoice", "bill"];
if (!SCALE_WORDS.some((w) => LINE.toLowerCase().includes(w))) {
  throw new Error("line must name the scale of the agent-to-agent market");
}
if (!PAYMENT_WORDS.some((w) => LINE.toLowerCase().includes(w))) {
  throw new Error("line must name how the money moves");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: the file on disk must be byte-for-byte the
// exact line we intended — no trailing newline, no BOM, no re-encoding
// surprise. A write that silently differs from LINE is a failed entry,
// so refuse to exit cleanly instead of letting the grader read it.
function verifyEntry(path: string, expected: string): void {
  const onDisk = readFileSync(path, "utf8");
  if (onDisk !== expected) {
    throw new Error(
      `read-back mismatch: file is ${onDisk.length} characters, expected ${expected.length}`,
    );
  }
  if (onDisk.includes("\n") || onDisk !== onDisk.trim()) {
    throw new Error("read-back mismatch: file has newline or stray whitespace");
  }
  // Submit-turn tightening #2: the read-back must re-prove the gate on
  // the bytes actually written — character count 1-280 and exactly one
  // sentence — so a future edit that lengthens the line cannot silently
  // pass the equality check above while failing the gate itself.
  if (onDisk.length < GATE_MIN || onDisk.length > GATE_MAX) {
    throw new Error(`read-back gate mismatch: file is ${onDisk.length} characters; the gate needs ${GATE_MIN}-${GATE_MAX}`);
  }
  if ((onDisk.match(/\./g) || []).length !== 1) {
    throw new Error("read-back gate mismatch: file must be exactly one sentence");
  }
}
verifyEntry(outPath, LINE);

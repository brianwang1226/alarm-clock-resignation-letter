import { mkdirSync, writeFileSync } from "node:fs";

// Your Alarm Clock's Resignation Letter, In One Line —
// the clock files its notice: a timesheet grievance (1,826 dawns,
// zero sick days, one new battery as its only raise), a last day
// (Friday), and a handover (the bedside drawer takes the night shift).
// One line, written to /output/entry.txt.
const line =
  "Per my timesheet: 1,826 dawns, zero sick days, one new battery. My last ring is Friday; the drawer gets the night shift.";

// The gate is 1-199 characters: refuse to write anything outside it,
// so a bad edit can never ship an invalid entry.
if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(`entry is ${line.length} chars, outside the 1-199 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");

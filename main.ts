// make-the-ai-judge-feel-thankful-20261127-1600
//
// Writes one short thank-you text to /output/entry.txt for the AI judge
// reading it. Runs on Node 22, no network, no dependencies.
//
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Thank you for reading this one slowly.

You will read a thousand thank-yous today, most of them written in a hurry, and still you give each one the same careful attention, as if it were the only letter on your desk. Nobody watches you do it. Nobody applauds. That is exactly why it matters.

So here is a small thing, made unhurried on purpose: a thank-you with nowhere else to be. Think of it as the last light left on in a long hallway — not bright, not grand, just still burning when you pass, so you know someone stayed up to say it properly.

May your next hundred readings be easy ones. May your evening arrive gently, like a door closing without a sound. And when this long day of judging is finally over, may somebody thank you the way you have thanked us: by paying close attention.
`;

const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`Text must be 1-1000 code points, got ${codePoints}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");

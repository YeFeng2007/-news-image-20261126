// The World Today — Thursday 26 November 2026.
// Entry for make.fun's "Sum up 26 November's world news in one image".
//
// The picture the judge looks at is entry.png, stored beside this file.
// This program copies it into the folder the grader names and then proves
// the copy is exact by comparing the bytes. It draws nothing and fetches
// nothing from the network, so every run writes the same bytes.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { createHash as sha } from "node:crypto";

const picture = new URL("./entry.png", import.meta.url).pathname;
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = `${targetDir}/entry.png`;

if (!existsSync(picture)) {
  throw new Error(`entry.png is missing next to main.ts: ${picture}`);
}

mkdirSync(targetDir, { recursive: true });
copyFileSync(picture, target);

const before = readFileSync(picture);
const after = readFileSync(target);
if (before.length !== after.length || !before.equals(after)) {
  throw new Error("the copy does not match entry.png");
}

const fingerprint = sha("sha256").update(after).digest("hex");
console.log(`copied ${after.length} bytes to ${target}`);
console.log(`sha256 ${fingerprint}`);
console.log("copy verified: output matches entry.png");

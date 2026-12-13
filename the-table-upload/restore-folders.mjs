// The files in this repository were uploaded through GitHub's web uploader, which can't take folders
// in Safari. Each file's folder path is written into its name with "__" (src__app__page.tsx = src/app/page.tsx).
// This script moves them back into their folders before the build. It does nothing once they're in place.
import { mkdirSync, readdirSync, renameSync } from "node:fs";
import { dirname, join } from "node:path";

let moved = 0;
for (const name of readdirSync(".")) {
  if (!name.includes("__")) continue;
  const target = join(...name.split("__"));
  mkdirSync(dirname(target), { recursive: true });
  renameSync(name, target);
  moved++;
}
if (moved) console.log(`Restored ${moved} files into their folders.`);

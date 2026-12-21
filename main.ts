/**
 * THE NINTH BELL — build/check entry point (Node.js 22.18+).
 *
 * The game itself is a single self-contained file at game/index.html:
 * no build step, no dependencies, no network requests, no assets.
 * Running this file validates the entry (game present, screenshots
 * present, no external references) and copies the playable game to
 * out/ so it can be opened or served as static files.
 *
 *   node main.ts
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const gameFile: string = join(root, "game", "index.html");
const shotsDir: string = join(root, "screenshots");
const outDir: string = join(root, "out");

function fail(message: string): never {
  console.error("✗ " + message);
  process.exit(1);
}

if (!existsSync(gameFile)) fail("game/index.html is missing");

const html: string = readFileSync(gameFile, "utf8");
const external: string[] = [
  ...html.matchAll(/(?:src|href)\s*=\s*["'](https?:)?\/\//g),
].map((m) => m[0]);
if (external.length > 0) {
  fail("game must play offline, but it references external resources: " + external.join(", "));
}
for (const marker of ["THE NINTH", "requestAnimationFrame", "AudioContext"]) {
  if (!html.includes(marker)) fail("game/index.html looks incomplete (missing " + marker + ")");
}

const screenshots: string[] = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort()
  : [];
if (screenshots.length < 3 || screenshots.length > 4) {
  fail("expected 3 or 4 screenshots under screenshots/, found " + screenshots.length);
}

mkdirSync(outDir, { recursive: true });
cpSync(join(root, "game"), outDir, { recursive: true });

const kb: number = Math.round(statSync(gameFile).size / 1024);
console.log("THE NINTH BELL — entry check passed");
console.log("  game/index.html   " + kb + " KB, single file, offline, no external references");
console.log("  screenshots       " + screenshots.join(", "));
console.log("  playable copy     out/index.html  (open it in a desktop browser)");
console.log("  controls          WASD + mouse, Shift run, E take/open, F torch, P pause");

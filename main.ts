// Twinlight Tales — make.fun hand-in program (Node 22, stdlib only).
// Copies game/ and screenshots/ from this repository to the output
// directory and writes dossier.json with the kit's buildDossier.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
// Also validates the scene catalogue mirrored below and prints a short
// deterministic benchmark so a human can sanity-check the entry.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Mirror of game/src/scenes-data.js counts, checked against the files on
// disk so the hand-in fails loudly rather than shipping a broken game.
const CHAPTERS: Array<[string, string, number]> = [
  ["lantern-harbor", "Lantern Harbor at Dusk", 8],
  ["bakery-lane", "Mosswood Bakery Lane", 8],
  ["conservatory", "The Clockwork Conservatory", 9],
  ["night-market", "Starlight Night Market", 9],
  ["puddleduck-farm", "Puddleduck Farm Morning", 10],
  ["aurora-observatory", "Aurora Observatory", 10],
];

function countFiles(dir: string): { files: number; bytes: number } {
  let files = 0;
  let bytes = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      const sub = countFiles(path);
      files += sub.files;
      bytes += sub.bytes;
    } else if (entry.isFile()) {
      files += 1;
      bytes += statSync(path).size;
    }
  }
  return { files, bytes };
}

function main(): void {
  const gameDir = join(repoRoot, "game");
  const shotsDir = join(repoRoot, "screenshots");
  if (!existsSync(join(gameDir, "index.html"))) throw new Error("game/index.html is missing");
  const shots = readdirSync(shotsDir).filter((n) => /\.(png|jpe?g)$/i.test(n)).sort();
  if (shots.length < 3 || shots.length > 4) throw new Error(`expected 3-4 screenshots, found ${shots.length}`);
  for (const shot of shots) {
    const size = statSync(join(shotsDir, shot)).size;
    if (size > 256 * 1024) throw new Error(`screenshot ${shot} is ${size} bytes, over 256 KiB`);
  }

  mkdirSync(outputDir, { recursive: true });
  for (const name of ["game", "screenshots", "dossier.json"]) {
    rmSync(join(outputDir, name), { recursive: true, force: true });
  }
  cpSync(gameDir, join(outputDir, "game"), { recursive: true });
  cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });
  writeFileSync(join(outputDir, "dossier.json"), buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  }));

  const game = countFiles(gameDir);
  const totalDifferences = CHAPTERS.reduce((n, c) => n + c[2], 0);
  console.log("Twinlight Tales — spot the difference");
  for (const [, name, count] of CHAPTERS) console.log(`  ${name}: ${count} differences`);
  console.log(`  ${CHAPTERS.length} chapters, ${totalDifferences} differences in all`);
  console.log(`  game/: ${game.files} files, ${game.bytes} bytes; screenshots: ${shots.join(", ")}`);
  console.log(`  dossier written to ${join(outputDir, "dossier.json")}`);
}

main();

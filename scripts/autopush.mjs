// Pushes every saved change to GitHub.
// Start it with: npm run autopush
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const everyMs = 5000;

const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();

function sync(firstRun) {
  try {
    git("add", "-A");
    if (!git("status", "--porcelain")) {
      if (firstRun) console.log("[autopush] nothing new to push");
      return;
    }
    const stamp = new Date().toISOString().replace("T", " ").slice(0, 19);
    git("commit", "-m", `Update ${stamp}`);
    git("push", "origin", "HEAD");
    console.log(`[autopush] pushed ${stamp}`);
  } catch (error) {
    const detail = error.stderr ? error.stderr.toString().trim() : error.message;
    console.error(`[autopush] could not push: ${detail}`);
  }
}

console.log("[autopush] on. Every saved change is pushed within a few seconds. Ctrl+C stops it.");
sync(true);
setInterval(() => sync(false), everyMs);

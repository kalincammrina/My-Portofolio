// Watches the project and pushes every saved change to GitHub.
// Start it with: npm run autopush
import { watch } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const watched = ["src", "public", "scripts", "index.html", "package.json", "vite.config.ts", "tsconfig.json"].map(
  (entry) => join(root, entry),
);

const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();

let timer = null;
let busy = false;
let pending = false;

function sync(reason) {
  if (busy) {
    pending = true;
    return;
  }
  busy = true;
  try {
    git("add", "-A");
    if (!git("status", "--porcelain")) {
      console.log(`[autopush] no file changes (${reason})`);
      return;
    }
    const stamp = new Date().toISOString().replace("T", " ").slice(0, 19);
    git("commit", "-m", `Update ${stamp}`);
    git("push", "origin", "HEAD");
    console.log(`[autopush] pushed ${stamp}`);
  } catch (error) {
    const detail = error.stderr ? error.stderr.toString().trim() : error.message;
    console.error(`[autopush] could not push: ${detail}`);
  } finally {
    busy = false;
    if (pending) {
      pending = false;
      queue("changes made while pushing");
    }
  }
}

function queue(reason) {
  clearTimeout(timer);
  // wait for a burst of saves to settle before committing
  timer = setTimeout(() => sync(reason), 3000);
}

console.log("[autopush] watching for saved changes. Press Ctrl+C to stop.");
sync("startup");

for (const target of watched) {
  try {
    watch(target, { recursive: true }, (_event, file) => queue(file ?? "saved file"));
  } catch (error) {
    console.warn(`[autopush] cannot watch ${target}: ${error.message}`);
  }
}

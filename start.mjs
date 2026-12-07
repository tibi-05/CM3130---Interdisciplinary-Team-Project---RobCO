// Runs the whole site with one command: install, set up the database, build, start, open the browser.
// Windows users double-click start.bat; everyone else runs `node start.mjs`.
// Pass --no-open to leave the browser closed.
import { spawn, spawnSync } from "node:child_process";
import { copyFileSync, existsSync } from "node:fs";
import { createServer } from "node:net";

process.chdir(import.meta.dirname);

function fail(message) {
  console.error(`\nSTOPPED: ${message}\nSee "If something goes wrong" in README.md.`);
  process.exit(1);
}

const ok = (command) => spawnSync(command, { stdio: "inherit", shell: true }).status === 0;
const step = (n, text) => console.log(`\n=== Step ${n} of 4: ${text} ===`);

const [major, minor] = process.versions.node.split(".").map(Number);
if (major < 22 || (major === 22 && minor < 12))
  fail(`Node.js ${process.versions.node} is too old. Install the "LTS" version from https://nodejs.org and try again.`);

step(1, "downloading what the site needs (a few minutes the first time, needs internet)");
// npm writes this file only when an install finishes, so an interrupted one is repeated.
if (existsSync("node_modules/.package-lock.json")) console.log("Already done.");
else if (!ok("npm ci --no-audit --no-fund") && !ok("npm install --no-audit --no-fund")) fail("the download did not finish. Check your internet connection and try again.");

step(2, "preparing the database with demo data");
if (!existsSync(".env")) copyFileSync(".env.example", ".env");
if (!ok("npm run db:update")) fail("the database could not be prepared. If the site is already open in another window, close that window first.");

step(3, "building the site (about a minute)");
if (!ok("npm run build")) fail("the site could not be built. Check your internet connection and try again.");

// First free port from 3000, so something else using 3000 isn't a problem.
const isFree = (port) =>
  new Promise((resolve) => {
    const probe = createServer()
      .once("error", () => resolve(false))
      .once("listening", () => probe.close(() => resolve(true)))
      .listen(port, "localhost");
  });
let port = 3000;
while (!(await isFree(port))) {
  if (++port > 3020) fail("no free port found. Restart your computer and try again.");
}

step(4, "starting the site");
const url = `http://localhost:${port}`;
const server = spawn(`npx next start -H localhost -p ${port}`, { stdio: "inherit", shell: true });
server.on("exit", (code) => process.exit(code ?? 0));

for (let i = 0; i < 120; i++) {
  await new Promise((r) => setTimeout(r, 500));
  try {
    await fetch(url);
  } catch {
    continue;
  }
  console.log(`\n============================================================\n  The site is running:  ${url}\n  Keep this window open. Close it to stop the site.\n============================================================\n`);
  if (!process.argv.includes("--no-open")) {
    const opener = process.platform === "win32" ? 'start ""' : process.platform === "darwin" ? "open" : "xdg-open";
    spawn(`${opener} ${url}`, { shell: true, stdio: "ignore" });
  }
  break;
}

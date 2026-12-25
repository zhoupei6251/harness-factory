#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { stat } from "node:fs/promises";
import { join } from "node:path";
import { homedir } from "node:os";

const HOME = homedir();

let fail = 0;

function ok(message: string): void {
  console.log(`[ok]   ${message}`);
}

function missing(tool: string, fix: string): void {
  console.error(`[MISS] ${tool}`);
  console.error(`       fix: ${fix}`);
  fail = 1;
}

async function exists(path: string): Promise<boolean> {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

const [major, minor] = process.versions.node.split(".").map(Number);
if (major > 20 || (major === 20 && minor >= 9)) {
  ok(`node ${process.versions.node} (requires >=20.9)`);
} else {
  missing(`node ${process.versions.node}`, "upgrade to Node.js >= 20.9");
}

// codebase-memory-mcp: CLI-only channel; clients need no MCP registration.
// The bin supports --version and exits cleanly.
const probe = spawnSync("codebase-memory-mcp", ["--version"], {
  encoding: "utf-8",
  timeout: 120_000,
});
if (probe.status === 0 && /codebase-memory-mcp/.test(probe.stdout ?? "")) {
  ok(`codebase-memory-mcp ${probe.stdout?.trim().split(/\s+/).pop()} (CLI)`);
} else {
  missing(
    "codebase-memory-mcp",
    "install the static binary and ensure `codebase-memory-mcp --version` works (see references/tooling.md)",
  );
}

const ponytailPaths = [
  join(HOME, ".codex", "skills", "ponytail", "SKILL.md"),
  join(HOME, ".claude", "skills", "ponytail", "SKILL.md"),
  join(HOME, ".qoder", "skills", "ponytail", "SKILL.md"),
];
if (await ponytailPaths.reduce(async (acc, path) => (await acc) || exists(path), Promise.resolve(false))) {
  ok("ponytail skills installed");
} else {
  missing(
    "ponytail",
    "git clone https://github.com/DietrichGebert/ponytail and copy its skills/* into ~/.codex/skills/, ~/.claude/skills/ or ~/.qoder/skills/ (in Claude Code: /plugin marketplace add DietrichGebert/ponytail)",
  );
}

if (fail) {
  console.error("\nRequired external tooling missing — bootstrap blocked.");
  process.exit(1);
}
console.log("\nAll required external tools present.");

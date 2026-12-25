# Qoder platform rules

## Tooling（本端接入）

- `~/.qoder/` holds user skills/extensions; `~/.qoder-cn/` holds CLI config/runtime. Do not mix these roots.
- codebase-memory runs through the local CLI (`codebase-memory-mcp cli --quiet <tool>`); no `mcpServers` entry is needed.
- Skills: `npm run skills:install -- --platform qoder --target <project>` links the curated core into `.qoder/skills/`; omit target for `~/.qoder/skills/`, use `--profile all` for the legacy catalog. Discovery is a session-start snapshot; a newly installed skill may need a new session.
- Ponytail runs as a skill/instruction, without plugin commands or lifecycle hooks. Read its ladder; this platform difference is not a failure.
- Verify the graph CLI once with `codebase-memory-mcp cli --quiet list_projects`; apply canonical evidence/降级 rules. Setup details belong in `references/tooling.md`.

Bootstrap projects this delta to `.qoder/harness/ENTRY.md` and merges it with Codex, WorkBuddy and DeepSeek Harness in the shared `AGENTS.md`.

# Codex platform rules

## Tooling（本端接入）

- codebase-memory runs through the local CLI (`codebase-memory-mcp cli --quiet <tool>`); no `[mcp_servers.*]` entry is needed.
- Skills: `npm run skills:install -- --platform codex --target <project>` links the curated core into `.agents/skills/`; omit target for `~/.agents/skills/`, use `--profile all` for the legacy catalog. Older installs may remain under `~/.codex/skills/`; preserve user-owned copies. Bundled files remain readable when native discovery is unavailable.
- Ponytail: read the installed skill; plugin/hook activation is separate. Hooks require explicit trust via `/hooks`.
- Verify the graph CLI once with `codebase-memory-mcp cli --quiet list_projects`; apply the canonical evidence/降级 rules in `ENTRY.md`.
- Setup details: `references/tooling.md` on demand.

Bootstrap projects this delta to `.codex/harness/ENTRY.md`. Codex, Qoder, WorkBuddy and DeepSeek Harness share `AGENTS.md`; every delta must survive generation.

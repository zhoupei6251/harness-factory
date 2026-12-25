# Trae platform rules

## Tooling（本端接入）

- codebase-memory runs through the local CLI (`codebase-memory-mcp cli --quiet <tool>`); no MCP server registration is needed.
- Skills: `npm run skills:install -- --platform trae --target <project>` links the curated core into `.trae/skills/`. Prefer project scope across international/CN clients; native discovery may require a new session. `--profile all` opts into the legacy catalog.
- Ponytail runs as a skill/instruction. Do not assume plugin commands or lifecycle hooks.
- Verify the graph CLI once with `codebase-memory-mcp cli --quiet list_projects`; apply canonical evidence/降级 rules.

Bootstrap projects this delta to `.trae/harness/ENTRY.md` and the native `.trae/rules/project_rules.md`.

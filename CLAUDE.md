# CLAUDE.md

All project rules live in **AGENTS.md** — the single source of truth for every
agent and contributor. Do not add project rules here; edit AGENTS.md instead.

@AGENTS.md

## Claude Code specifics

- At session start, verify MCP availability (`/mcp`). Expected: filesystem,
  playwright, context7, graphify, figma. If one is disconnected, say which and
  continue with available tools unless it is required.
- Use the Playwright MCP for visual verification after UI changes, per the
  Work Rules in AGENTS.md.
- Use Graphify MCP for DRACO reports/historical content. Source material is
  outside the repo at `..\Information Draco\`.
- Follow `docs/WORKFLOW.md` (loop engineering) for every task.

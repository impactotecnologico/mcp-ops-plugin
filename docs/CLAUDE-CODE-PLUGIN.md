# Claude plugin — maintainer guide

The Claude plugin (Claude Code, claude.ai, Claude Desktop and Cowork) is the folder [`opsphere-claude/`](../opsphere-claude/README.md). That folder is what `.claude-plugin/marketplace.json` installs (`source: ./opsphere-claude`) and what is submitted to Anthropic's plugin directory (repository `opsphere-io/opsphere-plugin`, plugin path `opsphere-claude`). The repository root is **not** a Claude plugin: CI fails if `.claude-plugin/plugin.json` or `.claude.mcp.json` reappear there.

## Layout

| Path | Kind | Notes |
|------|------|-------|
| `opsphere-claude/.claude-plugin/plugin.json` | hand-maintained | `name: opsphere` (never rename), `version`, directory listing fields (`icon`, privacy, terms, support, documentation URLs) |
| `opsphere-claude/.mcp.json` | hand-maintained | Single server `opsphere`, `type: http`, `oauth.clientId: claude-mcp`, `callbackPort: 8787`, `scopes: mcp:tools` |
| `opsphere-claude/README.md` | hand-maintained | Directory listing text: what it does, how to start, what data it sends |
| `opsphere-claude/LICENSE`, `assets/` | hand-maintained | Icon is a square PNG of 512–2048 px; the directory takes it **only once**, at the first portal save |
| `opsphere-claude/skills/`, `opsphere-claude/agents/` | **generated** | Never edit by hand |
| `scripts/sync-claude-package.mjs` | generator | `npm run sync:claude-package`; CI runs `--check` |
| `scripts/claude-package/config.mjs` | mapping | Commands converted or skipped, slash-reference rewrites, exact text replacements |
| `scripts/claude-package/overlays/` + `overlay-pins.json` | full-file overlays | `reconnect` and `opsphere-welcome`, pinned to the sha256 of their root source |

## Everyday workflow

1. Edit the shared sources (`skills/`, `commands/`, `agents/`) as usual.
2. Run `npm run sync:claude-package`. If a replacement no longer matches, adjust it in `config.mjs`.
3. If CI says an overlay source changed, port the change to `scripts/claude-package/overlays/…`, then run `node scripts/sync-claude-package.mjs --pin-overlays`.
4. A new root command must be added to `COMMANDS_AS_SKILLS` or `COMMANDS_SKIPPED`; generation fails until it is.
5. Bump `version` in `opsphere-claude/.claude-plugin/plugin.json` **and** in `.claude-plugin/marketplace.json` for every Claude release (CI checks they match).
6. `npm test` covers generation drift, host hygiene (no Cursor/Codex wording in Claude skills and agents), directory file limits and the manifest. The CI job `claude-plugin` also runs `claude plugin validate --strict` on the package and on the marketplace.

## Local checks

```sh
npm test
npx --yes @anthropic-ai/claude-code@2.1.341 plugin validate ./opsphere-claude --strict
npx --yes @anthropic-ai/claude-code@2.1.341 plugin validate . --strict
claude --plugin-dir ./opsphere-claude      # then /mcp and /opsphere:opsphere-welcome
```

To test claude.ai or Cowork, zip the `opsphere-claude/` folder and upload it in **Customize → Plugins → Add → Upload plugin**, then connect the Opsphere connector from the plugin's **Connectors** tab.

## OAuth by surface

| Surface | Client | Callback |
|---------|--------|----------|
| Claude Code | static `claude-mcp` (from `.mcp.json`) | `http://localhost:8787/callback` |
| claude.ai, Claude Desktop, Cowork | CIMD `https://claude.ai/oauth/mcp-oauth-client-metadata` (DCR fallback) | `https://claude.ai/api/mcp/auth_callback` |

Both run with the gateway's `cursor` runtime profile and `claude` client family. Hosted Claude OAuth is gated on the gateway by `CLAUDE_AI_OAUTH_CLIENT_ENABLED` (default `true`).

## Publishing to the directory

The directory follows a dedicated branch, `claude-directory`, in `opsphere-io/opsphere-plugin`. Sync `main` from the development repository as usual, then fast-forward that branch to the approved commit to publish. The submission's repository and folder cannot be changed after the first submit.

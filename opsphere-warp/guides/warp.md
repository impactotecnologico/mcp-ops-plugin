# Connect Opsphere to Warp local

<!-- Generated from src/client-connectivity; do not edit. -->

Use the same email to recover the same Hub, subscription and Personal Workspace. Complete OAuth independently in each client. Do not copy OAuth token files.

Each session is independently revocable. Preferences are per effective OAuth client ID.

For clients that use DCR, including OpenCode and GitHub Copilot CLI, a new DCR registration can have a fresh preference.

Warp local, OpenCode, Antigravity and GitHub Copilot CLI are available across all Opsphere plans. No invitation or account allowlist is required. Account status, workspace permissions and quotas still apply; a global service switch can temporarily disable access.

MCP-only supplies tools, resources and OAuth. The optional plugin/package adds skills, rules and agents, not extra permissions.

Tool schemas are stable, while tools/list membership is resolved from the authenticated workspace plan and enabled modules. Every call revalidates the workspace, plan, permissions, credentials and limits, and a listed tool is never a grant of permission. Discovery has two strategies, reported by _meta["io.opsphere/catalog"].mode and by ops_accounts_list discovery.strategy. In effective mode the list follows the active workspace: after a workspace change request tools/list again when the host lets you, and ask for a new client session only if the host keeps the old list. In union mode the list already announces the tools of every linked workspace and does not change when the workspace changes: no refresh or reconnect is needed and calls are authorized in the ACTIVE workspace. Never force Personal or switch workspace automatically.

Endpoint: https://mcp-cursor.opsphere.io/mcp (Streamable HTTP). OAuth authorization code, PKCE S256 and discovery; do not configure a static bearer token or client secret.

## Warp local

1. Merge the configuration below into ~/.warp/.mcp.json (global) or <repo>/.warp/.mcp.json (project), preserving other servers.
2. Open Settings > Agents > MCP servers. Global configs auto-spawn; project configs require explicit approval and may need enabling after a restart.
3. Complete browser OAuth with the same account. If you want Personal, select Personal Workspace in the OAuth picker. Do not assume another client's workspace is inherited.
4. Let Warp manage callbacks and credentials. Desktop uses warp://mcp/oauth2callback; the local CLI may use http://127.0.0.1:<port>/mcp/oauth2callback. Do not set a callback port manually.

## Remote MCP configuration

```json
{
  "mcpServers": {
    "opsphere": {
      "url": "https://mcp-cursor.opsphere.io/mcp"
    }
  }
}
```

## Verify

- After login, call ops_my_usage once and wait before any other tools/call; then ops_accounts_list if needed. Serialize Hub MCP calls on first connect; on BROKER_SUBPROCESS_BUSY wait retryAfterMs and retry once (not an auth failure).
- Use live MCP discovery; do not promise a fixed count of tools or change workspace to test connectivity.

## Troubleshooting

- missing_server: Check the JSON, configuration path and local server enablement.
- invalid_redirect_uri: Callback registration compatibility error before account login, not a plan or invitation restriction. Report the callback shape and redacted error to support.
- authentication: For 401, invalid_grant or expired sessions, complete OAuth in the destination client and reconnect once. If it still fails, report the redacted error. Do not copy credentials.
- broker_subprocess_busy: Not an auth failure. The Connection Hub limits concurrent MCP subprocess workers per gateway task. Run one tools/call at a time during onboarding (especially ops_my_usage). Wait details.retryAfterMs (often 3000 ms) and retry once. Do not parallelize tools/list, resources/list, and tool calls on first connect.
- stale_catalog: Check discovery.strategy in ops_accounts_list or _meta["io.opsphere/catalog"].mode. Effective mode: after ops_context_open or ops_context_close the list follows the new workspace, so request tools/list again (or let the host do it when it delivers notifications/tools/list_changed; the result carries tools_discovery.list_refresh=recommended). Compare entitlementFingerprint and announcedToolCount to know whether it changed. If the host cannot list tools again, keep to the tools you can see and tell the user a new client session is needed. Union mode: the list does not depend on the active workspace (tools_discovery.list_refresh=not_required, tools_discovery.stale=true only means the execution context changed), so do not reconnect; confirm the active workspace with ops_accounts_list and expect a tool enabled only in another linked workspace to be denied until the user confirms a switch. ops_accounts_list never reports what the client holds, only what the gateway would serve and what it last produced. Never change workspace to repair discovery.
- revocation: Revoke only the destination session. Removing configuration is not server-side revocation. Do not unlink workspaces or revoke other apps as a reconnect shortcut.

## Optional Warp local package

Verify opsphere-warp/ is actually published before promising a download. If unavailable, contact support. MCP-only needs neither a download nor access to a private repository.

[Public repository](https://github.com/opsphere-io/opsphere-plugin) · [Source ZIP](https://github.com/opsphere-io/opsphere-plugin/archive/refs/heads/main.zip) · [Support](mailto:contact@opsphere.io)

Install skills under .agents/skills/. Merge AGENTS.md preserving existing instructions. Do not also install WARP.md or assume precedence between competing files.

Warp/Oz cloud and Slack-triggered cloud agents are outside Opsphere support for this package, not generally incapable of MCP. Never upload local OAuth credentials.

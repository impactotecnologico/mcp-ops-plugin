# Connect Opsphere to Warp local

<!-- Generated from src/client-connectivity; do not edit. -->

Use the same email to recover the same Hub, subscription and Personal Workspace. Complete OAuth independently in each client. Do not copy OAuth token files.

Each session is independently revocable. Preferences are per effective OAuth client ID.

For clients that use DCR, including OpenCode and GitHub Copilot CLI, a new DCR registration can have a fresh preference.

Warp local, OpenCode, Antigravity and GitHub Copilot CLI are available across all Opsphere plans. No invitation or account allowlist is required. Account status, workspace permissions and quotas still apply; a global service switch can temporarily disable access.

MCP-only supplies tools, resources and OAuth. The optional plugin/package adds skills, rules and agents, not extra permissions.

When ops_my_usage reports catalog.mode=stable, tool schemas are the same for every workspace, but the tools/list membership follows the active workspace, its plan and its enabled modules: the public catalog is the full set of connectors and a workspace is announced a subset of it. Listed does not mean permitted, configured or connected. After a workspace switch, request tools/list again; hosts that ignore change notifications may need a connection reload, but never a new sign-in. Every call validates the selected workspace, plan, enabled tools, permissions, credentials and limits. Never force Personal or switch automatically. One reload may be needed after activation or future tool/schema releases in clients that ignore change notifications.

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
- stale_catalog: The tools announced by tools/list follow the active workspace. After a workspace change, request tools/list again; if the host does not, reload the MCP connection once (no new sign-in). Check catalog.mode in ops_my_usage and call ops_accounts_list to see the active workspace. Never change workspace to repair discovery, and do not ask the agent to invoke tools that are not in the list.
- revocation: Revoke only the destination session. Removing configuration is not server-side revocation. Do not unlink workspaces or revoke other apps as a reconnect shortcut.

## Optional Warp local package

Verify opsphere-warp/ is actually published before promising a download. If unavailable, contact support. MCP-only needs neither a download nor access to a private repository.

[Public repository](https://github.com/opsphere-io/opsphere-plugin) · [Source ZIP](https://github.com/opsphere-io/opsphere-plugin/archive/refs/heads/main.zip) · [Support](mailto:contact@opsphere.io)

Install skills under .agents/skills/. Merge AGENTS.md preserving existing instructions. Do not also install WARP.md or assume precedence between competing files.

Warp/Oz cloud and Slack-triggered cloud agents are outside Opsphere support for this package, not generally incapable of MCP. Never upload local OAuth credentials.

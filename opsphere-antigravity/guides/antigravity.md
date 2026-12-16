# Connect Opsphere to Antigravity

<!-- Generated from src/client-connectivity; do not edit. -->

Use the same email to recover the same Hub, subscription and Personal Workspace. Complete OAuth independently in each client. Do not copy OAuth token files.

Each session is independently revocable. Preferences are per effective OAuth client ID.

Antigravity workspace preference is bound to the stable CIMD client_id. It does not create a new DCR client per install.

Warp local, OpenCode, Antigravity and GitHub Copilot CLI are available across all Opsphere plans. No invitation or account allowlist is required. Account status, workspace permissions and quotas still apply; a global service switch can temporarily disable access.

MCP-only supplies tools, resources and OAuth. The optional plugin/package adds skills, rules and agents, not extra permissions.

Tool schemas are stable, while tools/list membership is resolved from the authenticated workspace plan and enabled modules. Every call revalidates the workspace, plan, permissions, credentials and limits, and a listed tool is never a grant of permission. Discovery has two strategies, reported by _meta["io.opsphere/catalog"].mode and by ops_accounts_list discovery.strategy. In effective mode the list follows the active workspace, so after a workspace change tools_discovery.list_refresh is recommended. In union mode the list announces the tools of every linked workspace, so a complete list does not change when the workspace changes and calls are authorized in the ACTIVE workspace. Whether to request tools/list again is reported by the gateway (tools_discovery.list_refresh after ops_context_open or ops_context_close, discovery.refreshRecommended in ops_accounts_list): not_required means keep the session without refreshing, reconnecting or signing in again; recommended means request tools/list again if the host allows it and, if it cannot repeat tools/list, say that a new client session may be needed (the sign-in stays valid unless the host reports otherwise); unknown (null) without current_catalog_degraded in discovery.refreshReasons may try tools/list once if the host allows it; unknown (null) with current_catalog_degraded must not refresh blindly because that can shrink a healthy union list; never reconnect and do not state visible tool counts unless inspection confirms them. A union list produced with a missing source (degraded) can contain fewer tools than a later one. Never force Personal or switch workspace automatically.

Endpoint: https://mcp-cursor.opsphere.io/mcp (Streamable HTTP). OAuth authorization code, PKCE S256 and discovery; do not configure a static bearer token or client secret.

## Antigravity

1. Choose one mode: plugin or MCP-only. Do not enable both for a server named opsphere.
2. Plugin: obtain opsphere-antigravity/, then run agy plugin install /absolute/path/to/opsphere-antigravity. Current agy 1.2.x installs to ~/.gemini/config/plugins/opsphere/ (plugin.json, mcp_config.json, mcp.json, skills/, agents/). Do not use ~/.gemini/antigravity-cli/plugins/ or .agents/plugins/.
3. Confirm agy plugin validate reports mcpServers processed (current agy also processes skills and agents). Current agy loads mcp_config.json (serverUrl), not Agent Plugins mcp.json. Then start a new session. Let Antigravity discover OAuth, use the CIMD client_id, start PKCE S256 and open the browser. Sign in with the same account and choose a workspace. If Antigravity asks for a code, paste the one-time authorization code into the terminal. Do not log, share or put that code in documentation. Do not configure client_id, callback, tokens or secrets yourself.
4. MCP-only: add the same gateway as serverUrl in ~/.gemini/config/mcp_config.json (global) or .agents/mcp_config.json (workspace). Do not install the plugin at the same time.

## Remote MCP configuration

```json
{
  "mcpServers": {
    "opsphere": {
      "serverUrl": "https://mcp-cursor.opsphere.io/mcp"
    }
  }
}
```

This is the native plugin `mcp_config.json` that current agy loads. OAuth stays in the client:

- client_id: https://antigravity.google/oauth/client-metadata.json
- callback: https://antigravity.google/oauth-callback
- identity: antigravity / local

Antigravity workspace preference is bound to the stable CIMD client_id. It does not create a new DCR client per install.

agy plugin MCP file is mcp_config.json using serverUrl only. Do not put client_id, callback, tokens, secrets or headers in it.

Let Antigravity discover OAuth and complete PKCE S256. If it asks for a code, paste the one-time authorization code into the terminal. Do not log, share or document that code. Do not configure client_id, callback, tokens or secrets.

Agent Plugins portable (`mcp.json`) is also in the package; agy 1.2.x skips it:

```json
{
  "$schema": "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
  "mcpServers": {
    "opsphere": {
      "type": "streamable-http",
      "url": "https://mcp-cursor.opsphere.io/mcp"
    }
  }
}
```

MCP-only is a separate mode using `~/.gemini/config/mcp_config.json` with the same `serverUrl`. Do not also install the plugin.

## Verify

- After login, call ops_my_usage once and wait before any other tools/call; then ops_accounts_list if needed. Serialize Hub MCP calls on first connect; on BROKER_SUBPROCESS_BUSY wait retryAfterMs and retry once (not an auth failure).
- Use live MCP discovery; do not promise a fixed count of tools or change workspace to test connectivity.

## Troubleshooting

- missing_server: Check the JSON, configuration path and local server enablement.
- empty_mcp_panel: If the plugin appears in agy plugin list but the session MCP section is empty, current agy did not find mcp_config.json. Agent Plugins mcp.json is ignored. Reinstall the package that ships mcp_config.json, confirm agy plugin validate reports mcpServers processed, then start a new agy session.
- invalid_redirect_uri: Callback registration compatibility error before account login, not a plan or invitation restriction. Report the callback shape and redacted error to support.
- unknown_client_id: Antigravity CIMD client_id was not recognized. Report the redacted error. Do not register a DCR client or change Cursor, Codex or Claude Code client IDs.
- token_issuance_failed: Token exchange failed after authorization. Retry OAuth once in Antigravity. Do not paste tokens. If it persists, report the redacted error.
- authentication: For 401, invalid_grant or expired sessions, complete OAuth in the destination client and reconnect once. If it still fails, report the redacted error. Do not copy credentials.
- broker_subprocess_busy: Not an auth failure. The Connection Hub limits concurrent MCP subprocess workers per gateway task. Run one tools/call at a time during onboarding (especially ops_my_usage). Wait details.retryAfterMs (often 3000 ms) and retry once. Do not parallelize tools/list, resources/list, and tool calls on first connect.
- stale_catalog: Check discovery.strategy and discovery.listState in ops_accounts_list, or _meta["io.opsphere/catalog"].mode. Read the refresh signal instead of assuming it: tools_discovery.list_refresh after ops_context_open or ops_context_close and discovery.refreshRecommended in ops_accounts_list. When tools_discovery and discovery disagree, ops_accounts_list (basis=current) prevails. not_required with basis=announcement is provisional. not_required with basis=current: keep the session; do not reconnect or sign in again. recommended (effective strategy, or a list produced incomplete or outdated): request tools/list again if the host allows it, or let the host do it when it delivers notifications/tools/list_changed; compare entitlementFingerprint and announcedToolCount to know whether it changed. If the host cannot list tools again, keep to the tools you can see and say that a new client session may be needed; the sign-in stays valid unless the host reports otherwise. unknown without current_catalog_degraded (missing or unreadable evidence only): you may request tools/list once if the host allows it. unknown with current_catalog_degraded: do not request tools/list blindly; keep visible tools and explain that the gateway cannot rebuild the full catalog now. Never reconnect for discovery; do not claim visible tool counts the host never reported. tools_discovery.stale=true only says the execution context changed, and a MODULE_DISABLED_IN_WORKSPACE denial alone does not mean the list is outdated: a tool enabled only in another linked workspace is denied until the user confirms a switch. ops_accounts_list never reports what the client holds, only what the gateway would serve and what it last produced. Never change workspace to repair discovery.
- revocation: Revoke only the destination session. Removing configuration is not server-side revocation. Do not unlink workspaces or revoke other apps as a reconnect shortcut.

## Optional Antigravity package

Verify opsphere-antigravity/ is actually published before promising a download. If unavailable, contact support. MCP-only needs neither a download nor access to a private repository.

[Public repository](https://github.com/opsphere-io/opsphere-plugin) · [Source ZIP](https://github.com/opsphere-io/opsphere-plugin/archive/refs/heads/main.zip) · [Support](mailto:contact@opsphere.io)

The package ships plugin.json, mcp_config.json, mcp.json, skills/ and agents/. Current agy 1.2.x loads mcp_config.json with serverUrl plus skills and agents. Agent Plugins mcp.json is portable and skipped by agy 1.2.x.

agy plugin MCP file is mcp_config.json using serverUrl only. Do not put client_id, callback, tokens, secrets or headers in it.

agy plugin install /absolute/path/to/opsphere-antigravity → ~/.gemini/config/plugins/opsphere/

agy plugin validate must report mcpServers processed. Current agy 1.2.x also reports skills and agents, and agy plugin list includes mcpServers.

agy plugin uninstall opsphere

Antigravity uses stable CIMD, not dcr_*. Do not configure client_id, callback, tokens or secrets in the plugin.

Do not install the plugin and a manual MCP entry named opsphere at the same time; that duplicates the server.

commands/ are omitted because current agy converts plugin commands to skills unreliably; invoke the matching skill. rules/ ship with the plugin layout; validate does not report them.

.agents/plugins/opsphere/ and ~/.gemini/antigravity-cli/plugins/opsphere/ are experimental and unsupported. Google docs may still cite the antigravity-cli path; use ~/.gemini/config/plugins/opsphere/ on current agy.

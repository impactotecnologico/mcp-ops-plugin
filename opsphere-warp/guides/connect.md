# Connect Opsphere to another client

<!-- Generated from src/client-connectivity; do not edit. -->

Use the same email to recover the same Hub, subscription and Personal Workspace. Complete OAuth independently in each client. Do not copy OAuth token files.

Each session is independently revocable. Preferences are per effective OAuth client ID.

For clients that use DCR, including OpenCode and GitHub Copilot CLI, a new DCR registration can have a fresh preference.

Antigravity workspace preference is bound to the stable CIMD client_id. It does not create a new DCR client per install.

Warp local, OpenCode, Antigravity and GitHub Copilot CLI are available across all Opsphere plans. No invitation or account allowlist is required. Account status, workspace permissions and quotas still apply; a global service switch can temporarily disable access.

MCP-only supplies tools, resources and OAuth. The optional plugin/package adds skills, rules and agents, not extra permissions.

Tool schemas are stable, while tools/list membership is resolved from the authenticated workspace plan and enabled modules. Every call revalidates the workspace, plan, permissions, credentials and limits, and a listed tool is never a grant of permission. Discovery has two strategies, reported by _meta["io.opsphere/catalog"].mode and by ops_accounts_list discovery.strategy. In effective mode the list follows the active workspace, so after a workspace change tools_discovery.list_refresh is recommended. In union mode the list announces the tools of every linked workspace, so a complete list does not change when the workspace changes and calls are authorized in the ACTIVE workspace. Whether to request tools/list again is reported by the gateway (tools_discovery.list_refresh after ops_context_open or ops_context_close, discovery.refreshRecommended in ops_accounts_list): not_required means keep the session without refreshing, reconnecting or signing in again; recommended means request tools/list again if the host allows it and, if it cannot repeat tools/list, say that a new client session may be needed (the sign-in stays valid unless the host reports otherwise); unknown (null) without current_catalog_degraded in discovery.refreshReasons may try tools/list once if the host allows it; unknown (null) with current_catalog_degraded must not refresh blindly because that can shrink a healthy union list; never reconnect and do not state visible tool counts unless inspection confirms them. A union list produced with a missing source (degraded) can contain fewer tools than a later one. Never force Personal or switch workspace automatically.

Endpoint: https://mcp-cursor.opsphere.io/mcp (Streamable HTTP). OAuth authorization code, PKCE S256 and discovery; do not configure a static bearer token or client secret.

## Cursor

1. Install the Opsphere plugin, enable its remote MCP server and complete browser OAuth.

## Codex

1. Install the Opsphere plugin and complete MCP OAuth when prompted. The plugin supplies skills and its MCP server definition.

## Claude Code

1. Install the Opsphere plugin; open /mcp, select opsphere and follow its authentication prompt.

## Warp local

1. Merge the configuration below into ~/.warp/.mcp.json (global) or <repo>/.warp/.mcp.json (project), preserving other servers.
2. Open Settings > Agents > MCP servers. Global configs auto-spawn; project configs require explicit approval and may need enabling after a restart.
3. Complete browser OAuth with the same account. If you want Personal, select Personal Workspace in the OAuth picker. Do not assume another client's workspace is inherited.
4. Let Warp manage callbacks and credentials. Desktop uses warp://mcp/oauth2callback; the local CLI may use http://127.0.0.1:<port>/mcp/oauth2callback. Do not set a callback port manually.

## OpenCode

1. Choose one mode: package (skills, agents, commands plus MCP) or MCP-only. Do not add Opsphere in both <repo>/opencode.json and ~/.config/opencode/opencode.json(c).
2. Package (Node.js 20+): from the obtained opsphere-opencode/ folder, run node install.mjs install /absolute/path/to/your-project for one project, or node install.mjs install --global for skills, agents, commands, rules and MCP across projects. Global files go directly under ~/.config/opencode/ (or $XDG_CONFIG_HOME/opencode/). Existing opencode.jsonc comments and settings are preserved. Do not install into the Opsphere plugin repository or duplicate an existing project/global installation. Then run opencode mcp auth opsphere or OpenCode /mcps. Use the same account. Do not copy token files.
3. MCP-only: from the project directory, merge the JSON below into <repo>/opencode.json, preserving other servers. Alternatively run opencode mcp add opsphere --url https://mcp-cursor.opsphere.io/mcp from the project, then set timeout 60000 and codemode false. Running mcp add outside a project can write the global OpenCode config instead.
4. Let OpenCode manage callbacks and credentials. Keep Code Mode disabled and a catalog timeout of at least 60000 ms. Do not set oauth false, a callback port, redirect URI or a static client secret unless the gateway reports invalid_redirect_uri.

## Antigravity

1. Choose one mode: plugin or MCP-only. Do not enable both for a server named opsphere.
2. Plugin: obtain opsphere-antigravity/, then run agy plugin install /absolute/path/to/opsphere-antigravity. Current agy 1.2.x installs to ~/.gemini/config/plugins/opsphere/ (plugin.json, mcp_config.json, mcp.json, skills/, agents/). Do not use ~/.gemini/antigravity-cli/plugins/ or .agents/plugins/.
3. Confirm agy plugin validate reports mcpServers processed (current agy also processes skills and agents). Current agy loads mcp_config.json (serverUrl), not Agent Plugins mcp.json. Then start a new session. Let Antigravity discover OAuth, use the CIMD client_id, start PKCE S256 and open the browser. Sign in with the same account and choose a workspace. If Antigravity asks for a code, paste the one-time authorization code into the terminal. Do not log, share or put that code in documentation. Do not configure client_id, callback, tokens or secrets yourself.
4. MCP-only: add the same gateway as serverUrl in ~/.gemini/config/mcp_config.json (global) or .agents/mcp_config.json (workspace). Do not install the plugin at the same time.

## GitHub Copilot CLI

1. Choose one mode: plugin or MCP-only. Do not enable both for a server named opsphere.
2. Plugin: obtain opsphere-copilot/, then run copilot plugin install /absolute/path/to/opsphere-copilot. From GitHub without cloning: copilot plugin install opsphere-io/opsphere-plugin:opsphere-copilot. Marketplace: copilot plugin marketplace add opsphere-io/opsphere-plugin then copilot plugin install opsphere@opsphere.
3. Start a new Copilot CLI session. Let Copilot discover OAuth, use DCR and PKCE S256 and open the browser. Sign in with the same account and choose a workspace. Do not configure client_id, callback, tokens or secrets yourself. Do not copy token files.
4. MCP-only: copilot mcp add --transport http opsphere https://mcp-cursor.opsphere.io/mcp. Do not install the plugin at the same time.

## Other MCP client

1. Configure the remote URL with Streamable HTTP, OAuth discovery, PKCE S256 and DCR. Compatibility is not guaranteed; do not use static bearer credentials.

## Remote MCP configuration

Warp local and generic `mcpServers` shape:

```json
{
  "mcpServers": {
    "opsphere": {
      "url": "https://mcp-cursor.opsphere.io/mcp"
    }
  }
}
```

OpenCode (`opencode.json`):

```json
{
  "mcp": {
    "opsphere": {
      "type": "remote",
      "url": "https://mcp-cursor.opsphere.io/mcp",
      "timeout": 60000,
      "codemode": false
    }
  }
}
```

If the installed OpenCode requires V2 `mcp.servers`, nest the same `opsphere` object under `mcp.servers` instead of next to it. Do not set `oauth: false` or a static client secret.

Antigravity plugin MCP that current agy loads (`mcp_config.json`):

```json
{
  "mcpServers": {
    "opsphere": {
      "serverUrl": "https://mcp-cursor.opsphere.io/mcp"
    }
  }
}
```

Agent Plugins portable (`mcp.json`). Current agy skips this file:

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

GitHub Copilot CLI plugin MCP (`mcp.json`):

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

OAuth is client-managed. Antigravity uses stable CIMD:

- client_id: https://antigravity.google/oauth/client-metadata.json
- callback: https://antigravity.google/oauth-callback
- identity: antigravity / local

Do not put client_id, callback, tokens or secrets in the plugin. MCP-only uses ~/.gemini/config/mcp_config.json with the same serverUrl.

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

## Optional packages

Verify opsphere-warp/ is actually published before promising a download. If unavailable, contact support. MCP-only needs neither a download nor access to a private repository.

Verify opsphere-opencode/ is actually published before promising a download. If unavailable, contact support. MCP-only needs neither a download nor access to a private repository.

Verify opsphere-antigravity/ is actually published before promising a download. If unavailable, contact support. MCP-only needs neither a download nor access to a private repository.

Verify opsphere-copilot/ is actually published before promising a download. If unavailable, contact support. MCP-only needs neither a download nor access to a private repository.

[Public repository](https://github.com/opsphere-io/opsphere-plugin) · [Source ZIP](https://github.com/opsphere-io/opsphere-plugin/archive/refs/heads/main.zip) · [Support](mailto:contact@opsphere.io)

Warp: Install skills under .agents/skills/. Merge AGENTS.md preserving existing instructions. Do not also install WARP.md or assume precedence between competing files.

Warp/Oz cloud and Slack-triggered cloud agents are outside Opsphere support for this package, not generally incapable of MCP. Never upload local OAuth credentials.

OpenCode: Install skills under .opencode/skills/. Project: node install.mjs install /absolute/path/to/your-project. Global: node install.mjs install --global installs skills/ (including references), agents/, commands/, a marked AGENTS.md section and the MCP entry directly under ~/.config/opencode/ (or $XDG_CONFIG_HOME/opencode/), without a nested .opencode/. Uninstall with the same project path or uninstall --global, using the same configuration home. Then authenticate with opencode mcp auth opsphere. Preserve existing instructions and avoid duplicate project/global Opsphere entries. Use opsphere-opencode markers; do not reuse Warp markers or install into .agents/skills/.

Keep codemode false so Opsphere gateway tools remain native. Revisit only if a session proves context overflow. opencode mcp add does not set this; edit the server object after add.

Set at least a 60000 ms catalog timeout (number on current OpenCode 1.x). OpenCode defaults are too low for this server. opencode mcp add does not set this; edit the server object after add.

Antigravity: The package ships plugin.json, mcp_config.json, mcp.json, skills/ and agents/. Current agy 1.2.x loads mcp_config.json with serverUrl plus skills and agents. Agent Plugins mcp.json is portable and skipped by agy 1.2.x. agy plugin install /absolute/path/to/opsphere-antigravity Official path: ~/.gemini/config/plugins/opsphere/ agy plugin validate must report mcpServers processed. Current agy 1.2.x also reports skills and agents, and agy plugin list includes mcpServers. agy plugin uninstall opsphere

agy plugin MCP file is mcp_config.json using serverUrl only. Do not put client_id, callback, tokens, secrets or headers in it.

Antigravity uses stable CIMD, not dcr_*. Do not configure client_id, callback, tokens or secrets in the plugin.

Do not install the plugin and a manual MCP entry named opsphere at the same time; that duplicates the server.

commands/ are omitted because current agy converts plugin commands to skills unreliably; invoke the matching skill. rules/ ship with the plugin layout; validate does not report them.

.agents/plugins/opsphere/ and ~/.gemini/antigravity-cli/plugins/opsphere/ are experimental and unsupported. Google docs may still cite the antigravity-cli path; use ~/.gemini/config/plugins/opsphere/ on current agy.

GitHub Copilot CLI: The package ships plugin.json, mcp.json and skills/. Copilot-specific agents, commands and rules live under com.github.copilot/. copilot plugin install /absolute/path/to/opsphere-copilot copilot plugin install opsphere-io/opsphere-plugin:opsphere-copilot copilot plugin marketplace add opsphere-io/opsphere-plugin then copilot plugin install opsphere@opsphere copilot plugin uninstall opsphere

Copilot plugin MCP file is mcp.json using streamable-http url only. Do not put client_id, callback, tokens, secrets or headers in it.

GitHub Copilot CLI uses DCR. Do not configure client_id, callback, tokens or secrets in the plugin.

Do not install the plugin and a manual MCP entry named opsphere at the same time; that duplicates the server.

This repo's Copilot marketplace is .github/plugin/marketplace.json with source ./opsphere-copilot. Do not use .claude-plugin/marketplace.json for Copilot.

Copilot cloud agent remains outside this package's Opsphere support boundary.

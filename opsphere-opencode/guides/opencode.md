# Connect Opsphere to OpenCode

<!-- Generated from src/client-connectivity; do not edit. -->

Use the same email to recover the same Hub, subscription and Personal Workspace. Complete OAuth independently in each client. Do not copy OAuth token files.

Each session is independently revocable. Preferences are per effective OAuth client ID.

For clients that use DCR, including OpenCode and GitHub Copilot CLI, a new DCR registration can have a fresh preference.

Warp local, OpenCode, Antigravity and GitHub Copilot CLI are available across all Opsphere plans. No invitation or account allowlist is required. Account status, workspace permissions and quotas still apply; a global service switch can temporarily disable access.

MCP-only supplies tools, resources and OAuth. The optional plugin/package adds skills, rules and agents, not extra permissions.

When ops_my_usage reports catalog.mode=stable, tool schemas are the same for every workspace, but the tools/list membership follows the active workspace, its plan and its enabled modules: the public catalog is the full set of connectors and a workspace is announced a subset of it. Listed does not mean permitted, configured or connected. After a workspace switch, request tools/list again; hosts that ignore change notifications may need a connection reload, but never a new sign-in. Every call validates the selected workspace, plan, enabled tools, permissions, credentials and limits. Never force Personal or switch automatically. One reload may be needed after activation or future tool/schema releases in clients that ignore change notifications.

Endpoint: https://mcp-cursor.opsphere.io/mcp (Streamable HTTP). OAuth authorization code, PKCE S256 and discovery; do not configure a static bearer token or client secret.

## OpenCode

1. Choose one mode: package (skills, agents, commands plus MCP) or MCP-only. Do not add Opsphere in both <repo>/opencode.json and ~/.config/opencode/opencode.json(c).
2. Package (Node.js 20+): from the obtained opsphere-opencode/ folder, run node install.mjs install /absolute/path/to/your-project for one project, or node install.mjs install --global for skills, agents, commands, rules and MCP across projects. Global files go directly under ~/.config/opencode/ (or $XDG_CONFIG_HOME/opencode/). Existing opencode.jsonc comments and settings are preserved. Do not install into the Opsphere plugin repository or duplicate an existing project/global installation. Then run opencode mcp auth opsphere or OpenCode /mcps. Use the same account. Do not copy token files.
3. MCP-only: from the project directory, merge the JSON below into <repo>/opencode.json, preserving other servers. Alternatively run opencode mcp add opsphere --url https://mcp-cursor.opsphere.io/mcp from the project, then set timeout 60000 and codemode false. Running mcp add outside a project can write the global OpenCode config instead.
4. Let OpenCode manage callbacks and credentials. Keep Code Mode disabled and a catalog timeout of at least 60000 ms. Do not set oauth false, a callback port, redirect URI or a static client secret unless the gateway reports invalid_redirect_uri.

## Remote MCP configuration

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

## Optional OpenCode package

Verify opsphere-opencode/ is actually published before promising a download. If unavailable, contact support. MCP-only needs neither a download nor access to a private repository.

[Public repository](https://github.com/opsphere-io/opsphere-plugin) · [Source ZIP](https://github.com/opsphere-io/opsphere-plugin/archive/refs/heads/main.zip) · [Support](mailto:contact@opsphere.io)

Install skills under .opencode/skills/. Project: node install.mjs install /absolute/path/to/your-project. Global: node install.mjs install --global installs skills/ (including references), agents/, commands/, a marked AGENTS.md section and the MCP entry directly under ~/.config/opencode/ (or $XDG_CONFIG_HOME/opencode/), without a nested .opencode/. Uninstall with the same project path or uninstall --global, using the same configuration home. Then authenticate with opencode mcp auth opsphere. Preserve existing instructions and avoid duplicate project/global Opsphere entries. Use opsphere-opencode markers; do not reuse Warp markers or install into .agents/skills/.

Keep codemode false so Opsphere gateway tools remain native. Revisit only if a session proves context overflow. opencode mcp add does not set this; edit the server object after add.

Set at least a 60000 ms catalog timeout (number on current OpenCode 1.x). OpenCode defaults are too low for this server. opencode mcp add does not set this; edit the server object after add.

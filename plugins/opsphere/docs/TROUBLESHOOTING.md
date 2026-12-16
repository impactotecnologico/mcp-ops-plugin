# Troubleshooting

## Session expired or Opsphere unavailable?

These states require different recovery actions:

| Signal | Meaning | Correct action |
|--------|---------|----------------|
| `invalid_grant`, unknown/expired/revoked token or revoked session | The saved client authorization is terminal; the Gateway can still be healthy | Stop all Opsphere tool retries, click **Reconnect**, complete a new browser login, and start a new Codex task/session when applicable |
| HTTP 429 / `too_many_requests` | The client or source is temporarily rate limited | Honor `Retry-After` (at least 60 s if absent), then retry once; do not loop |
| HTTP 5xx, timeout, DNS/TLS/network failure, or `/health` unavailable | Opsphere or the network may be unavailable; this is not proof that the session expired | Keep the credential and use bounded backoff: 30 s, 60 s, 120 s; then report the incident |
| `/health` is OK but refresh returns `invalid_grant` | Service is reachable, saved refresh credential is not valid | Reconnect; waiting or repeated tool calls cannot repair it |

After browser authentication, the plugin should validate the connection silently with **one** lightweight `ops_my_usage` call. If it succeeds, report only that reconnection is complete unless plan details were requested. Never call Opsphere tools again in the same task after `invalid_grant`; wait for confirmed authentication and, on Codex, a new task/session.

The Gateway retains terminal refresh failures in a ten-minute negative cache. This reduces PostgreSQL queries but does not replace client-side retry suppression.

---

## Plugin shows red / MCP OAuth refresh error (Cursor Marketplace)

**Symptom**: The Opsphere plugin card in **Settings → Extensions** is **red** (or shows no tools). Chat tools fail with `401 Unauthorized`. Cursor logs (Developer Tools → Console) may show:

```text
MCP OAuth refresh lock acquired
MCP OAuth SDK refresh catch branch
MCP OAuth refresh error
```

**Cause**: Access tokens expire after **24 hours**. Cursor renews them in the background via `POST /oauth/token`. After a crash or stale OAuth state, renewal can fail. **`invalid_grant` is terminal for the saved refresh credential**: repeated retries cannot repair it and a new browser login is required. HTTP **429** means retries must stop until `Retry-After` before reconnecting once.

**Fix** (in order):

1. Run **`/opsphere-reconnect`** in chat — step-by-step recovery.
2. On the **Opsphere plugin card**, click **Sign in** / **Connect** / **Reconnect** and complete browser login.
3. **Developer: Reload Window**, then ask _"What is my Opsphere plan?"_ to verify.
4. If still broken: uninstall the plugin, reload, reinstall from Marketplace, sign in again.
5. If you previously used a **manual MCP** entry with an API key in `~/.cursor/mcp.json`, remove the duplicate `opsphere` server so only the plugin registers the gateway.

Your Opsphere account, integrations, work context, and history remain intact; reconnecting replaces only the client-side MCP authorization.

**Where to look**: Marketplace installs usually **do not** list Opsphere under **Settings → MCP**. Use the **plugin card** (green + tool count = OK).

**Gateway health** (optional): `curl https://mcp-cursor.opsphere.io/health` → `{"status":"ok"}` means the service is up; OAuth can still need re-auth on the client.

---

## MCP server not connecting

**Symptom**: Opsphere tools don't appear in the agent, or the connection shows as disconnected.

**Checks**:
1. **Marketplace plugin**: check the **Opsphere plugin card** in **Settings → Extensions** (green + tools). Use **Sign in** / **Connect** on the card — not necessarily **Settings → MCP**.
2. **Local dev install** (`~/.cursor/plugins/local/opsphere`): look for **Connect** in **Cursor Settings → MCP**.
3. Test the gateway is reachable:
   ```bash
   curl https://mcp-cursor.opsphere.io/health
   ```
   Expected response: `{"status":"ok"}`
4. If unreachable, check your internet connection or try again in a few minutes.
5. For persistent OAuth errors, run **`/opsphere-reconnect`**.

---

## No "Connect" button visible

**Symptom**: Cursor doesn't show a Connect button after installing the plugin.

**Checks**:
1. **Marketplace plugin**: OAuth is on the **plugin card** in **Extensions**, not always under **Settings → MCP**. Look for **Sign in** / **Connect** there.
2. Reload Cursor: **Command Palette → Developer: Reload Window**.
3. For local dev copies only: **Cursor Settings → MCP** should list `opsphere` — click Connect if shown.
4. If the server or plugin shows an error icon, open details or Developer Tools → Console for `MCP OAuth refresh error`.
5. Make sure you have Cursor version 0.50.0 or later.
6. Run **`/opsphere-reconnect`** if the plugin stays red after reload.

---

## 401 Unauthorized

**Symptom**: Tools return a `401 Unauthorized` error or the agent says your session has expired.

**Cause**: Your access token has expired (tokens last 24 hours).

**Fix**: Re-authenticate from the **Opsphere plugin card** (**Settings → Extensions**) or run **`/opsphere-reconnect`**. For local dev installs, **Settings → MCP → Connect** also works. No need to copy or paste a token.

---

## TRIAL_EXPIRED error

**Symptom**: A tool call returns `TRIAL_EXPIRED`.

**Cause**: Your 30-day free trial has ended.

**Fix**: Upgrade at **https://opsphere.io/pricing** to continue using Opsphere. Re-authenticating will not fix this — it is a subscription state, not an auth issue.

---

## RATE_LIMIT_EXCEEDED error

**Symptom**: A tool call returns `RATE_LIMIT_EXCEEDED`.

**Cause**: You have reached your daily limit of 100 tool calls (Community plan).

**Fix**:
- Wait until midnight UTC — the counter resets daily.
- Run `ops_my_usage` to see daily and monthly usage.
- Upgrade at **https://opsphere.io/pricing** for unlimited tool calls.

---

## Connection Hub / Broker (multi-account)

Applies when `tools/list` includes `ops_accounts_list`.

### Community / Personal Workspace first

After signup or returning login, **Personal Workspace should already be Active**. Prefer **`/opsphere-reconnect`** if tools fail after reconnect. Do **not** treat a missing manual `context_id` as the first fix for Community.

### Organization invite — workspace not listed

**Symptom**: You accepted an invitation to join your company's Opsphere workspace, but `ops_accounts_list` does not show that organization workspace.

**Check** (in order):

1. **Same email?** Auto-link uses the email on your Connection Hub. If you accepted the invite with a different address, membership may still work in the admin portal — use **`/link-account`** to connect manually.
2. **Plan:** Linking organization workspaces requires **Developer** or higher on your Hub. On **Community**, upgrade first; your org access is still active.
3. **No Hub yet?** Create one with **Sign up free** on the plugin card using the **same email** as the invite — the link completes when your Hub is ready.
4. **Quota full?** Remove an old external link or upgrade for more slots, then run **`/link-account`** if it still does not appear.
5. Wait a few seconds and call `ops_accounts_list` again.

**Related**: **`/open-work-context`** — switch to an external workspace once it appears in the list.

---

### BROKER_CONTEXT_REQUIRED / session issues

**Symptom**: A tenant-scoped tool returns `BROKER_CONTEXT_REQUIRED` or similar session errors.

**Fix** (in order):

1. Run **`/opsphere-reconnect`** (or Sign in on the plugin card).
2. Confirm `ops_my_usage` shows Personal Workspace Active.
3. **Paid plans only**, if you intentionally use an **external** linked workspace: run **`/open-work-context`** to switch to that workspace.
4. Do not coach Community users to copy/paste internal session IDs for normal calls.

**Related**: **`/link-account`** — external workspaces when the plan allows; Community → upgrade CTA (`BROKER_LINK_LIMIT_EXCEEDED`). Personal Workspace cannot be unlinked (`PERSONAL_WORKSPACE_UNLINK_FORBIDDEN`).

---

### Double login (Hub OAuth vs external link)

**Symptom**: You signed in to Opsphere in Cursor, but linking an **external** workspace asks you to log in again in the browser.

**Cause**: Expected for **external** links only. Personal Workspace does not require a second OAuth after signup.

**Fix**:

- Complete browser OAuth when `ops_account_link_start` returns an `authorization_url`.
- Do **not** paste codes, refresh tokens, or passwords into chat.
- Community users who only need Personal Workspace should not start this flow.

---

### Account link failed

**Symptom**: Browser shows an error after `ops_account_link_start`, or `ops_accounts_list` does not show the new connection.

| Error / symptom | What to do |
|-----------------|------------|
| `BROKER_DISABLED` | Connection Broker is not enabled on the gateway yet — contact Opsphere support. |
| `MCP_SESSION_REQUIRED` | Reconnect MCP: **`/opsphere-reconnect`** (Cursor) or sign in again on the plugin card. |
| Browser OAuth error | Run **`/link-account`** again; open a fresh `authorization_url`. Never paste secrets in chat. |
| Connection missing after success page | Wait a few seconds, then call `ops_accounts_list` again. |
| `LINKED_CONNECTION_NOT_FOUND` | Refresh the list with `ops_accounts_list`; re-link if the connection was revoked. |

**Skills**: [`link-account`](../skills/link-account/SKILL.md) · [`open-work-context`](../skills/open-work-context/SKILL.md)

---

## PLAN_TOOL_NOT_INCLUDED error

**Symptom**: A tool call returns `PLAN_TOOL_NOT_INCLUDED`, or the Admin portal shows a module as **Not in plan** with the toggle disabled.

**Cause**: The individual tool is outside the current plan entitlement (for example, an optional Kubernetes or ArgoCD tool on a capped plan). The gateway blocks execution even if the module was left enabled from an older configuration.

**Fix**:

- In **Admin → Tools**, enable only modules marked as included in your plan, or upgrade at **https://opsphere.io/pricing**.
- Platform admins can override module toggles for support; tenant admins cannot enable out-of-plan modules.

Run **`ops_my_usage`** to confirm your plan name.

---

## Execution policy denials (JSON-RPC)

The gateway enforces per-tenant execution policies on every `tools/call`. The plugin does **not** apply limits locally.

| Symptom | Code / reason | Fix |
|---------|---------------|-----|
| "Execution policy is not available" | `-32003` / `execution_policy_missing` | Admin must configure execution policy for your tenant — contact support |
| Tool blocked by plan/runtime | `-32003` / `execution_module_not_enabled` | Check plan with `ops_my_usage`; upgrade or enable module in admin |
| Sensitive action blocked | `-32003` / `execution_sensitive_action_denied` | Use read-only tools or ask admin to allow sensitive actions |
| Budget exhausted | `-32004` / `max_tool_calls`, `max_cost_units`, `max_macro_calls` | Wait until `resetsAt` in the error body; narrow investigation scope |
| Subprocess busy | `BROKER_SUBPROCESS_BUSY` | **Not an auth failure.** The Connection Hub allows only a limited number of concurrent MCP subprocess workers per gateway task. Run **one** `tools/call` at a time during onboarding (especially `ops_my_usage`); wait `details.retryAfterMs` (often 3000 ms) and retry **once**. Do not parallelize `tools/list`, `resources/list`, and tool calls on first connect. |
| Linked workspace revoked | `WORKSPACE_ACCESS_REVOKED` | Re-link with **`/link-account`** or open a different connection |

**Agent rule:** never send `max_tool_calls`, `profile_id`, `plan`, or other policy fields in tool arguments — the gateway ignores client-supplied limits and may reject malformed requests.

---

## READ_ONLY_PLAN error

**Symptom**: A tool call returns `READ_ONLY_PLAN`.

**Cause**: Community plan blocks mutating tools (writes to CDN, cache purge, workflow dispatch, etc.).

**Fix**: Upgrade at **https://opsphere.io/pricing** when the gateway identifies a plan restriction; Developer, Team, Enterprise, and Custom remain subject to sensitive-action policy and approval.

---

## SINGLE_ENVIRONMENT_ONLY error

**Symptom**: A tool call returns `SINGLE_ENVIRONMENT_ONLY`.

**Cause**: Community allows one environment per request (e.g. comparing INT and PRD in one call).

**Fix**: Retry with a single `env` / one entry in `envs`, or upgrade for multi-environment workflows.

---

## CI Investigator blocked on Community plan

**Symptom**: You run **`/ci-investigator`** or ask for automated CI diagnosis and get a message that CI Investigator requires a paid plan.

**Cause**: The current plan, tenant module configuration, or integration does not expose the CI diagnose tools required by **`ci-investigator`**.

**Fix**:

- For a **single** Bitbucket pipeline: ask _"Diagnose the failed Bitbucket pipeline for [repo]"_ — the main agent can call `bb_pipeline_diagnose` inline.
- For **GitHub**: ask _"What GitHub Actions ran on main?"_ — `ghe_actions_latest` on Community; full auto-diagnose needs an upgrade.
- Upgrade at **https://opsphere.io/pricing** only when the gateway reports a plan restriction. There is no fixed client-side "full catalog"; reconnect or refresh discovery after an administrator changes entitlements.

Run **`ops_my_usage`** to confirm your plan name.

---

## "Missing credentials" for a tool

**Symptom**: A tool call fails with a "missing credentials" message for a specific provider (e.g., Datadog, Vercel).

**Cause**: The integration for that provider hasn't been configured yet.

**Fix**: Run `/integration-status` first. Say _"Configure my [Provider]"_ only for providers listed under **available to connect**. Do not treat upgrade/beta providers as a credentials-only gap.

---

## Integration test fails after configuration

**Symptom**: You configured an integration, but `ops_test_integration` returns an error.

**Possible causes and fixes**:
- **Wrong API key format**: Re-check the key format in our [TOOLS.md](TOOLS.md) reference or the provider's documentation.
- **Insufficient permissions**: The API key may lack the required scopes. See the credentials table in the `configure-integration` skill.
- **Wrong domain or site**: For Jira, confirm the `JIRA_DOMAIN` format is `yourcompany.atlassian.net`. For Datadog, `DD_SITE` defaults to `datadoghq.com` — change if your org uses `datadoghq.eu` or another region.
- **Expired or revoked key**: Regenerate the key in the provider's console and run configure again.

---

## AWS: missing account, rejected configure, or SSO token errors

**Symptom**: Agent offers to "configure AWS" with access keys, `ops_configure_integration(aws)` fails, or AWS tools report missing profile / SSO token errors.

**Cause**: AWS is **Cloud Catalog only**. Admins add `iam_static` or SSO accounts in Opsphere Admin; the gateway does not accept MCP configure for AWS. SSO profiles need an active gateway SSO session per profile.

**Fix**:

1. Run `/integration-status` or ask the agent to call `ops_list_integrations` — AWS should show as configured when catalog accounts exist (`configure_cta: false`).
2. If missing: add the account in **Admin → Cloud Catalog** (or ask your tenant admin). Do not paste keys in chat.
3. For SSO: complete device SSO login for the catalog **profile**, then `ops_test_integration(provider: "aws", profile: "...")`.
4. For static keys: admin updates keys in Cloud Catalog; agents verify with the same `profile` on `aws_sts_whoami` / `aws_cli_query`.

**Example prompt**: _"Use Cloud Catalog profile AdministratorAccess-NON-PROD — sign in with SSO if needed, then list S3 buckets."_

---

## Agent says it can't find a tool

**Symptom**: The agent says a tool does not exist, or a call fails with **Tool not found**, even though you expected that capability.

Do not treat this as one failure. The client can reject a tool before Opsphere is contacted, and the gateway can reject a call that did arrive. Plan upgrades, a new OAuth login, and reinstalling the plugin are not universal fixes.

### A. The client cannot find the tool

**Signal**: **Tool not found** (or the agent says it has no such tool) with no Opsphere error code. Settings can still list every tool, and the MCP descriptors can already be saved on disk.

**Known IDE limit**: Since Grok Build / Cursor **3.34**, the agent in the IDE window receives at most **128 tools per MCP server**. Tools after that limit can fail in the IDE even when Settings shows the full list. Cursor staff confirmed this on 14 December 2026 and treated it as a client bug under investigation, not a permanent product limit. Check the current status before assuming it still applies: [IDE agent limited to the first 128 MCP tools](https://forum.cursor.com/t/in-the-ide-the-agent-can-only-call-the-first-128-mcp-tools-the-agents-window-can-call-them-all/180665).

Cursor also describes [dynamic context discovery](https://cursor.com/blog/dynamic-context-discovery) for MCP: tool descriptors can live in files the agent looks up. That mechanism is separate from the 128-tool invocation limit above. A complete descriptor set does not prove the IDE agent can call every tool.

**What to do**:

1. Open the **Agents Window** from the command palette (**Open Agents Window**) and retry the same tool there. That window is a verified way to call tools the IDE window drops past the limit.
2. A successful call there still depends on the active workspace, plan, permissions, and whether the integration is configured.
3. Do not start with a plan upgrade, OAuth reconnect, or reinstall when the only symptom is a client-side **Tool not found**.

### B. `MODULE_DISABLED_IN_WORKSPACE`

The call reached Opsphere. The module is turned off in the **active** workspace. Enable it for that workspace, or switch to a workspace where it is enabled. This is not a missing client descriptor and not an expired login. See [Stable catalog and workspace changes](#stable-catalog-and-workspace-changes).

### C. `PLAN_TOOL_NOT_INCLUDED`

The call reached Opsphere. The tool is outside the current plan. Check [TOOLS.md](TOOLS.md) and `ops_my_usage`. Upgrade at **https://opsphere.io/pricing** only when the gateway returns this code. See [PLAN_TOOL_NOT_INCLUDED error](#plan_tool_not_included-error).

### D. `INTEGRATION_NOT_CONFIGURED`

The call reached Opsphere. That provider is not connected in the active workspace. Run `/integration-status` and configure a provider that is available to connect. This is not a plan upgrade and not an OAuth refresh.

### E. Provider credentials or configuration

The call reached the provider and failed because a key, host, org, or permission is wrong. See ["Missing credentials" for a tool](#missing-credentials-for-a-tool) and [Integration test fails after configuration](#integration-test-fails-after-configuration).

### F. The OAuth session is actually expired

Use reconnect only for a real auth failure: `invalid_grant`, a revoked token, or **401 Unauthorized** from Opsphere. See [Session expired or Opsphere unavailable?](#session-expired-or-opsphere-unavailable) and [401 Unauthorized](#401-unauthorized). A client **Tool not found** is not this case.

---

## Vercel — `vercel_deploys_latest` needs a project

`vercel_deploys_latest` requires **project** or **projectId**. Either value may be a project name, a project ID, or a catalog alias. Blank or whitespace-only values are rejected before Vercel is called. Use `vercel_projects_list` to see projects you can pass.

---

## Getting started after install

**Symptom**: You don't see a welcome banner when opening a workspace.

**Expected behavior**: Opsphere does **not** run shell scripts on workspace open (removed for security review). Instead:

1. Type **`/opsphere-welcome`** in chat for quick tips and example prompts.
2. **`/opsphere-setup`** for full OAuth + integration onboarding.
3. **`/opsphere-reconnect`** if the plugin is red or you see OAuth refresh errors.

See [INSTALL.md](INSTALL.md) step 1.

---

## Codex / ChatGPT CLI

### `codex mcp login` → "No authorization support detected"

**Cause**: OAuth discovery failed or the request was blocked before it reached Opsphere.

**Fix**:

1. Run `./scripts/codex-mcp-config.sh` so `~/.codex/config.toml` includes the Opsphere MCP block.
2. Confirm `https://mcp-cursor.opsphere.io/health` responds.
3. Retry `npx @openai/codex mcp login opsphere`.

### OAuth authorize or token → HTTP 403

**Cause**: Edge security rules may block Codex loopback callbacks during OAuth.

**Fix**: Contact **contact@opsphere.io** if login fails after step 1. Do not edit the authorize URL manually — the token step must use the same redirect the client registered.

### "Dynamic client registration not supported"

**Cause**: Codex CLI needs a preset `client_id` for this MCP server.

**Fix**: Add to `~/.codex/config.toml`:

```toml
[mcp_servers.opsphere.oauth]
client_id = "codex-mcp"
```

(`codex-mcp-config.sh` does this automatically.)

### `ops_my_usage` / tools return 403 on `initialize`

**Cause**: Missing `User-Agent` header or expired OAuth token.

**Fix**: Re-run `./scripts/codex-mcp-config.sh` and `npx @openai/codex mcp login opsphere`.

### CI Investigation blocked on Community plan

Same as Cursor: `@ci-investigation` calls `ops_my_usage` first — Team plan required for pipeline diagnose tools. Upgrade at **https://opsphere.io/pricing** or use read-only triage steps documented in the skill.

### ChatGPT desktop — no "Connect" on the plugin detail page

**Expected**: The store/detail view shows **Try now** / **Probar ahora**, not a standalone Connect button. OAuth runs **on install** (`authentication: ON_INSTALL` in the marketplace) or when the chat first needs MCP.

**Flow**:

1. Install Opsphere from the marketplace tab.
2. Complete the browser login if prompted during install.
3. Open a chat with Opsphere (Try now) or type `/mcp` in Codex mode to see server status.
4. If MCP is disconnected, use **Authenticate** in MCP settings or re-install after updating the plugin.

The bundled `.codex.mcp.json` includes `oauth.client_id`, `http_headers.User-Agent`, and `oauth_resource` (same as `scripts/codex-mcp-config.sh`). Restart ChatGPT desktop after updating the plugin files.

### ChatGPT desktop — raw JSON instead of conversational reply

**Cause**: Prompt asked for "full JSON result", or the model echoed the MCP envelope instead of parsing `content[].text`.

**Fix**:

1. Use natural prompts: *"What is my Opsphere plan and usage?"* or `@plan-and-usage`.
2. Avoid: *"show me the full JSON result"* unless debugging.
3. New chat after updating the plugin — skill **`plan-and-usage`** instructs conversational formatting.

### ChatGPT desktop — stale OAuth metadata

**Cause**: Stale plugin cache, or an older `.codex.mcp.json` without OAuth metadata.

**Fix**:

1. Update to the latest plugin commit (`.codex.mcp.json` must include `codex-mcp` client id and `User-Agent`).
2. Quit and restart ChatGPT desktop.
3. Re-install the plugin or trigger OAuth from MCP settings.
4. Optional fallback: run `./scripts/codex-mcp-config.sh` once (shared `~/.codex/config.toml` with desktop).

---

## SonarQube — empty project search or missing last scan

**Symptom**: `sq_projects_search` returns no projects, or the agent cannot answer "last scan results" after finding a project.

**Checks**:

1. **Credential key** — must be `SONAR_HOST_URL` (not `SONAR_URL`). SonarCloud: `https://sonarcloud.io`.
2. **Organization** — `SONAR_ORGANIZATION` is optional if project keys use `org_project` format (`cepsadigital_my-repo`); the gateway infers org from the key or SonarCloud URL.
3. **Token scope** — user token needs **Browse** on target projects. Org-wide `/projects/search` requires org admin; pass the **full SonarCloud overview URL** to `sq_projects_search(q=...)` instead.
4. **Flow** — after resolving the project: call `sq_last_scan_summary(project=<key or URL>)` (one call). Use `sq_analyses_latest` only for raw analysis history.
5. **Reconnect** — run `configure-integration` → `ops_configure_integration(provider: "sonarqube", ...)` → `ops_test_integration`.

---

## GitHub — repo not found on github.com

**Symptom**: `ghe_repo_summary` or `ghe_actions_*` returns 404 for a public repo.

**Checks**:

1. For **github.com**, `GHE_BASE_URL` is optional (defaults to `https://api.github.com`).
2. Pass `repo` as **`owner/repo`** (e.g. `acme/storefront`), not just the repository name.
3. Token needs `repo` scope (classic) or repository access (fine-grained).

---

## Still stuck?

Contact us at **contact@opsphere.io** with:
- A description of what you're trying to do.
- The error message (exact text).
- Your Cursor version (`Help → About`).
# Stable catalog and workspace changes

A listed tool is not a grant: configured modules, integration credentials and execution
permissions are checked on every call in the **active** workspace. Switching workspace never
requires re-signing in, and nothing here should switch workspace automatically.

Discovery has two strategies (`ops_accounts_list` → `discovery.strategy`, or
`_meta["io.opsphere/catalog"].mode`), and the gateway reports whether a refresh is worth
requesting (`tools_discovery.list_refresh` after a switch, `discovery.refreshRecommended` and
`discovery.listState` in `ops_accounts_list`):

| Strategy | The list | After `ops_context_open` / `ops_context_close` |
|---|---|---|
| `effective` | follows the active workspace, so the count differs per workspace | `list_refresh: recommended`: ask the host to list tools again; hosts that deliver `notifications/tools/list_changed` do it automatically |
| `union` | announces the tools of every linked workspace and, when complete, does not change on a switch | `list_refresh: not_required` while the list is complete and unchanged; `recommended` if it was produced incomplete or changed |

| Signal | Meaning | What to do |
|---|---|---|
| `not_required` / `false` | healthy list, nothing indicates it changed | keep the session; no refresh, reconnection or new sign-in |
| `recommended` / `true` | `effective` strategy, or a list produced incomplete or changed (`listState` `incomplete` / `outdated`) | request `tools/list` again if the host allows it; if it cannot repeat `tools/list`, a new client session may be needed (the sign-in stays valid) |
| `unknown` / `null` | the gateway has no usable evidence of the list this session holds | ask once if the host allows it; do not reconnect and do not claim how many tools are visible |

`stale: true` only means the execution context changed, and a `MODULE_DISABLED_IN_WORKSPACE`
denial alone does not mean the list is outdated.

**Symptom (Codex, Grok Build and similar hosts)**: after switching workspace the tool count
and the tools do not change (for example 269 tools after moving to a workspace that has 343).
**Cause**: the host does not list tools again after the switch. **What to do**: under a
complete `union` list this is expected and not a fault — a tool enabled only in another
workspace is announced and is denied with a message naming the active workspace and where it is
enabled until you confirm a switch. If `ops_accounts_list` says the list is incomplete
(`discovery.degraded` is not empty or `listState` is `incomplete`), a later list can contain
more: request `tools/list` again if the host allows it, otherwise start a new client session
(the sign-in stays valid). Under `effective`, reload the connection or ask the Opsphere
administrator to enable the all-workspaces tool list for that host. To see where you are, ask
_"Which workspace am I in?"_: the assistant answers from `ops_accounts_list` (active workspace
and its plan, since when, signed-in email, session and discovery).

**Reading the numbers.** They answer different questions and do not contradict each other:
A public catalog, B configured in a workspace, C effectively enabled after plan and modules,
D announced to this session, E retained by the client (unknown unless the host says so). For
example, 438 announced under `union`, 124 enabled in the active workspace and 263 configured in
another workspace are all correct.

Clients already connected before stable discovery was activated need one catalog
reload. New product tools or schema changes may also require one reload in clients
that ignore catalog notifications. This is separate from normal workspace changes.

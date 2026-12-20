# Installation Guide

## Prerequisites

- [Cursor IDE](https://cursor.com) version 0.50.0 or later.
- An internet connection — Opsphere is a **remote MCP** plugin; all tools run on `https://mcp-cursor.opsphere.io` (see [REMOTE-MCP-ARCHITECTURE.md](REMOTE-MCP-ARCHITECTURE.md)).

---

## Step 1 — Install the plugin

Install Opsphere from the Cursor Marketplace:

1. Open Cursor.
2. Go to **Settings → Extensions** (or the Marketplace tab).
3. Search for **Opsphere**.
4. Click **Install**.

After install, type **`/opsphere-welcome`** in chat for a quick start guide (or **`/opsphere-setup`** for full onboarding). The plugin does **not** run shell scripts on workspace open.

> **Marketplace vs Settings → MCP:** When you install Opsphere from the **Cursor Marketplace**, connection status is on the **Opsphere plugin card** in **Settings → Extensions** (green + tool count = connected). Opsphere often **does not** appear as a separate row under **Settings → MCP**. Use **Sign in** / **Connect** on the plugin card, or run **`/opsphere-reconnect`** if the card turns red.

### Install from the official GitHub repository

Until Opsphere is listed in Cursor's public directory, no clone is required:

1. Open **Customize → Add Marketplace → Import from GitHub**.
2. Enter `https://github.com/opsphere-io/opsphere-plugin` and keep scope **User** (or choose the intended project scope).
3. After import, open the new **Opsphere** marketplace tab and install **opsphere**.
4. Run **Developer: Reload Window**, then use **Connect / Sign in** on the Opsphere plugin card.

The repository uses Cursor's strict multi-plugin layout: `.cursor-plugin/marketplace.json` resolves the installable package from `plugins/opsphere`. A personal GitHub import does not always follow `main`. See [Plugin updates](#plugin-updates) for personal imports, team marketplaces, and how to tell a published package from the one that is installed and loaded.

### Test locally (before marketplace install)

Cursor’s [plugin submission checklist](https://cursor.com/docs/plugins) expects the plugin to be tested locally. Copy the Cursor bundle `plugins/opsphere/`, not the whole clone. That avoids copying `.git`, `node_modules`, internal evidence, and the Codex, Claude, and Copilot packages.

```bash
git clone https://github.com/opsphere-io/opsphere-plugin.git
cd opsphere-plugin
npm test   # optional: same validation as CI

mkdir -p ~/.cursor/plugins/local
cp -R plugins/opsphere ~/.cursor/plugins/local/opsphere
```

If you edited root `docs/`, `skills/`, or other Cursor sources, run `npm run sync:cursor-marketplace` before the copy so `plugins/opsphere/` matches those sources.

Then **Developer: Reload Window** and confirm the plugin under **Customize**. Local plugin imports must be allowed. On Enterprise they stay off until an admin enables **Allow local plugin imports**.

Do not keep a marketplace install and this local `opsphere` directory at the same time. The editor loads both, and neither copy replaces the other. Remove the one you are not testing.

To remove only the local folder you created: `rm -rf ~/.cursor/plugins/local/opsphere`, then reload. Do not delete plugin caches, edit the editor's internal databases, or overwrite install folders whose names are commit SHAs.

The editor and the legacy `cursor-agent` CLI can load `~/.cursor/plugins/local` when local imports are allowed. The Terminal UI uses a different plugin directory. Check **Customize** and the CLI's own plugin list before assuming they share one registry.

### Plugin updates

Keep three versions separate:

| Version | What it is |
|---------|------------|
| Published | The commit on the branch the marketplace tracks, and the `version` in that commit's `.cursor-plugin/plugin.json`. Codex (`.codex-plugin/plugin.json`) and Claude (`.claude-plugin/plugin.json`) are different packages. |
| Installed | The snapshot this client stored. It can lag the published commit. |
| Loaded | The package the current window is actually using. After an update that changed the installed package, reload the window or start a new session. A Cloud Agent keeps the plugin versions it started with. |

Updating the package does not by itself require a new Opsphere sign-in. Reconnect only when the session is actually expired ([TROUBLESHOOTING.md](TROUBLESHOOTING.md#session-expired-or-opsphere-unavailable)).

#### Personal import from GitHub

The steps under [Install from the official GitHub repository](#install-from-the-official-github-repository) add a user-scoped marketplace directly from GitHub.

Cursor staff have documented that this kind of install can stay pinned to the commit that was imported. **Update** or installing again can put that same snapshot back, not the latest `main`. Do not try to force a newer copy by clearing plugin caches, editing internal databases, or replacing SHA-named install folders.

Source: [Plugin update and version management](https://forum.cursor.com/t/plugin-update-version-management-how-are-installed-plugins-updated/166454/8).

#### Team marketplace

Import the repository from **Dashboard → Plugins & MCPs** as a team marketplace. That path tracks the repository branch:

- **Refresh**: an admin re-indexes the tracked branch manually.
- **Auto Refresh**: on a GitHub import, an admin can enable it. It requires the Cursor GitHub App and re-indexes at most once every 10 minutes.

Clients pick up a refreshed marketplace on the next restart or when the window gains focus. Compare the loaded `.cursor-plugin/plugin.json` version with the published one before assuming the update is in effect.

Docs: [Plugins](https://cursor.com/docs/plugins).

## Step 2 — Connect your account

### Marketplace install (most users)

1. Open **Settings → Extensions** (or the Marketplace tab).
2. Find **Opsphere** — the card should offer **Sign in** / **Connect** on first use.
3. Complete sign-up or log-in in the browser; the window closes automatically.

Connection status: **green** on the plugin card. You do **not** need a separate entry under **Settings → MCP**. (Client UIs may show different tool counts than the raw server catalog — that is normal.)

### Local dev install (`~/.cursor/plugins/local/opsphere`)

Cursor may show **Connect** next to the `opsphere` server under **Settings → MCP**:

1. Click **Connect** (or **Sign in to opsphere**).
2. Complete browser sign-in as above.

> Authentication is handled entirely by Cursor — you never need to copy or paste a token.

If the plugin turns red or tools return 401, run **`/opsphere-reconnect`** in chat.

---

## Step 3 — Verify the connection

Ask the agent:

> "Is example.com up?"

If the MCP connection is working, the agent will call `http_check` and return a result.
Network tools (`dns_lookup`, `http_check`, `cert_status`) work immediately — no integration setup needed.

If your plan includes **operational memory**, ask:

> "List tools starting with memory_"

You should see `memory_search`, `memory_store`, `memory_session_touch`, and `memory_invalidate`. If they are missing, memory is not enabled for your tenant yet — contact support or check your plan.

---

## Step 3.5 — Work context (recommended)

After your first connect, run:

> "Set up my Opsphere account"

or ask:

> "Help me tell Opsphere what I usually work with"

The agent will ask for a short description of your stack (projects, providers, environments). **Do not paste API keys here** — only free-form context. You can skip and configure it later.

### Connection Hub (Personal Workspace + optional external)

After **Sign up free / login**, Community accounts get a **Connection Hub** with an automatic **Personal Workspace**. You are operational immediately — no second OAuth, no manual link, no copying IDs.

1. Confirm with _"Show my usage"_ (`ops_my_usage`) — expect **Personal Workspace: Active**.
2. Optional: set **Work Context** (stack notes) — separate from Personal Workspace.
3. Optional: configure integrations (_"Configure my Datadog"_).
4. **Organization workspaces:** if your company invited you and you accept with the **same email** as your Hub on **Developer** or higher, that workspace is usually linked automatically — check `ops_accounts_list`. Otherwise use **`/link-account`**.
5. **Additional (external) workspaces** require a paid plan with link quota. On Community, asking to link another workspace should explain upgrade — Personal Workspace stays included.
6. Switching between **external** linked workspaces (paid) uses **`open-work-context`**. Community Personal Workspace does **not** require a manual open step.

See [TOOLS.md — Connection Hub](TOOLS.md#connection-hub-personal-workspace--external-links).

### OAuth vs workspace integrations (MCP Apps)

| Layer | What it does | What it does **not** do |
|-------|----------------|-------------------------|
| **Opsphere OAuth** (Sign in / Connect on the plugin or MCP client) | Creates or resumes your **Connection Hub** session and selects the active workspace. Required before any tool runs. | Configure Datadog, Grafana, AWS, GitHub, Jira, or other provider credentials. |
| **Workspace integrations** | Store per-provider keys and links for the **active** workspace (portal admin or `ops_configure_integration` / `ops_list_integrations` in chat). | Replace hub login; each workspace has its own integration set. |

If OAuth succeeded but an investigation shows empty evidence, `missing_config` gaps, or “integración no configurada”, the hub login is fine — add or fix integrations for that workspace. OAuth again only helps when the MCP session is expired (401) or the plugin card is red.

---

## Step 4 — Configure your first integration

Say:

> "Configure my Datadog"

The agent will walk you through connecting your Datadog account step by step.
Repeat for any other provider you use (Vercel, GitHub, Cloudflare, Jira, Sentry, Bitbucket, AWS).

---

## Re-authentication

Tokens are valid for **24 hours**. When your session expires or the plugin card turns **red**, use **Sign in** / **Connect** on the **Opsphere plugin card** (**Settings → Extensions**), or run **`/opsphere-reconnect`** in chat. Your integrations and settings are preserved.

For local dev installs, **Settings → MCP → Connect** also works.

---

## Troubleshooting installation

See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for common issues.

---

## MCP Apps — operational investigation UI

The gateway tool **`ops_investigation_app`** serves the embedded Opsphere investigation view (HTML from the gateway, not files in this plugin ZIP). It is **read-only**: with default arguments it returns an **idle** landing shell; **no provider reads run until you pass `start: true`**.

Supported `intent` values: `incident`, `service`, `changes`, `stack_explore`, `performance` (default when omitted on a run). Optional scope: `env`, `service`, `window`, and other fields documented in `tools/list`.

### ChatGPT — global MCP App (**Más → Opsphere**)

When Opsphere is linked as a **ChatGPT MCP App** (sidebar **Más → Opsphere**, fullscreen):

| What you see | What it means |
|--------------|----------------|
| **Más → Opsphere** | Global MCP App entrypoint (investigation UI from the **gateway**). |
| **Probar ahora** / Codex plugin detail | Separate **plugin chat** marketplace flow — not a substitute for **Más**. |
| Hub OAuth at install / first MCP use | Signs you into **Opsphere** only — see [OAuth vs workspace integrations](#oauth-vs-workspace-integrations-mcp-apps). |

**Home launcher (five ways to investigate):** the first paint is a **home** screen (“¿Qué quieres investigar?”), not an automatic Datadog/Grafana pull. Nothing calls third parties until you confirm **Iniciar lectura** on a card or start a run from chat.

| # | Where | What it does |
|---|--------|----------------|
| 1 | **Investigar incidente** | `intent: incident` — compact timeline and signals for the window you choose. |
| 2 | **Analizar servicio** | `intent: service` — latency, errors, and logs for a named service. |
| 3 | **Revisar cambios** | `intent: changes` — recent deploys and CI activity. |
| 4 | **Explorar tu stack** | `intent: stack_explore` — environment health and integration inventory (read-only). |
| 5 | **Chat (no home card)** | Ask e.g. *“Run ops_investigation_app with start true and intent performance for prod”* — generic latency / performance path when you do not pick a home card. |

On each home card you can set **Parámetros** (environment, service, window), then **Iniciar lectura** — the iframe calls `ops_investigation_app` with `start: true` and the matching `intent`. After results load, **Profundizar en el chat** sends context back to the ChatGPT composer; **Volver al inicio** returns to the launcher.

**Developer mode** is only needed to add the Git marketplace for the Codex **plugin**; it is not required for the reviewed **Más → Opsphere** global app once your account has access.

### Cursor, Claude, and VS Code (inline MCP Apps)

These hosts do **not** use the ChatGPT **Más** sidebar entry. When the client supports MCP Apps (Cursor / Grok Build with MCP Apps, Claude Code or hosted Claude with the Opsphere connector, VS Code with Copilot MCP Apps in the IDE), the model can render the **same** investigation iframe **inline** in chat by calling:

```text
ops_investigation_app with start: true
```

Add optional arguments (`intent`, `env`, `service`, `window`, …) the same way as in ChatGPT. Examples:

- *“Open the Opsphere investigation app for service checkout in prod (start true, intent service).”*
- *“Call ops_investigation_app with start true and intent changes for the last 1h.”*

Without `start: true`, the tool returns the idle shell only. If the entitlement is missing from your plan, `ops_investigation_app` will not appear in `tools/list` — contact support or your workspace admin.

Install paths: **Cursor** — marketplace steps above; **Claude** — [`opsphere-claude/`](../opsphere-claude/README.md) or Anthropic plugin directory; **VS Code** — [`opsphere-vscode/`](../opsphere-vscode/README.md) or Copilot plugin marketplace. Complete **hub OAuth** on the connector before expecting the app UI.

---

## Codex / ChatGPT

Opsphere ships a **Codex plugin** manifest at `.codex-plugin/plugin.json` (version **1.0.25**, separate from Cursor). Both clients use the same gateway: `https://mcp-cursor.opsphere.io/mcp`. The root plugin has **18** skills and **6** subagents — see [PLUGIN-INVENTORY.md](./PLUGIN-INVENTORY.md). Skills are shared across clients (including **`link-account`**, **`open-work-context`**, **`qa-test-investigation`**, and **`qa-release-readiness`**).

For the fullscreen ChatGPT investigation experience and the five home/chat investigation paths, see [MCP Apps — operational investigation UI](#mcp-apps--operational-investigation-ui) above. The sections below cover the Codex **plugin** marketplace and CLI.

### Codex CLI (recommended path)

From a clone of this repository:

```bash
./scripts/codex-mcp-config.sh
npx @openai/codex mcp login opsphere
```

The config script appends to `~/.codex/config.toml`:

- `http_headers.User-Agent = codex-mcp/1.0` (required for OAuth discovery with Codex CLI)
- `[mcp_servers.opsphere.oauth] client_id = "codex-mcp"` (preset client id for Codex CLI)

Verify:

```text
Call ops_my_usage
```

or `@configure-integration help me connect Datadog`.

### ChatGPT desktop (Git marketplace — end-user path)

Opsphere is **not** in the public OpenAI Plugins Directory yet (Fase 5). Users add the **Git marketplace** from the repo; the search bar at the top of Plugins only searches the public directory.

The plugin bundles a full `.codex.mcp.json` (OAuth `client_id`, `User-Agent`, `oauth_resource`) — same metadata as `scripts/codex-mcp-config.sh`. Users do **not** need to edit `~/.codex/config.toml` for desktop.

1. **Settings → Security → Developer mode** (on).
2. Open **Plugins** → tab **Add marketplace** (not the search box).
3. Paste: `https://github.com/opsphere-io/opsphere-plugin` → confirm.
4. A new marketplace tab **Opsphere** appears → select **Opsphere** → **Install**.
5. Complete OAuth in the browser if prompted (**on install** — there is no separate Connect button on the detail page).
6. **Try now** / open an Opsphere chat → ask e.g. *"What is my Opsphere plan?"* or use `@endpoint-health`.

**Connect vs Try now:** The detail page shows **Try now**, not Connect. OAuth is triggered at install (`authentication: ON_INSTALL`) or from MCP settings / `/mcp` if the session expired.

CLI equivalent (no local clone required):

```bash
npx @openai/codex plugin marketplace add opsphere-io/opsphere-plugin --ref main
```

Then restart ChatGPT desktop and open the **Opsphere** marketplace tab.

Catalog file in repo: `.agents/plugins/marketplace.json` (`source: "./"` — plugin root is the repository root).

### ChatGPT desktop (local dev copy)

```bash
./scripts/codex-install.sh
```

Then: restart ChatGPT → **Plugins** → **Opsphere** → **Connect** (MCP OAuth).

Personal marketplace entry: `~/.agents/plugins/marketplace.json` → `./.codex/plugins/opsphere` (paths resolve from `$HOME`; run `npx @openai/codex plugin marketplace list` to confirm).

**Do not** use `"source": "github"` / `"repo": "org/name"` in `marketplace.json` — Codex only accepts `local`, `url`, or `"./"` (see bundled `openai-bundled` catalog). The in-app Plugin Creator may write an invalid schema; prefer `npx @openai/codex plugin marketplace add opsphere-io/opsphere-plugin --ref main`.

### Re-authentication (Codex)

When the token expires (~24h) or refresh returns `invalid_grant`, renew the saved authorization outside the running Codex session:

```bash
npx @openai/codex mcp logout opsphere
npx @openai/codex mcp login opsphere
```

Then start a **new Codex session/task** and call `ops_my_usage`. Existing sessions do not reload MCP authorization. In Codex desktop, use **Plugins → Opsphere → Connect/Reconnect**, complete browser login, and open a new task. Do not paste OAuth tokens into chat or configuration files.

See [TROUBLESHOOTING.md#codex--chatgpt-cli](TROUBLESHOOTING.md#codex--chatgpt-cli) for 403, redirect_uri, and plan-gate errors.

---

## OpenCode

Use the isolated package, not the Cursor plugin tree.

1. Obtain [`opsphere-opencode/`](../opsphere-opencode/README.md).
2. From that folder, in a **project that is not this plugin repository**: `node install.mjs install /absolute/path/to/your-project` (Node.js 20+).
3. From that project: `opencode mcp auth opsphere` (or OpenCode `/mcps`).

MCP-only: from the project directory merge the JSON in [guides/opencode.md](../opsphere-opencode/guides/opencode.md), or run `opencode mcp add opsphere --url https://mcp-cursor.opsphere.io/mcp` and then set `timeout` `60000` and `codemode` `false`. Running `mcp add` outside a project can write `~/.config/opencode/` instead of `<repo>/opencode.json`. Do not add Opsphere in both project and global OpenCode config.

Current OpenCode 1.x still uses V1 `mcp.opsphere`. Keep `codemode` false. Do not copy token files from another client.

---

## Antigravity

Use the isolated package, not the Cursor plugin tree.

1. Obtain [`opsphere-antigravity/`](../opsphere-antigravity/README.md).
2. `agy plugin install /absolute/path/to/opsphere-antigravity`
3. `agy plugin validate ~/.gemini/config/plugins/opsphere` — must report `mcpServers` processed.
4. Start a **new** `agy` session and complete CIMD OAuth in the client. If it asks for a code, paste the one-time authorization code into the terminal. Do not configure `client_id`, callback, tokens or secrets.

Official path on current `agy` 1.2.x: `~/.gemini/config/plugins/opsphere/`. Do not use `~/.gemini/antigravity-cli/plugins/` or `.agents/plugins/`. MCP-only uses `serverUrl` in `~/.gemini/config/mcp_config.json` or `.agents/mcp_config.json` **without** the plugin.

Do not run `agy plugin install https://github.com/opsphere-io/opsphere-plugin` (repo root). Live `agy` 1.2.3 accepts that URL and installs the repo-root bundle instead of [`opsphere-antigravity/`](../opsphere-antigravity/README.md). Do not install the plugin and a manual `opsphere` MCP entry at the same time.

---

## GitHub Copilot CLI

Use the isolated package, not the Cursor plugin tree.

1. Obtain [`opsphere-copilot/`](../opsphere-copilot/README.md).
2. Install with one of:
   - `copilot plugin install /absolute/path/to/opsphere-copilot`
   - `copilot plugin install opsphere-io/opsphere-plugin:opsphere-copilot`
   - `copilot plugin marketplace add opsphere-io/opsphere-plugin` then `copilot plugin install opsphere@opsphere`
3. Start a **new** Copilot CLI session and complete DCR OAuth in the client (`/mcp`). Do not configure `client_id`, callback, tokens or secrets.

This repo's Copilot marketplace is [`.github/plugin/marketplace.json`](../.github/plugin/marketplace.json) with `source: ./opsphere-copilot`. Do not use `.claude-plugin/marketplace.json` for Copilot. MCP-only (exclusive of the plugin): `copilot mcp add --transport http opsphere https://mcp-cursor.opsphere.io/mcp`.

Do not install the plugin and a manual `opsphere` MCP entry at the same time. Copilot cloud agent is outside this package's support boundary.

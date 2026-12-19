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

## Codex / ChatGPT

Opsphere ships a **Codex plugin** manifest at `.codex-plugin/plugin.json` (version **1.0.25**, separate from Cursor). Both clients use the same gateway: `https://mcp-cursor.opsphere.io/mcp`. The root plugin has **18** skills and **6** subagents — see [PLUGIN-INVENTORY.md](./PLUGIN-INVENTORY.md). Skills are shared across clients (including **`link-account`**, **`open-work-context`**, **`qa-test-investigation`**, and **`qa-release-readiness`**).

### ChatGPT — MCP App global (Más → Opsphere)

When Opsphere is linked as a **ChatGPT MCP App** (sidebar entry **Más → Opsphere**, fullscreen):

| What you see | What it means |
|--------------|----------------|
| **Más → Opsphere** | Global MCP App entrypoint (investigation UI served by the **gateway**, not the plugin ZIP). |
| **Probar ahora** / plugin detail | Codex **plugin** marketplace flow — separate from the global app. Use **Try now** only for the bundled plugin chat, not as a substitute for **Más**. |
| OAuth at install / first MCP use | Signs you into **Opsphere** (hub). That is **not** the same as configuring Datadog, Grafana, AWS, etc. in your workspace. |

After OAuth succeeds, the app may open on a **welcome screen** until you choose **Iniciar lectura**. Empty latency cards usually mean **integrations are missing in the active workspace**, not a broken login — configure them in the Opsphere admin portal or ask the model to run `ops_list_integrations`. **Developer mode** is only needed to add the Git marketplace for the Codex plugin; it is not required for the reviewed global app path once your account has access.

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

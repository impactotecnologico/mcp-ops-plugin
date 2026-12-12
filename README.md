# Opsphere — DevOps & SRE Intelligence for Cursor

> Query logs, diagnose incidents, check deploys, and manage your infrastructure — without leaving the IDE.

[![Cursor plugin](https://img.shields.io/badge/Cursor-1.0.31-blue)](https://github.com/opsphere-io/opsphere-plugin/releases)
[![Codex plugin](https://img.shields.io/badge/Codex-1.0.25-teal)](https://github.com/opsphere-io/opsphere-plugin/releases)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-1.0.19-orange)](https://github.com/opsphere-io/opsphere-plugin/releases)
[![OpenCode package](https://img.shields.io/badge/OpenCode-1.0.2-lightgrey)](https://github.com/opsphere-io/opsphere-plugin)
[![Antigravity package](https://img.shields.io/badge/Antigravity-1.0.2-lightgrey)](https://github.com/opsphere-io/opsphere-plugin)
[![Copilot package](https://img.shields.io/badge/Copilot%20CLI-1.0.2-lightgrey)](https://github.com/opsphere-io/opsphere-plugin)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![CI](https://github.com/opsphere-io/opsphere-plugin/actions/workflows/ci.yml/badge.svg)](https://github.com/opsphere-io/opsphere-plugin/actions/workflows/ci.yml)
[![Cursor](https://img.shields.io/badge/cursor-%3E%3D0.50.0-purple)](https://cursor.com)

![Opsphere banner](assets/banners/banner1-dark.png)

---

## What is Opsphere?

Opsphere is a **DevOps and SRE intelligence plugin** for Cursor. It connects your monitoring, deployment, and issue-tracking stack to the AI agent through a **secure remote MCP gateway** (`mcp-cursor.opsphere.io`). The plugin bundle ships rules, skills, agents, and `mcp.json`; tool execution and credential storage run on the gateway. Ask in natural language:

- _"Search Datadog logs for payment errors in the last hour"_
- _"What's failing in Sentry right now?"_
- _"What was the last deployment in production?"_ — `deployment_status` across your configured platforms
- _"What's wrong with my Bedrock agent?"_ — diagnose agent + action-group Lambdas (paid `aws` module)
- _"Check DNS for mysite.com across all resolvers"_
- _"Diagnose the failed Bitbucket pipeline"_

Everything runs through a **secure remote MCP server** — by design. Credentials are not stored in the plugin bundle or your workspace. OAuth2 + PKCE via Cursor Connect.

Architecture diagram and domain list: **[docs/REMOTE-MCP-ARCHITECTURE.md](docs/REMOTE-MCP-ARCHITECTURE.md)**.

## Connect another client

Use `/opsphere-connect-another-client` to reuse the same Opsphere account in Cursor, Codex, Claude Code, Warp, OpenCode, Antigravity, GitHub Copilot CLI or another compatible MCP host. Each client completes OAuth independently and receives its own revocable session; never copy token files between applications.

Warp local, OpenCode, Antigravity and GitHub Copilot CLI MCP are available across all Opsphere plans without per-user invitations. Optional packages: [`opsphere-warp/`](opsphere-warp/README.md), [`opsphere-opencode/`](opsphere-opencode/README.md) (`node install.mjs` then `opencode mcp auth opsphere`), [`opsphere-antigravity/`](opsphere-antigravity/README.md) (`agy plugin install`), [`opsphere-copilot/`](opsphere-copilot/README.md) (`copilot plugin install`). Opsphere OAuth is not supported in Warp/Oz cloud environments or Copilot cloud agent. Cursor, Codex and Claude Code continue to use their existing plugin manifests. Antigravity uses stable CIMD; OpenCode and Copilot CLI use DCR. Verified GitHub install commands: [docs/MULTICLIENT-SUPPORT.md](docs/MULTICLIENT-SUPPORT.md). See [docs/INSTALL.md](docs/INSTALL.md) for OpenCode, Antigravity and Copilot steps.

---

## VS Code with GitHub Copilot

Install **opsphere-vscode** from the GitHub-backed Opsphere agent marketplace, without cloning. See [`opsphere-vscode/`](opsphere-vscode/README.md) for installation, OAuth, local testing and removal. This package is separate from Copilot CLI.

## Client integrations

Opsphere works with several AI clients. All of them use the same remote MCP gateway and the same Opsphere account; each client completes OAuth on its own. Every client has its own README with install steps, OAuth notes, uninstall and a screenshots section.

| Client | What you get | Installs from | Details |
|--------|--------------|---------------|---------|
| **Codex / ChatGPT** | Codex plugin: shared skills plus the gateway MCP config, for Codex CLI and ChatGPT desktop | Repo root | [`opsphere-codex/`](opsphere-codex/README.md) |
| **Claude Code, claude.ai, Cowork** | Claude plugin: skills, subagents and MCP connector, namespaced `/opsphere:` | `opsphere-claude/` | [`opsphere-claude/`](opsphere-claude/README.md) |
| **Antigravity** | Agent plugin for `agy`: skills, agents, rules and `mcp_config.json`, with stable CIMD OAuth | `opsphere-antigravity/` | [`opsphere-antigravity/`](opsphere-antigravity/README.md) |
| **GitHub Copilot CLI** | Agent Plugins package: skills plus Copilot agents, commands and rules, with DCR OAuth | `opsphere-copilot/` | [`opsphere-copilot/`](opsphere-copilot/README.md) |
| **Warp** (local) | Skills, `AGENTS.md` rules, agent catalog and profile checklist merged into a project by an installer | `opsphere-warp/` | [`opsphere-warp/`](opsphere-warp/README.md) |
| **OpenCode** | Skills, agents, commands and `AGENTS.md` rules merged into a project, plus `opencode.json` MCP config | `opsphere-opencode/` | [`opsphere-opencode/`](opsphere-opencode/README.md) |

Cursor is covered by the rest of this README. `opsphere-codex/` is a documentation-only folder, because the Codex plugin lives at the repo root. `opsphere-claude/` is the Claude plugin itself (generated skills and agents plus its own manifest).

### Install from the public repo

Source: [`https://github.com/opsphere-io/opsphere-plugin`](https://github.com/opsphere-io/opsphere-plugin). Codex uses the **repo root**; Claude (through `.claude-plugin/marketplace.json`), Antigravity, Copilot CLI, Warp and OpenCode use their **nested directory**.

**Claude Code** (marketplace at the repo root, plugin in `opsphere-claude/`)

```sh
claude plugin marketplace add opsphere-io/opsphere-plugin
claude plugin install opsphere@opsphere
```

**Codex / ChatGPT** (repo root)

```sh
npx @openai/codex plugin marketplace add opsphere-io/opsphere-plugin --ref main
npx @openai/codex mcp login opsphere
```

**Antigravity** (nested: `opsphere-antigravity/`)

```sh
agy plugin install https://github.com/opsphere-io/opsphere-plugin/tree/main/opsphere-antigravity
agy plugin validate ~/.gemini/config/plugins/opsphere
```

Keep the `/tree/main/opsphere-antigravity` path. Installing the bare repo URL installs the Cursor/Claude bundle instead.

**GitHub Copilot CLI** (nested: `opsphere-copilot/`)

```sh
copilot plugin install opsphere-io/opsphere-plugin:opsphere-copilot
```

**Warp and OpenCode** (nested: `opsphere-warp/`, `opsphere-opencode/`). Neither has a `github:` install command, so fetch only the folder you need and run its installer against your project (Node.js 20+):

```sh
git clone --depth 1 --filter=blob:none --sparse https://github.com/opsphere-io/opsphere-plugin.git
cd opsphere-plugin
git sparse-checkout set opsphere-opencode      # or: opsphere-warp
node opsphere-opencode/install.mjs install /absolute/path/to/your-project
opencode mcp auth opsphere                     # OpenCode only, from your project
```

For Warp, enable the project MCP in Warp and complete browser OAuth. Then start a **new** session in the client and sign in with the same email as your other Opsphere clients. Full flows, uninstall steps and troubleshooting are in each client README above and in [docs/MULTICLIENT-SUPPORT.md](docs/MULTICLIENT-SUPPORT.md).

### Screenshots and prompts for each client

Every client README already shows the **shared sign-in screenshots** ([`oauth-login.png`](assets/screenshots/oauth-login.png) and [`oauth-signup.png`](assets/screenshots/oauth-signup.png), reused from the Cursor set), because the browser sign-in page is the same for all clients. Do not capture those again per client. Each README also has a template for the client-specific shots. To fill it in, capture the shots below and save them as PNG in `assets/screenshots/` with the client slug as a prefix, for example `assets/screenshots/warp-install.png`. Use the slugs `codex`, `claude`, `antigravity`, `copilot`, `warp` and `opencode`. Then uncomment the template in that client's README and remove the "coming soon" line. **Antigravity, Claude Code, Copilot and OpenCode are already done:** their `antigravity-*.png`, `claude-*.png`, `copilot-*.png` and `opencode-*.png` sets are in place and shown in [`opsphere-antigravity/`](opsphere-antigravity/README.md#screenshots), [`opsphere-claude/`](opsphere-claude/README.md), [`opsphere-copilot/`](opsphere-copilot/README.md#screenshots) and [`opsphere-opencode/`](opsphere-opencode/README.md#screenshots). Use them as the model for the others: each walks through sign-in and the first call step by step, with a caption per shot. The number of shots depends on the client's setup flow.

**Capture rules**

- Use a fresh session, a **throwaway project** and a Community (free) account. Install the client as an end user would, from the public repo.
- Crop to the terminal or app window. Use one theme (dark) and a similar width across clients so the pages look consistent.
- Redact before saving: your email, workspace and tenant names, authorization codes, and any browser URL containing `code=` or `state=`. Never show a token file or `config.toml` contents.
- Run only the read-only prompts below. Do not capture any configure flow that asks for credentials.

**Shots (file names match the templates)**

| File | What to capture |
|------|-----------------|
| `<client>-install.png` | The install command and its successful output |
| `<client>-connected.png` | The client showing Opsphere connected (see the table below) |
| `<client>-first-call.png` | The response to the first prompt below |
| `<client>-endpoint-health.png` | The response to the endpoint-health prompt. This is the equivalent of Cursor's `dns-diagnosis.png` |
| `<client>-integration-status.png` _(optional)_ | The response to the integration-status prompt. Not in the template; add a row to it if you capture this one |

Antigravity used a longer sequence of self-explanatory names (`antigravity-mcp-noauth`, `-callback`, `-success`, `-mcp-connected`, `-check-dns-one`, `-check-dns-two`). Extra steps like these are fine; keep the `<client>-` prefix and describe each shot in its caption.

**Where to capture and what to run**

| Client | Install (`<client>-install.png`) | Connected (`<client>-connected.png`) | Prompts to run |
|--------|-------------------------|-----------------------------|----------------|
| **Codex / ChatGPT** | `npx @openai/codex plugin marketplace add opsphere-io/opsphere-plugin --ref main`, then **Install** in Plugins | **Plugins → Opsphere**, or `/mcp` | `Call ops_my_usage` · `@endpoint-health check https://example.com` · `Which integrations do I have set up?` |
| **Claude Code** | `claude plugin marketplace add …` then `claude plugin install opsphere@opsphere` | `/mcp` showing `plugin:opsphere:opsphere` Connected | `/opsphere:opsphere-welcome` · `@agent-opsphere:endpoint-health check https://example.com` · `/opsphere:integration-status` |
| **Antigravity** | `agy plugin install <tree URL>` and `agy plugin validate ~/.gemini/config/plugins/opsphere` (`mcpServers : 1 processed`) | MCP section of a **new** `agy` session, with Opsphere listed once | Prompts below, worded as "Use opsphere-onboarding…" |
| **GitHub Copilot CLI** | `copilot plugin install opsphere-io/opsphere-plugin:opsphere-copilot`, then `copilot plugin list` | `/mcp` and `/skills list` | Prompts below, worded as "Use opsphere-onboarding…" |
| **Warp** | `node opsphere-warp/install.mjs install <project>` | Warp MCP settings with Opsphere enabled and running | Prompts below, worded as "Use opsphere-onboarding…" |
| **OpenCode** | `node opsphere-opencode/install.mjs install <project>` | `/mcps`, or `opencode mcp list` after `opencode mcp auth opsphere` | `/opsphere-welcome` · prompts below |

**Prompts for Antigravity, Copilot, Warp and OpenCode** (the same read-only set from each package's `examples/local.md`, also usable in the clients above):

| Shot | Prompt |
|------|--------|
| `first-call.png` | `Use opsphere-onboarding to show my plan and active workspace. Do not change anything.` |
| `endpoint-health.png` | `Use endpoint-health to check https://example.com. Read-only; do not change infrastructure.` |
| `integration-status.png` | `Which integrations do I have set up?` |

When done, `git status` should show only new files under `assets/screenshots/<client>/` and the edited client README. Run `npm test` before opening a PR.

---

## Quick Start

1. **Install** Opsphere from the Cursor Marketplace.
2. **Welcome**: type **`/opsphere-welcome`** in chat (or **`/opsphere-setup`** for full onboarding) — see example prompts and next steps.
3. **Connect**: click **Connect** next to Opsphere in **Cursor Settings → MCP**. A browser window opens — sign up (free, no card needed) or log in. Cursor stores the token automatically.
4. **Connect your tools**: say _"Configure my Datadog"_ — the agent walks you through setup and sends credentials **only** via `ops_configure_integration` on the gateway (never stored in this repo or in Cursor's plugin files).
5. **Start asking**: say _"Check DNS for mysite.com"_ or _"What was the last deployment?"_ — you're live.

> **Network tools** (`dns_lookup`, `http_check`, `cert_status`) work immediately after step 3 — no integration setup needed.

### Slash commands (type in chat)

| Command | When to use |
|---------|-------------|
| **`/opsphere-welcome`** | Just installed — quick tips and example prompts |
| **`/opsphere-setup`** | First-run OAuth + first integration (step by step) |
| **`/opsphere-reconnect`** | Plugin red, 401 or `invalid_grant` — recover Cursor/Codex OAuth safely |
| **`@reconnect`** | Codex-native session-expiry recovery with silent post-auth verification |
| **`/integration-status`** | See which providers are connected |
| **`/link-account`** | Link/unlink an **external** workspace (Community → upgrade CTA; Personal Workspace is automatic). Org invites with the **same email** may link automatically on Developer+. |
| **`/open-work-context`** | Switch to an **external** linked workspace (paid). Not needed for Community Personal Workspace |

Type **`/opsphere-welcome`** after install for example prompts including subagents (`/outage-triage`, `/endpoint-health`, `/ci-investigator`, `/postmortem-writer`, `/qa-test-investigator`, `/qa-release-readiness`).

No shell scripts run automatically when you open a workspace — you invoke commands and subagents yourself.

**Developers / reviewers:** to test from source before marketplace install, see [docs/INSTALL.md](docs/INSTALL.md#test-locally-before-marketplace-install) (`~/.cursor/plugins/local/opsphere`).

---

## How It Works

Remote MCP: Cursor calls **one endpoint** — `https://mcp-cursor.opsphere.io/mcp`. See [docs/REMOTE-MCP-ARCHITECTURE.md](docs/REMOTE-MCP-ARCHITECTURE.md) for the full flow and domain list.

Cursor Automations use a separately authorized workload resource so their execution budget cannot be activated by prompt text or shared with interactive sessions. See [docs/CURSOR-AUTOMATIONS.md](docs/CURSOR-AUTOMATIONS.md).

```
You (Cursor chat)
      │
      ▼
Opsphere plugin (rules, skills, MCP config)   ← MIT bundle; guides the agent
      │   OAuth2 Bearer token (Cursor-managed)
      ▼
mcp-cursor.opsphere.io/mcp      ← ALL tool execution happens here
      │
      ├── Datadog / Vercel / GitHub / AWS / …  (server-side only)
      └── DNS / HTTP / TLS built-ins
```

### MCP resources (gateway)

After Connect, the gateway exposes **11 read-only MCP resources** (policies, catalog, playbooks; plus Hub-only `opsphere://hub/*` when on Connection Hub). They complement tools — you do not need a resource per integration.

| Resource | Purpose |
|----------|---------|
| `opsphere://rules/operational` | Tool catalog + your tenant scope (injected into server instructions) |
| `opsphere://tools/catalog` | Enabled modules + prompt list (JSON) |
| `opsphere://playbooks/index` | Guided workflows — outage, pipeline, SonarQube, Cloudflare audit, Bedrock agents (`investigate-bedrock-agent`), … |
| `opsphere://tenant/account-context` | Full cloud-catalog context per account (infra names, regions, capabilities) |
| `opsphere://hub/active-context` | **Hub only** — active `context_id` and linked connection for this MCP session |
| `opsphere://hub/connections` | **Hub only** — linked organization workspaces (same as `ops_accounts_list`) |
| `opsphere://policies/*` | Change approval, secrets handling, incident response |
| `opsphere://taxonomy/severity` | SEV1–4 severity taxonomy |
| `opsphere://inventory/critical-assets` | Brands, accounts, regions, apps inventory |

The plugin rule [`onboarding-guide.mdc`](rules/onboarding-guide.mdc) tells the agent when to fetch these vs calling tools directly. Details: **[docs/TOOLS.md#mcp-resources](docs/TOOLS.md#mcp-resources)**.

---

## Subagents

Opsphere ships **specialized subagents** in [`agents/`](agents/). Invoke them in chat with **`/agent-name`** (e.g. `/endpoint-health`) or ask the main agent to use them. They run on the same remote MCP gateway; output is a structured report back to your thread.

Subagents use advertised tools and respect the active workspace's plan, configuration and execution permissions — no hardcoded tenant or org. Visibility is not authorization. With stable discovery enabled, switching workspace does not require reconnecting; use `ops_my_usage` and `ops_list_integrations` to check actual availability. When details are missing (hostname, repo, incident timeline), agents ask before running tool calls.

| Subagent | Invoke | Plans | Read-only | What it does |
|----------|--------|-------|-----------|--------------|
| [**outage-triage**](agents/outage-triage.md) | `/outage-triage` | All | Yes | Multi-step **incident triage**: alerts, edge (DNS/HTTP/TLS), deploys, logs, K8s/ArgoCD when available. Structured verdict + evidence. |
| [**endpoint-health**](agents/endpoint-health.md) | `/endpoint-health` | All | Yes | **Single host/URL** check: DNS → HTTP → TLS (+ optional TCP, DNSSEC, Cloudflare, Pingdom on paid catalogs). |
| [**ci-investigator**](agents/ci-investigator.md) | `/ci-investigator` | When CI diagnose tools are entitled and advertised | Yes | **Failed CI**: GitHub Actions + Bitbucket diagnose, PR/deploy correlation. Missing tools produce plan/configuration guidance. |
| [**postmortem-writer**](agents/postmortem-writer.md) | `/postmortem-writer` | All | No* | **Post-mortem / RCA** draft; optional `memory_store` (`scope=incident`) after you approve. Asks for timeline, impact, action items. |
| [**qa-test-investigator**](agents/qa-test-investigator.md) | `/qa-test-investigator` | All | Yes | Designs focused tests, investigates suspected defects, and returns traceable evidence plus a ticket-ready bug report. |
| [**qa-release-readiness**](agents/qa-release-readiness.md) | `/qa-release-readiness` | All | Yes | Assesses one release against matching CI, test, deployment, endpoint, and observability evidence. |

\* *Writes only to **operational memory** when you confirm — no infra mutations (no deploys, cache purge, workflow dispatch).*

### When to use which

| You want… | Use |
|-----------|-----|
| Site down, many services, or full incident flow | `/outage-triage` or `macro_outage_triage` (Team+) |
| One URL: up? DNS? cert expiry? | `/endpoint-health` or `macro_endpoint_health` (Team+) |
| Pipeline or GitHub Actions failed (paid) | `/ci-investigator` |
| Post-mortem or save lessons learned after resolution | `/postmortem-writer` |
| Test a feature or determine whether a behavior is a bug | `/qa-test-investigator` |
| Decide whether a specific release is ready to promote | `/qa-release-readiness` |
| One quick `http_check` or log search | Main chat — no subagent |

Plan details and subagent rows: **[docs/PLANS.md](docs/PLANS.md)**. CI blocked on Community: **[docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)**.

---

## Rules, skills & commands

The plugin bundle is **markdown and JSON only** — agent guidance, skills, and MCP configuration. Tool implementations live on the gateway.

| Layer | Path | Role |
|-------|------|------|
| **Always-on rule** | [`rules/onboarding-guide.mdc`](rules/onboarding-guide.mdc) | Tool catalog, integration triggers, **subagent delegation**, macro workflows, Community error codes (`TRIAL_EXPIRED`, `RATE_LIMIT_EXCEEDED`, `READ_ONLY_PLAN`, `SINGLE_ENVIRONMENT_ONLY`), memory hygiene, AWS (IAM keys, not SSO), credential rules |
| **Skills** | [`skills/configure-integration/`](skills/configure-integration/) | Step-by-step provider setup → `ops_configure_integration` |
| | [`skills/set-work-context/`](skills/set-work-context/) | Tenant work context (`ops_set_work_context`) |
| | [`skills/link-account/`](skills/link-account/) | Connection Hub — link/unlink external workspaces; org invites may auto-link on same email (Developer+) |
| | [`skills/open-work-context/`](skills/open-work-context/) | Switch to an external linked workspace (paid); not needed for Community Personal Workspace |
| | [`skills/run-macro-workflows/`](skills/run-macro-workflows/) | Team+ composite `macro_*` tools (outage, endpoint, env health) |
| **Commands** | [`commands/`](commands/) | `/opsphere-welcome`, `/opsphere-setup`, `/opsphere-reconnect`, `/opsphere-connect-another-client`, `/integration-status` |
| **Subagents** | [`agents/`](agents/) | Focused investigation and post-mortem flows (table above) |

The onboarding rule tells the main agent **when to delegate** vs handle inline, to call `ops_my_usage` before premium subagents when plan is unknown, and **not** to paste secrets outside the configure flow.

> **Claude Code** does not load `rules/*.mdc` as always-on context — see [Claude Code](#claude-code) above for the `opsphere-onboarding` skill substitute and `/opsphere:` / `@agent-opsphere:` namespacing.

---

## Supported Integrations

| Provider | What you can do | Credentials needed |
|---|---|---|
| **Datadog** | Search logs · count errors by service · check synthetics | API Key + App Key |
| **Vercel** | Latest deploys · project status · env vars | API Token |
| **Railway** | Projects · services · deployments · logs · metrics · env names · incident diagnosis | API token (account, workspace, or project) |
| **GitHub** | Repo discovery · summary · Actions runs · PRs | Personal Access Token; optional default org |
| **Bitbucket** | Pipeline list · pipeline diagnosis · PR search | App Password |
| **Cloudflare** | Zone/DNS status · firewall events · cache purge history · cache analytics · URL cache probe | API Token |
| **Jira** | Issue search · issue detail · comments | API Token |
| **Sentry** | Issues list · issue search · project stats | Auth Token |
| **SonarQube** | Quality gate · measures · issues · hotspots (paid) | Token + host URL |
| **Algolia** | Index inventory · search · record lookup · API logs (paid); global status/incidents built-in | App ID + restricted API key |
| **AWS** | Identity check · read-only CLI · Bedrock Agent / Lambda diagnose (paid `aws` module) | Access Key + Secret Key |
| **Network (built-in)** | DNS lookup · HTTP check · TLS cert · TCP · Algolia platform status | Nothing — always works |

### AWS with the plugin

The Community setup uses **IAM Access Key + Secret Access Key**. Paid workspaces can instead use admin-configured AWS SSO when the workspace Cloud Catalog contains the profile and the required module is enabled. Local `aws sso login` on your laptop never supplies the remote gateway. The `aws` module owns device login, STS, and AWS query tools; the separate `aws-sessions` module owns session preflight/status/revoke/logout. Enabling one does not enable the other.

On **paid plans** with the `aws` module enabled, Opsphere can **diagnose Amazon Bedrock Agents** (not Agent Core): `aws_bedrock_agent_diagnose` for agent status, aliases, action groups, IAM, knowledge bases, and findings → `aws_lambda_agent_diagnose` for each backing Lambda → optional CloudWatch logs. Guided MCP prompt: **`investigate-bedrock-agent`** (listed in `opsphere://playbooks/index`). Details: [docs/TOOLS.md](docs/TOOLS.md#aws_bedrock_agent_diagnose).

> Tool availability is dynamic. The gateway combines plan entitlements, tenant module settings, integration configuration, runtime, and security policy. Check the current `tools/list`; paid does not mean a fixed full catalog.

---

## Example Prompts

| You say | What happens |
|---|---|
| `"Configure my Datadog"` | Guided setup: asks for API Key + App Key, configures and tests in one flow |
| `"Check DNS for example.com"` | Runs `dns_lookup` across Google, Cloudflare, and system resolvers |
| `"Is api.mycompany.com up?"` | Structured check: **`/endpoint-health`** (DNS + HTTP + TLS); or inline tools for a single probe |
| `"Is the site down?"` / widespread outage | **`/outage-triage`** or **`macro_outage_triage`** (Team+) — multi-step incident report |
| `"How is PRE doing?"` / env health | **`macro_env_health`** (Team+) when in `tools/list` |
| `"Write a post-mortem for today's outage"` | **`/postmortem-writer`** — draft + optional incident memory |
| `"Show my latest Vercel deploys"` | Vercel-only: last deployments with status, branch, timestamp |
| `"What's the status of my Railway project?"` | `railway_project_status` or `railway_health_summary` (when Railway module enabled) |
| `"Diagnose my Railway production outage"` | `railway_incident_diagnosis` → `railway_logs` |
| `"Configure my Railway"` | Guided setup: account, workspace, or project API token |
| `"What was the last deployment?"` / `"¿Último despliegue?"` | **`deployment_status(scope=auto)`** — Vercel, CI, GitOps, S3+CloudFront, ECS from catalog |
| `"Search Datadog logs for payment errors in the last hour"` | Queries Datadog Logs v2 with your filter |
| `"What's failing in Sentry right now?"` | Lists unresolved issues by severity |
| `"Diagnose the failed Bitbucket pipeline"` | Community: `bb_pipeline_diagnose` inline; paid: delegate **`/ci-investigator`** for full report |
| `"Why did GitHub Actions fail on main?"` | Paid: **`/ci-investigator`**; Community: `ghe_actions_latest` or upgrade at [pricing](https://opsphere.io/pricing) |
| `"Find Jira issues assigned to me"` | Searches Jira with JQL and returns summaries |
| `"What GitHub Actions ran on main today?"` | Lists latest workflow runs with status |
| `"Why did SonarQube fail on main?"` | `sq_last_scan_summary` or `sq_quality_gate_status` → `sq_issues_search` (when SonarQube module enabled) |
| `"Find this SonarCloud project"` (paste URL) | `sq_projects_search(q=<URL>)` → `sq_last_scan_summary` |
| `"Summarize acme/backend on GitHub"` | `ghe_repo_summary(repo=acme/backend)` — github.com needs only `GHE_TOKEN` |
| `"What repositories can I access?"` | `ghe_org_repos` using the active workspace default org; repo-specific calls prefer `owner/name` |
| `"Is Algolia having an outage?"` | `alg_status` + `alg_incidents` (built-in — no setup) |
| `"Why is this SKU missing from search?"` | `alg_object_get` → `alg_search` (when Algolia module enabled) |
| `"Configure my Algolia"` | Guided setup: App ID + restricted Search API key (not Admin) |
| `"Show my usage"` | Displays plan, trial status, and daily tool calls |
| `"Which integrations do I have set up?"` | Lists configured vs. pending providers |
| `"I accepted my company invite — is my workspace linked?"` | `ops_accounts_list` — same email + Developer+ Hub often links automatically at accept; otherwise `/link-account` |
| `"Configure my AWS"` | Guided IAM key setup (Access Key + Secret Key — not SSO) |
| `"List my S3 buckets"` | Read-only `aws_cli_query` using configured keys (no SSO step) |
| `"What's wrong with Bedrock agent AGENT12345?"` | `aws_bedrock_agent_diagnose` → `aws_lambda_agent_diagnose` per action-group Lambda; prompt `investigate-bedrock-agent` (paid `aws` module) |
| `"Do we have memory about this outage?"` | `memory_search` (when the memory module is enabled for your tenant) |
| `"Save this investigation for next time"` | `memory_store` — short distilled summary, not raw logs |

> **Operational memory:** recall and save session notes when your tenant has the `memory` module enabled. See [docs/TOOLS.md](docs/TOOLS.md#operational-memory).

---

## Screenshots

### Getting started

| | |
|---|---|
| ![Command menu](assets/screenshots/command-menu.png) | ![Opsphere setup](assets/screenshots/opsphere-setup.png) |
| *Type `/opsp` in the chat to access Opsphere commands.* | *`/opsphere-setup` guides you through authentication step by step.* |
| ![OAuth login](assets/screenshots/oauth-login.png) | ![OAuth signup](assets/screenshots/oauth-signup.png) |
| *Sign in with your existing account — browser-based OAuth2.* | *New user? Create a free account in seconds — no credit card required.* |
| ![OAuth redirect](assets/screenshots/oauth-redirect.png) | ![Connected](assets/screenshots/connected-success.png) |
| *Cursor captures the OAuth callback automatically.* | *Connected — Community, Personal Workspace Active.* |

### Tools in action

| | |
|---|---|
| ![DNS diagnosis](assets/screenshots/dns-diagnosis.png) | ![Integration status](assets/screenshots/integration-status.png) |
| *`dns_lookup` resolves a domain across Google, Cloudflare, and system resolvers simultaneously.* | *`/integration-status` shows which providers are active and what tools they unlock.* |

---

## Community Plan (free trial)

Opsphere includes a **30-day Community trial** with no credit card required:

- **Personal Workspace automatic** after Sign up free / login — operational immediately
- **Organization workspaces:** if your company invited you and you accept with the **same email** as your Connection Hub on a **Developer** (or higher) plan, that workspace is usually **linked automatically** — check with `ops_accounts_list`. Use **`/link-account`** when emails differ or you need to link manually.
- **Community operational catalog** (gateway is source of truth; client UIs may display a different count)
- **100 tool calls per day** (resets at midnight UTC)
- **Core integrations** (Datadog, Vercel, GitHub, Bitbucket, Cloudflare, Sentry, Jira, AWS, … when allowed by plan)
- **Network diagnostics** (`dns_lookup`, `http_check`, `cert_status`) — no setup required
- **Subagents (all plans):** `/outage-triage`, `/endpoint-health`, `/postmortem-writer`, `/qa-test-investigator`, `/qa-release-readiness`; `/ci-investigator` is **paid only**
- **`ops_my_usage`** — plan, trial, Personal Workspace, Work Context (separate), usage, integrations, upgrade link

After your trial, upgrade at [opsphere.io/pricing](https://opsphere.io/pricing) for expanded catalog, unlimited daily calls, write access, external workspaces, and premium providers (Kubernetes, ArgoCD, Azure, Akamai, Pingdom, …).

Full comparison: **[docs/PLANS.md](docs/PLANS.md)**.

---

## Security & Trust

Opsphere is a **remote MCP SaaS**: this repo is the open-source Cursor plugin bundle (MIT); tool execution and credential storage run on [mcp-cursor.opsphere.io](https://mcp-cursor.opsphere.io).

| Topic | Summary |
|-------|---------|
| **Authentication** | OAuth 2.0 + PKCE via Cursor Connect — no secrets in the plugin bundle |
| **Credentials** | Sent **only** via `ops_configure_integration`; encrypted at rest on gateway; **never** in plugin repo or Cursor plugin files |
| **Transport** | HTTPS only; credential values not logged; `ops_list_integrations` shows masked previews only |
| **Your code** | Not sent to Opsphere unless you paste it in chat |
| **Revocation** | Revoke the intended OAuth session through support. Disconnecting MCP or removing an integration does not revoke that client session. See [multiclient recovery](docs/MULTICLIENT-SUPPORT.md). |
| **Bundle hygiene** | Markdown + JSON only — **no secrets, no install hooks, no exfiltration code** in the plugin package |

**Automated verification (public repo):** every push/PR runs [`scripts/ci-validate.sh`](scripts/ci-validate.sh) (manifest + hygiene checks) and **Gitleaks** (full-history secret scan) via [`.github/workflows/ci.yml`](.github/workflows/ci.yml). Run locally: `npm test`.

**Optional local review:** when an `ops-review` command is installed, the pre-push hook validates its local review evidence before running the existing checks. Contributors without that command keep the standard checks. This optional integration does not bundle private rules, call a model, or add a GitHub Actions job.

> Cursor security review: *"Security agent confirmed no secrets, no install hooks, no exfiltration in bundle."*

Full details: **[SECURITY.md](SECURITY.md)** (encryption, retention, isolation, vulnerability reporting). Marketplace copy-paste: **[docs/SECURITY-AND-TRUST.md](docs/SECURITY-AND-TRUST.md)**.

**Legal:** [Privacy Policy](https://opsphere.io/privacy) · [Terms of Service](https://opsphere.io/terms) · [docs/PRIVACY.md](docs/PRIVACY.md)

---

## Troubleshooting

<details>
<summary>No Connect button / tools not visible</summary>

- Open **Cursor Settings → MCP** and look for the Opsphere entry. If there is no Connect button, try reloading the window (`Cmd+Shift+P → Reload Window`).
- Check gateway reachability: `curl https://mcp-cursor.opsphere.io/health`
- If the gateway is down, check [status.opsphere.io](https://status.opsphere.io).

</details>

<details>
<summary>401 Unauthorized</summary>

- Your access token has expired (tokens last 24 hours).
- In **Cursor Settings → MCP**, click **Connect** to open a new browser sign-in window and renew automatically.

</details>

<details>
<summary>TRIAL_EXPIRED error</summary>

- Your 30-day free trial has ended.
- Upgrade at [opsphere.io/pricing](https://opsphere.io/pricing) to continue.
- Re-logging in will not fix this — it is a subscription state, not an auth issue.

</details>

<details>
<summary>RATE_LIMIT_EXCEEDED error</summary>

- You have reached your daily limit of 100 tool calls.
- The limit resets at midnight UTC.
- Say _"Show my usage"_ to check remaining calls via `ops_my_usage`.
- Upgrade at [opsphere.io/pricing](https://opsphere.io/pricing) for unlimited calls.

</details>

<details>
<summary>"Missing credentials" error for a tool</summary>

- The integration for that provider is not yet configured, **or** it may require an upgrade / be unavailable on your plan.
- Run `/integration-status` (or `ops_list_integrations`) and only say _"Configure my [Provider]"_ for providers listed under **available to connect**.
- If the provider shows **requires upgrade** or **beta**, do not treat it as a missing-credentials-only problem.

</details>

See [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) for the full guide.

---

## Codex / ChatGPT

Opsphere is also packaged as a **Codex plugin** (same remote gateway as Cursor). Version **1.0.25** lives in `.codex-plugin/plugin.json` — independent from the Cursor marketplace version in `.cursor-plugin/plugin.json`.

### Quick start (Codex CLI)

```bash
git clone https://github.com/opsphere-io/opsphere-plugin.git
cd opsphere-plugin
./scripts/codex-install.sh      # optional: ChatGPT desktop local marketplace
./scripts/codex-mcp-config.sh     # ~/.codex/config.toml (User-Agent + client_id)
npx @openai/codex mcp login opsphere
```

Verify: ask Codex to call **`ops_my_usage`** or use **`@configure-integration`**.

### Skills (`@` in Codex chat)

| Skill | Use when |
|-------|----------|
| `@incident-investigation` | Outages, downtime, widespread 5xx |
| `@endpoint-health` | Single URL up/down, DNS, TLS expiry |
| `@ci-investigation` | Failed GitHub Actions / Bitbucket / GitLab pipelines |
| `@postmortem-writer` | RCA / post-mortem after an incident |
| `@configure-integration` | Connect Datadog, Vercel, AWS, etc. |
| `@set-work-context` | Account work context (Team plans) |
| `@configure-deployment-catalog` | Deployment sources (Community vs Team) |
| `@run-macro-workflows` | Team/Enterprise macro workflows |
| `@plan-and-usage` | Plan limits and conversational usage summary |
| `@link-account` | Link external organization workspaces (paid) |
| `@open-work-context` | Switch to a linked external workspace (paid) |
| `@reconnect` | Recover stale MCP OAuth sessions |
| `@qa-test-investigation` | QA cases and bug evidence |
| `@qa-release-readiness` | Traceable release go/no-go |
| `@noibu-analytics` | Noibu store health (Store Pulse text), KPIs, domains, issues (`preset: checkout`, broker aliases, console links) — OAuth in Admin (module `noibu`); see `skills/noibu-analytics/references/opsphere-broker-aliases.md` |

Codex validates **14** of the **18** root skills in CI; the full catalog is in [docs/PLUGIN-INVENTORY.md](docs/PLUGIN-INVENTORY.md).

**Subagents** (`agents/`, six read-only) are separate from skills: `/outage-triage`, `/endpoint-health`, `/ci-investigator`, `/postmortem-writer`, `/qa-test-investigator`, `/qa-release-readiness` (Claude: `@agent-opsphere:<name>`). Keep `agents/` and `skills/` in sync when editing; several names overlap by design.

Full install paths (desktop marketplace, troubleshooting): **[docs/INSTALL.md](docs/INSTALL.md#codex--chatgpt)** · **[docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md#codex--chatgpt-cli)** · Codex client README: **[opsphere-codex/](opsphere-codex/README.md)**

---

## Claude Code

Opsphere is also packaged as a **Claude plugin** for Claude Code, claude.ai and Cowork (same remote gateway as Cursor and Codex). The plugin lives in **[`opsphere-claude/`](opsphere-claude/README.md)**, the folder submitted to Anthropic's plugin directory. Version **1.1.0** is set in `opsphere-claude/.claude-plugin/plugin.json`, independent from the Cursor and Codex manifests. MCP configuration is `opsphere-claude/.mcp.json` (`"type": "http"`, camelCase `oauth.clientId: claude-mcp`; not compatible with Codex's `.codex.mcp.json`).

`opsphere-claude/skills/` and `opsphere-claude/agents/` are **generated** from the shared root `skills/`, `commands/` and `agents/` by `npm run sync:claude-package` (Claude-specific wording comes from `scripts/claude-package/`). Never edit them by hand; CI fails on drift. Maintainer guide: [docs/CLAUDE-CODE-PLUGIN.md](docs/CLAUDE-CODE-PLUGIN.md).

### Quick start (Claude Code CLI)

**From the marketplace** (`.claude-plugin/marketplace.json` → `./opsphere-claude`):

```bash
claude plugin marketplace add opsphere-io/opsphere-plugin
claude plugin install opsphere@opsphere
```

**From source** (local testing without installing):

```bash
git clone https://github.com/opsphere-io/opsphere-plugin.git
cd opsphere-plugin
claude --plugin-dir ./opsphere-claude
```

Inside Claude Code:

```
/reload-plugins                     # after pulling changes
/mcp                                # plugin:opsphere:opsphere → Connected (or Authenticate)
/opsphere:opsphere-welcome
```

Re-authenticate from a shell with `claude mcp login plugin:opsphere:opsphere`. In claude.ai, Claude Desktop or Cowork, connect from **Customize → Plugins → Opsphere → Connectors**.

### Skills and subagents (`/opsphere:` and `@agent-opsphere:` in Claude)

The manifest `name: opsphere` namespaces every skill and subagent:

| Concept | Cursor | Codex | Claude |
|---------|--------|-------|--------|
| Skill invoke | `/opsphere-welcome` | `@opsphere-welcome` | `/opsphere:opsphere-welcome` |
| Agent invoke | `/outage-triage` | `@incident-investigation` | `@agent-opsphere:outage-triage` (Claude Code, Cowork) |
| Connect MCP | Settings → Extensions | `codex mcp login` | `/mcp` (Claude Code) or the plugin's **Connectors** tab |
| Reload after edits | Reload Window | new Codex task | `/reload-plugins` |

The Claude package ships **22** skills (the 18 root skills plus `execution-budget`, `integration-status`, `opsphere-setup` and `opsphere-welcome` converted from commands) and **6** agents. It has no `commands/`: commands that duplicate a skill are left out, so `/opsphere:opsphere-reconnect` is now `/opsphere:reconnect`. Claude has no always-on rule mechanism; the closest substitute is the `opsphere-onboarding` skill, invoked with `/opsphere:opsphere-onboarding`.

---

## Data & privacy

| Topic | Detail |
|-------|--------|
| **Sent to Opsphere** | OAuth tokens (via Cursor), tool parameters, integration credentials **only via `ops_configure_integration`**, usage metadata |
| **Not stored locally** | Integration secrets never persist in this repo, the plugin bundle, or workspace plugin files |
| **Not sent** | Your workspace source code (unless you paste it in chat) |
| **Stored server-side** | Integration credentials encrypted per tenant on Opsphere; audit events for configure/remove (no secret values in logs) |
| **Full policy** | [docs/PRIVACY.md](docs/PRIVACY.md) · [opsphere.io/privacy](https://opsphere.io/privacy) |

---

## Uninstall & revoke access

1. **Remove plugin**: Cursor Marketplace → uninstall, or remove the plugin from your team marketplace.
2. **Disconnect MCP**: Cursor Settings → MCP → disable/remove **Opsphere**.
3. **Revoke integrations**: say _"Remove my Datadog integration"_ or use `ops_remove_integration`.
4. **Account deletion**: email [contact@opsphere.io](mailto:contact@opsphere.io).

Removing the plugin does not automatically delete your Opsphere account or server-side credentials.

---

## Links

- **Website**: [opsphere.io](https://opsphere.io)
- **Pricing**: [opsphere.io/pricing](https://opsphere.io/pricing)
- **Status**: [status.opsphere.io](https://status.opsphere.io)
- **Support**: [contact@opsphere.io](mailto:contact@opsphere.io)
- **Architecture (remote MCP)**: [docs/REMOTE-MCP-ARCHITECTURE.md](docs/REMOTE-MCP-ARCHITECTURE.md)
- **Codex publish (Fase 5)**: [docs/PRE-PUBLISH-AUDIT.md](docs/PRE-PUBLISH-AUDIT.md) · [docs/CODEX-TEST-CASES.md](docs/CODEX-TEST-CASES.md)
- **Skills & subagents inventory**: [docs/PLUGIN-INVENTORY.md](docs/PLUGIN-INVENTORY.md)
- **Plans & subagents**: [docs/PLANS.md](docs/PLANS.md)
- **Tool reference**: [docs/TOOLS.md](docs/TOOLS.md)
- **Security & Trust**: [SECURITY.md](SECURITY.md) · [docs/SECURITY-AND-TRUST.md](docs/SECURITY-AND-TRUST.md)
- **Privacy**: [docs/PRIVACY.md](docs/PRIVACY.md) · [opsphere.io/privacy](https://opsphere.io/privacy)
- **Security policy (vulnerabilities)**: [SECURITY.md](SECURITY.md)
- **Terms**: [opsphere.io/terms](https://opsphere.io/terms)

---

## License

MIT — see [LICENSE](LICENSE).

---

Opsphere is an independent product; not affiliated with or endorsed by Cursor/Anysphere.

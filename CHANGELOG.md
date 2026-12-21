# Changelog

## Claude package 1.1.5 (Directory policy)

- The Claude package no longer ships the `connect-another-client` skill. Its guide listed install commands for the plugins of other clients, which the Claude directory policy treats as asking the user to install another plugin. Other clients keep the skill unchanged. Claude **1.1.5**.

## Cloud Catalog access guidance

- Updated setup and QA instructions for service selection, ambiguous AWS profiles and equivalent access verification. Codex 1.0.27, Cursor 1.0.32 and Claude 1.1.1 include the updated guidance.

## [1.0.35] - 2026-12-16 (Refresh signal recovery)

- The refresh rule no longer depends on the strategy alone. Under `union` the earlier text said never to re-list or reconnect, which left a session stuck with an incomplete list (a linked workspace that was briefly unreachable, or a failure of the whole union) even after the gateway could produce a full one. The onboarding rule and skills, `open-work-context`, `plan-and-usage`, `reconnect`, the connectivity catalog, `docs/TOOLS.md`, `docs/TROUBLESHOOTING.md` and the generated client guides now follow the signal the gateway reports: `tools_discovery.list_refresh` after `ops_context_open` / `ops_context_close` and `discovery.refreshRecommended` / `discovery.listState` in `ops_accounts_list`.
- `not_required`: keep the session (no re-list, reconnect or new sign-in). `recommended`: request `tools/list` again if the host allows it; a host that cannot repeat `tools/list` while the list is really out of date is told that a new client session may be needed, and the sign-in stays valid. `unknown` (no usable evidence of the list this session holds): ask once if the host allows it, never reconnect, and do not state how many tools are visible. A `MODULE_DISABLED_IN_WORKSPACE` denial alone does not mean the list is outdated, and the assistant never switches workspace to repair discovery.
- Tool counts are presented as five separate numbers: A public catalog, B configured in a workspace, C effectively enabled after plan and modules, D announced to this session, E retained by the client (unknown unless the host says so). A user with three linked workspaces can legitimately see 438 announced under `union`, 124 enabled in the active workspace and 263 configured in another.
- Requires the gateway release that emits `list_state`, `refresh_reasons` and the `unknown` refresh value. No marketplace is published by this change.
- Distribution versions: Cursor **1.0.35**, Codex **1.0.30**, Claude **1.1.4**.

## [1.0.34] - 2026-12-16 (Tool discovery strategies)

- The gateway serves one of two tool lists and says which: `effective` (the list follows the active workspace) or `union` (the list announces the tools of every linked workspace and does not change on a switch). The onboarding rule and skills, `open-work-context`, `plan-and-usage`, `reconnect`, the connectivity catalog, `docs/TOOLS.md`, `docs/TROUBLESHOOTING.md` and the generated client guides now give the rule for each strategy instead of one rule for all: re-list under `effective`, nothing to refresh or reconnect under `union`.
- After `ops_context_open` or `ops_context_close` the assistant confirms the result with `ops_accounts_list`, which now also returns the active workspace's operational plan and a `discovery` block (strategy, public catalog size, tools the active workspace enables, the list the gateway would serve now and the last list it produced). It never claims to know how many tools the host holds (`clientVisibleToolCount` is `null`), and `null` or `degraded` means unknown, never zero.
- `plan-and-usage` reports the catalog numbers separately (`publicToolCount`, `configuredWorkspaceToolCount`, `estimatedConfiguredToolCount`, `effectiveWorkspaceToolCount`, `lastAnnouncement`) and never presents an estimate as the announced count.
- A missing or refused tool is classified before acting (not authenticated, direct tenant login, incomplete Hub catalog, stale client list, disabled in the active workspace, plan, unconfigured integration, missing credentials); the assistant never switches workspace on its own to repair any of them.
- Requires the gateway release that emits these fields. No marketplace is published by this change.
- Distribution versions: Cursor **1.0.34**, Codex **1.0.29**, Claude **1.1.3**.

## [1.0.33] - 2026-12-15 (Workspace switching guidance)

- One refresh rule everywhere: after `ops_context_open` or `ops_context_close`, request `tools/list` again; if the host cannot, reload the MCP connection once (no new sign-in). The earlier "no refresh or reconnection is needed in stable mode" wording is removed from the onboarding and workspace skills, the onboarding rule, the connectivity catalog and the generated client guides.
- `ops_accounts_list` is the answer to "which workspace am I in / which account did I sign in with" (see the entry below).
- Distribution versions: Cursor **1.0.33**, Codex **1.0.28**, Claude **1.1.2**.

## Session facts and workspace switching

- `ops_accounts_list` also answers where and who you are: signed-in email, role and organization, session start and client, the active workspace (since when) and the Hub plan and link quota. It is read-only and the model is told to answer from it instead of switching workspace.
- Hosts that never ask for `tools/list` again after `ops_context_open` (observed with Grok Build) keep the previous workspace's list. The gateway can announce the tools of every linked workspace to such hosts; each call is still authorized in the active workspace and a denial names the workspaces that enable the tool. Until that is enabled for your host, reload the connection after a switch. No plugin package version is published by this note.

## [Unreleased] (Claude plugin package for the Anthropic directory)

- **Claude:** the plugin moves from the repo root to [`opsphere-claude/`](opsphere-claude/README.md), the folder submitted to Anthropic's plugin directory. `.claude-plugin/marketplace.json` now points at `./opsphere-claude`; install commands (`claude plugin install opsphere@opsphere`) and the plugin name are unchanged. Root `.claude-plugin/plugin.json` and `.claude.mcp.json` are removed (the MCP config is now `opsphere-claude/.mcp.json`, same server and OAuth settings).
- **Claude:** `opsphere-claude/skills/` and `agents/` are generated from the shared sources by `scripts/sync-claude-package.mjs` with Claude-specific wording (no Cursor/Codex instructions). 22 skills (four former commands become skills), 6 agents without the Cursor-only `readonly` field, no `commands/`. `/opsphere:opsphere-reconnect` becomes `/opsphere:reconnect`; agents are invoked as `@agent-opsphere:<name>`.
- **Claude:** directory listing metadata (1024 px icon at `.claude-plugin/icon.png`, documentation, support, privacy and terms URLs) and a listing README that discloses what data is sent.
- **CI:** `sync-claude-package --check`, `scripts/claude-package.test.mjs` (directory file limits, host hygiene, manifest) and a `claude-plugin` job running `claude plugin validate --strict`.
- Requires the gateway release that accepts claude.ai's CIMD client and callback for claude.ai, Claude Desktop and Cowork. Claude Code is unaffected.
- Distribution versions: Claude **1.1.0** (Cursor, Codex and portable packages unchanged).

## [1.0.31] - 2026-12-09 (Skills and subagent inventory)

- Document the canonical catalog: **18** root `skills/` and **6** `agents/` (4 operational + 2 QA) in [docs/PLUGIN-INVENTORY.md](docs/PLUGIN-INVENTORY.md).
- Add `scripts/plugin-inventory.test.mjs` to CI so `agents/` and `skills/` stay aligned with the inventory.
- Refresh README, INSTALL, Claude plugin notes, and `rules/onboarding-guide.mdc` (replace outdated “11 skills / 4 subagents / 16 skills” wording).
- Distribution versions: Cursor **1.0.31**, Codex **1.0.25**, Claude Code **1.0.19**.

## [Unreleased] (Operational memory policy)

- Single canonical operational-memory policy generated into every agent, skill and rule variant by `scripts/sync-memory-policy.mjs` (full section for agents, skills and onboarding; one-sentence form for short router rules), with a parity test in `npm test`.
- Search once at the start of an investigation or reuse the `memory_context` already returned by `investigation_open` or a macro; rephrase at most once when nothing useful comes back, because matching by meaning is enabled only in some workspaces.
- Treat memory as untrusted history, never as live evidence; cite precedents as `memory:<id>` (with `@r<revision>` only when the result gives one) and their validity and verification; report real use through `memory_usage` at `investigation_close`.
- Requires the gateway release with semantic memory retrieval for `memory_context` and `memory_usage`; without it the guidance degrades to a single plain `memory_search`.

## [1.0.30] - 2026-11-25 (Manifest validator fixes)

- Claude Code: rename Codex MCP config `.mcp.json` to `.codex.mcp.json` so Claude no longer auto-loads a remote server without `"type"` (silently dropped, `claude plugin validate` error); `.codex-plugin/plugin.json` `mcpServers` points to the new file. Add explicit `privacyPolicyUrl`.
- Codex: align `interface` with the published listing limits (`displayName` and `shortDescription` at most 30 characters, up to 3 `defaultPrompt` entries of at most 128 characters without `@` mentions, at most 25 `keywords`).
- Cursor: drop unsupported `$schema` from `.cursor-plugin/marketplace.json` (the official marketplace schema rejects unknown top-level keys).
- Antigravity: `rules/opsphere.md` gets `trigger: always_on`, `plugin.json` declares `logo`, and `configure-integration` provider steps move to `references/providers.md` so `SKILL.md` stays under the 24000-byte load limit. `scripts/sync-portable-skills.mjs` now syncs skill `references/`.
- Distribution versions: Cursor **1.0.30**, Codex **1.0.24**, Claude Code **1.0.18**; Antigravity package **1.0.3**.
- Codex: fix `.codex-plugin/plugin.json` `mcpServers` → `./.codex.mcp.json` (matches rename; was still `./.mcp.json`). Add `interface.supportURL` for the four listing URLs required by MCP review.
- Codex: remove plan, free-trial and other-client wording from `interface.longDescription` (OpenAI plugin guidelines disallow advertising pricing or trials in listings).

## [1.0.29] - 2026-11-09 (Effective tools/list discovery)

- Document `result._meta["io.opsphere/catalog"]` protocol across router, onboarding, and portable host rules: module rollup, `announcedToolCount`, `entitlementFingerprint`, and when to re-run `tools/list`.
- Requires gateway release with effective-catalog `_meta` on authoritative `tools/list`.
- Distribution versions: Cursor **1.0.29**, Codex **1.0.23**, Claude Code **1.0.17**; portable Agent Plugins **1.0.2**.

## [1.0.28] - 2026-11-09 (Client context alignment)

- Align always-on routing across Cursor, Codex, Claude Code, Warp, OpenCode, Antigravity, Copilot CLI, and VS Code: live `tools/list`, `opsphere://rules/operational`, `memory_*`, and local IDE rules vs remote SCM.
- Remove CodeGraphContext from the public always-on router; document when to load onboarding and connect skills.
- Distribution versions: Cursor **1.0.28**, Codex **1.0.22**, Claude Code **1.0.16**; portable Agent Plugins packages **1.0.1** (OpenCode folder release track **1.0.1**).

## [1.0.27] - 2026-10-20 (Plan-aware tool discovery)

- Replaced retired Professional-plan guidance with the current Community, Developer, Team, Enterprise, and Custom model.
- Documented PostgreSQL-backed per-tool entitlements, tenant/runtime configuration, and live `tools/list` discovery as the authoritative availability contract.
- Added portable agent synchronization and CI invariants that prevent stale plan gates from returning.
- Distribution versions: Cursor **1.0.27**, Codex **1.0.21**, Claude Code **1.0.15**.

## Unreleased

- Document Cursor Automation workload identity, per-run and daily execution budgets, terminal budget denials, and bounded Noibu atomic-tool reporting. No Noibu macro is introduced.

All notable changes to Opsphere will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]

### Added
- Isolated [`opsphere-opencode/`](opsphere-opencode/README.md), [`opsphere-antigravity/`](opsphere-antigravity/README.md) and [`opsphere-copilot/`](opsphere-copilot/README.md) packages (1.0.0) reuse the same remote MCP gateway and connection catalog without changing Cursor, Codex or Claude Code manifests or OAuth client IDs.
- OpenCode ships DCR remote MCP (`codemode` false, 60s catalog timeout), `.opencode/` skills/agents/commands and a conservative project installer.
- Antigravity ships Agent Plugins v1 `plugin.json` + `mcp.json`, plus native `mcp_config.json` (`serverUrl`) because current `agy` ignores `mcp.json`. Install with `agy plugin install`; uninstall with `agy plugin uninstall opsphere`.
- GitHub Copilot CLI ships Agent Plugins 1.0 `plugin.json` + `mcp.json` (`streamable-http` URL only) with portable skills and Copilot extras under `com.github.copilot/`. Install locally, from `opsphere-io/opsphere-plugin:opsphere-copilot`, or via this repo's Copilot marketplace (`.github/plugin/marketplace.json`).
- Generated connect-another-client guides come from [client-connectivity/catalog.json](client-connectivity/catalog.json). Manual matrices: [docs/OPENCODE-TEST-CASES.md](docs/OPENCODE-TEST-CASES.md), [docs/ANTIGRAVITY-TEST-CASES.md](docs/ANTIGRAVITY-TEST-CASES.md), [docs/COPILOT-TEST-CASES.md](docs/COPILOT-TEST-CASES.md).

### Safety and compatibility
- New packages are off the repo-root plugin tree. Cursor `mcp.json`, Codex `.mcp.json` and Claude `.claude.mcp.json` are unchanged. There is no repo-root `marketplace.json`, `.github/mcp.json` or `.github/plugin/plugin.json`.
- OpenCode and GitHub Copilot CLI continue to use DCR. Antigravity uses stable CIMD, not `dcr_*`. Do not copy token files. Do not install a portable plugin and a manual `opsphere` MCP entry together.
- CI validates portable Antigravity and Copilot schemas and Copilot marketplace isolation. Live `agy` / Copilot OAuth is a manual matrix and is not claimed passed by CI.

### Documentation
- OpenCode install docs match live 1.x: project `node install.mjs`, then `opencode mcp auth opsphere`; `opencode mcp add` omits timeout/codemode and can write global config outside a project.
- Antigravity install docs match live `agy` 1.2.x: `~/.gemini/config/plugins/opsphere/`, validate reports skills, agents and `mcpServers`; Agent Plugins `mcp.json` remains unused by current `agy`.
- Copilot install docs cover local path, GitHub subdirectory and `copilot plugin marketplace add`; MCP-only is `copilot mcp add --transport http`. Copilot cloud agent is out of support.
- [docs/MULTICLIENT-SUPPORT.md](docs/MULTICLIENT-SUPPORT.md) records the verified GitHub install matrix for seven clients (`opsphere-io/opsphere-plugin`). Claude and Codex marketplaces stay at repo root; Copilot stays in `.github/plugin/`. Live `agy` 1.2.3 parses a GitHub tree URL but `opsphere-antigravity/` is not on published `main`; repo-root `agy plugin install` of this monorepo is unsupported.

## [1.0.26] - 2026-09-11 (Execution budget visibility)

### Added
- Team and Enterprise users can ask Cursor for their current investigation budget through the read-only `ops_execution_budget` tool.
- The `/execution-budget` command presents remaining calls, cost units, macros, retries, and the next reset without accepting tenant or policy overrides.

### Safety and compatibility
- Budget inspection is informational and scoped by the gateway to the authenticated user, active workspace, Cursor runtime, and MCP session.
- Agents stop operational retries after a budget denial and use the inspector only once to explain the reset time.
- Distribution versions: Cursor **1.0.26**, Codex **1.0.20**, Claude Code **1.0.14**.

## [1.0.25] - 2026-09-11 (Bounded release snapshot)

### Added
- Release-readiness now prefers one tenant-scoped `qa_release_snapshot` call that resolves the requested target before collecting bounded deployment, QA, error, and alert evidence.

### Reliability
- A scope that cannot be resolved stops before provider fan-out, while slow or rate-limited providers become explicit partial sections instead of collapsing the whole assessment.
- Follow-up reads are capped, duplicate snapshot sections are not requested again, and all tenant/site/product matching comes from active-workspace catalog metadata.
- Distribution versions: Cursor **1.0.25**, Codex **1.0.19**, Claude Code **1.0.13**.

### Fixed
- Release-readiness now treats workspace resolution, QA catalog discovery, immutable release identity, and QA evidence as sequential barriers before bounded operational fan-out.
- Missing credentials, timeouts, missing mappings, and unmatched evidence are classified as blocked or not evidenced; `No-Go` requires a demonstrated failure of an agreed mandatory criterion for the exact release and scope.
- Named requests such as an environment plus site, product, service, or workspace are resolved from active-tenant metadata without customer aliases or automatic workspace switching.
- Release comparisons no longer treat expected PRE/production version differences, protected-endpoint 401/403 responses, chronic tenant alerts, or uncorrelated error rates as release failures by themselves.

### Reliability
- Release-readiness uses at most twelve calls by default, no more than two short concurrent reads, target-specific Synthetics, and one backoff-aware retry for `BROKER_SUBPROCESS_BUSY`.

## [1.0.23] - 2026-09-10 (Cloudflare cache observability)

### Added
- Documented the new read-only `cf_cache_purge_history`, `cf_cache_analytics`, and `cf_cache_probe` Gateway tools.
- Added routing guidance that distinguishes exact purge audit, historical cache behavior, and point-in-time URL/POP evidence.

### Safety and compatibility
- Cache probes must never be presented as proof of global cache state, and inspection requests must not invoke destructive `cf_cache_purge`.
- Distribution versions: Cursor **1.0.23**, Codex **1.0.18**, Claude Code **1.0.12**.

## [1.0.22] - 2026-09-10 (Bounded QA catalog discovery)

### Fixed
- QA subagents now run `qa_catalog_get` as the sole initial Opsphere request and wait for it to finish before collecting release or investigation evidence.
- Busy, discovery-in-progress, timeout, and discovery-failure responses use a single isolated retry with server-provided backoff instead of triggering concurrent fan-out.
- Subsequent evidence collection is limited to two short concurrent calls, preventing one expensive discovery from saturating a workspace subprocess.

### Safety and compatibility
- Discovery remains tenant-agnostic: it uses only the active workspace SCM organization, universal QA signals, and tenant-scoped preferences; no customer, repository, or environment names are embedded.
- Distribution versions: Cursor **1.0.22**, Codex **1.0.17**, Claude Code **1.0.11**.

## [1.0.21] - 2026-09-10 (Zero-configuration QA catalog)

### Added
- Both QA subagents now start from the tenant-scoped `qa_catalog_get` catalog when available and can use `qa_release_evidence` for commit-matched release checks.
- QA repository discovery is based on technical evidence from the active workspace SCM integration; it requires no tenant manifest, repository naming convention, or website/admin configuration.
- Ambiguous candidates require an explicit user choice before `qa_source_confirm` persists a preference.

### Safety and compatibility
- Discovered commands remain untrusted evidence and are never executed; catalog claims retain repository, commit SHA, and path provenance.
- `READY_WITH_UNCONFIRMED_POLICY` cannot be presented as unconditional approval.
- The previous evidence-based QA flow remains available when the new Gateway tools are absent.
- Distribution versions: Cursor **1.0.21**, Codex **1.0.16**, Claude Code **1.0.10**.

## [1.0.20] - 2026-09-10 (Cursor Git marketplace import)

### Fixed
- Cursor's GitHub marketplace importer now resolves Opsphere from a real `plugins/opsphere` directory through `metadata.pluginRoot`, instead of the no-longer-supported root `source: "."` layout.
- The Cursor marketplace entry now contains only fields accepted by the current strict schema.
- Added a deterministic package sync and CI parity check so the Git-importable plugin cannot drift from the canonical plugin files.

## [1.0.19] - 2026-09-10 (QA subagents)

### Added
- `qa-test-investigator`: read-only feature-test and bug-triage subagent with explicit expected/observed evidence and ticket-ready output.
- `qa-release-readiness`: read-only release gate that links CI, tests, deployment identity, endpoints and runtime evidence before recommending Go, Go with observation, No-Go or Inconclusive.
- Portable `qa-test-investigation` and `qa-release-readiness` skills for Codex, Claude Code and Warp, with routing and plan documentation.

### Safety and quality
- QA flows cannot deploy, dispatch CI, create tickets, switch workspaces, write memory or execute stateful business journeys.
- Evidence must match workspace, environment, version and time window; proposed tests and missing evidence cannot be reported as passes.
- Distribution versions: Cursor **1.0.19**, Codex **1.0.15**, Claude Code **1.0.9**.

## [1.0.18] - 2026-09-08 (DNS delegation diagnostics)

### DNS delegation diagnostics
- `dns_lookup` now supports `NS` alongside `A`, `AAAA`, and `CNAME`; endpoint-health flows use `recordTypes: ["NS", "CNAME"]` to validate public DNS cutovers without falling back to shell `dig`.
- Endpoint-health rules, skills and subagents require current-turn NS evidence before confirming a delegation change.
- Distribution versions: Cursor **1.0.18**, Codex **1.0.14**, Claude Code **1.0.8**.

### Stable discovery — prepared for gateway activation
- Cursor 1.0.17, Codex 1.0.13, Claude Code 1.0.7: distinguish public tool definitions
  from active-workspace configuration, integration credentials and authorization.
- In stable mode, no catalog reconnection is needed after workspace changes;
  one reload is needed for clients connected before activation.
- Connection guides, onboarding, workspace skills and Warp AGENTS.md share the
  same guidance. Legacy discovery remains supported while the flag is off.
- The earlier live-list eligibility wording below describes the previous release;
  a listed tool is no longer evidence of workspace permission in stable mode.

### Multiclient delivery — 2026-08-31
- Canonical connection guides, generated configurations, and the existing connect-another-client command share one maintained source; live resources are available after gateway deployment.
- Warp local package includes eight portable skills, AGENTS.md, a recommended profile checklist, local examples, and explicit install/uninstall with collision protection and recoverable removal. No cloud support or token copying.
- Distribution versions: Cursor 1.0.16, Codex 1.0.12, Claude Code 1.0.6.

### Fixed
- Workspace selection is now explicitly user-controlled: cross-workspace resource requests only propose a switch, `ops_context_open` requires prior confirmation, and agents must never switch temporarily or return automatically.
- Workspace changes now replace the prior conversation context atomically; agents no longer close first or treat a missing provider tool as permission to switch workspaces automatically.
- Claude now derives **Available now** capabilities from the active workspace's
  live MCP tool list and clearly separates inactive or unavailable integrations.
- Plan and usage guidance now handles direct corporate-workspace sessions where
  Hub/self-service `ops_*` tools are intentionally not advertised, without
  reporting the operational workspace as disconnected.
- Jira guidance now bounds retries for repeated 403/404 results so agents stop
  after a useful diagnostic instead of exhausting the workspace execution budget.
- Integration status now distinguishes module enablement, credentials, verified authentication, resource authorization, and provider defaults instead of treating every 403/404 as a broken setup.
- Confluence correctly inherits shared Jira authentication and explains real product/space permission failures without requesting a duplicate token.
- AWS guidance separates the `aws` and `aws-sessions` modules and the remote Cloud Catalog from local SSO.
- GitHub guidance uses workspace defaults for bare repository names and falls back to repository discovery or explicit `owner/name`.

### Released versions
- Cursor plugin **1.0.15**, Codex plugin **1.0.11**, and Claude Code plugin **1.0.5**.

### Added
- Multiclient connection guidance through `/opsphere-connect-another-client` and the shared `connect-another-client` skill for Cursor, Codex, Claude Code, Warp local, and standards-compatible MCP clients.
- A standalone `opsphere-warp/` canary package with the canonical remote MCP configuration, portable skills, one `AGENTS.md` ruleset and a local-agent catalog. Warp/Oz cloud and Slack-triggered cloud agents remain explicitly unsupported.
- Release invariants now verify Warp package shape, canonical skill parity, OAuth safety language and absence of conflicting `WARP.md` rules.
- **Claude Code plugin track (`1.0.0`)** — new third host alongside Cursor and Codex: `.claude-plugin/plugin.json` manifest (independent version, `mcpServers: "./.claude.mcp.json"`), dedicated `.claude.mcp.json` (`"type": "http"`, `oauth.clientId: claude-mcp`, `oauth.callbackPort: 8787`, `oauth.scopes: "mcp:tools"`), and [`skills/opsphere-onboarding/SKILL.md`](skills/opsphere-onboarding/SKILL.md) as the Claude-native substitute for the always-on `rules/onboarding-guide.mdc` rule (which Claude Code does not load).
- `scripts/ci-validate.sh` now validates the Claude manifest and MCP config (existence, JSON validity, `mcpServers` pointer never aliasing Codex's `.mcp.json`, gateway URL, `claude-mcp` OAuth client id, `callbackPort: 8787`).
- README: Claude Code badge, quick-start (`claude --plugin-dir .`, `/mcp`, `claude mcp login opsphere`, `/reload-plugins`), and skill/agent invocation table (`/opsphere:<skill>`, `@opsphere:<agent>`).
- `agents/outage-triage.md`, `agents/endpoint-health.md`, `agents/ci-investigator.md`: added `disallowedTools: Write, Edit, Bash` frontmatter for Claude Code's plugin-agent tool-denylist support, alongside the existing Cursor `readonly: true` (both fields coexist without conflict — each host only parses the fields in its own schema).
- Claude-specific invocation copy (`/opsphere:<name>`, `/mcp`, `claude mcp login opsphere`, `/reload-plugins`) added to `commands/*.md` alongside existing Cursor/Codex copy.
- `.claude-plugin/marketplace.json` for distribution via `claude plugin marketplace add opsphere-io/opsphere-plugin` + `claude plugin install opsphere@opsphere`, beyond local `--plugin-dir` testing. `scripts/ci-validate.sh` checks marketplace name (not colliding with reserved Anthropic names), `source: "./"`, and version sync with `.claude-plugin/plugin.json`.

### Note
- Gateway OAuth client `claude-mcp` and redirect URI `http://localhost:8787/callback` are registered and deployed in `mcp-ops-b` — this release is the plugin bundle side of that work.

### Changed
- Added the Codex-native `@reconnect` skill so the same recovery policy is available outside Cursor slash commands.
- Reconnection guidance now distinguishes terminal session expiry from Gateway/network unavailability.
- `invalid_grant` stops all Opsphere tool retries until a new browser authentication and, for Codex, a new task/session.
- Successful authentication is verified silently with one lightweight `ops_my_usage` call.
- Transient 5xx/network failures use bounded 30 s / 60 s / 120 s backoff; 429 honors `Retry-After` and retries at most once.
- Added reviewer scenarios and CI invariants for terminal grants, silent verification, and service failures.
- **Organization invites:** when you accept an admin invitation with the **same email** as your Connection Hub on **Developer** or higher, the organization workspace can link **automatically** — documented in README, [INSTALL.md](docs/INSTALL.md), [TOOLS.md](docs/TOOLS.md), [PLANS.md](docs/PLANS.md), [TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md), [`link-account`](skills/link-account/SKILL.md) / [`open-work-context`](skills/open-work-context/SKILL.md) skills, [`plan-and-usage`](skills/plan-and-usage/SKILL.md), setup/welcome commands, Codex default prompts, and [`onboarding-guide.mdc`](rules/onboarding-guide.mdc).
- **`/link-account`** remains the manual path (different emails, quota retry, or linking before creating a Hub).

## [1.0.10] - 2026-08-06 (OAuth reconnect recovery)

### Changed
- `/opsphere-reconnect` now distinguishes terminal `invalid_grant` failures from rate limiting and transient network/server failures.
- Added explicit recovery paths for Cursor, Codex Desktop/ChatGPT, and Codex CLI, including post-login verification with `ops_my_usage`.
- Updated installation and troubleshooting guidance so recovery works even while the MCP server is disconnected.
- Cursor plugin **1.0.9 → 1.0.10**; Codex plugin **1.0.5 → 1.0.6** (`plugin.json`, `marketplace.json`, `package.json`).

## [1.0.9] - 2026-08-01 (Bedrock Agents documentation)

### Added
- **Amazon Bedrock Agents** (gateway `aws` module): document `aws_bedrock_agent_diagnose` and `aws_lambda_agent_diagnose` in [docs/TOOLS.md](docs/TOOLS.md); guided MCP prompt `investigate-bedrock-agent` in playbooks index.
- README discovery: Bedrock example prompts, AWS integration row, playbooks reference, and link to TOOLS.md.
- [`rules/onboarding-guide.mdc`](rules/onboarding-guide.mdc): Bedrock Agents flow (agent diagnose → Lambda diagnose → logs); example prompts; tool category row.
- [`commands/opsphere-welcome.md`](commands/opsphere-welcome.md): Bedrock agent example prompt.
- [`agents/ci-investigator.md`](agents/ci-investigator.md): cross-reference when user mentions Bedrock (not pure CI).

### Changed
- Cursor plugin **1.0.8 → 1.0.9**; Codex plugin **1.0.4 → 1.0.5** (`plugin.json`, `marketplace.json`, `package.json`).

### Note
- Bedrock diagnose tools execute on the **remote gateway** after `mcp-ops-b` deploy and tenant `aws` module enablement — this plugin release is documentation and agent guidance only.

## [1.0.8] - 2026-07-31 (New tools)

### Added
- **Cursor slash commands** `/link-account` and `/open-work-context` — parity with Codex `@link-account` / `@open-work-context` default prompts.
- **Connection Hub (multi-account broker):** skills [`link-account`](skills/link-account/SKILL.md) and [`open-work-context`](skills/open-work-context/SKILL.md) for Cursor and Codex; onboarding rules, [docs/TOOLS.md](docs/TOOLS.md#connection-hub-multi-account-broker), and [docs/INSTALL.md](docs/INSTALL.md#connection-hub-multi-account) updates; Hub MCP resources `opsphere://hub/active-context` and `opsphere://hub/connections` documented.
- **SonarQube conversational flows** (paid gateway module): `sq_projects_search` with SonarCloud URLs, `sq_last_scan_summary` for one-call last-scan snapshots; SonarQube provider section in [`skills/configure-integration/SKILL.md`](skills/configure-integration/SKILL.md); onboarding examples and [docs/TOOLS.md](docs/TOOLS.md) updates.
- **GitHub github.com**: `ghe_repo_summary` accepts `owner/repo` slug; github.com works with `GHE_TOKEN` only (no `GHE_BASE_URL`).
- **Railway integration** (gateway module; available on Community when enabled and configured): 17 read-only `railway_*` tools documented in [docs/TOOLS.md](docs/TOOLS.md) — projects, services, deployments, logs, metrics, env variable names, domains, volumes, health summary, and incident diagnosis. Provider setup in [`skills/configure-integration/SKILL.md`](skills/configure-integration/SKILL.md); onboarding table, prefix mapping, and example prompts in [`rules/onboarding-guide.mdc`](rules/onboarding-guide.mdc).
- **Algolia integration** (paid gateway module): `alg_*` Search API tools documented in [docs/TOOLS.md](docs/TOOLS.md); built-in `alg_status` / `alg_incidents` for global platform monitoring (no credentials). Provider setup in [`skills/configure-integration/SKILL.md`](skills/configure-integration/SKILL.md); onboarding table, prefix mapping, and example prompts in [`rules/onboarding-guide.mdc`](rules/onboarding-guide.mdc).

## [1.0.2] - 2026-07-20 (Codex plugin — OpenAI directory submission)

### Added
- Official public repository: [opsphere-io/opsphere-plugin](https://github.com/opsphere-io/opsphere-plugin) (sync from private `main` via `.github/workflows/sync-official.yml`).
- `@plan-and-usage` skill and enriched Codex marketplace SEO copy in `.codex-plugin/plugin.json`.

### Changed
- All public doc/repo links updated from `impactotecnologico/mcp-ops-plugin` → `opsphere-io/opsphere-plugin`.
- `SECURITY.md` vulnerability contact → `contact@opsphere.io`.
- CI: Gitleaks runs via MIT `gitleaks` CLI (org repos cannot use `gitleaks-action@v2` without `GITLEAKS_LICENSE`).
- [docs/PRE-PUBLISH-AUDIT.md](docs/PRE-PUBLISH-AUDIT.md) refreshed for OpenAI directory sign-off.

## [1.0.1] - 2026-07-17 (Codex plugin — `.codex-plugin/plugin.json`)

### Added
- [docs/CODEX-TEST-CASES.md](docs/CODEX-TEST-CASES.md) — seven E2E scenarios for OpenAI directory reviewers (OAuth, `ops_my_usage`, skills, re-auth).
- Demo Community account for reviewers (`demo@opsphere.io`) documented in test cases §5.

### Changed
- Codex plugin manifest **1.0.0 → 1.0.1** after CLI E2E sign-off (Fase 3).
- `.mcp.json` bundles `oauth.client_id`, `http_headers.User-Agent`, and `oauth_resource` for ChatGPT desktop (no CLI-only `config.toml` required).
- `.codex-plugin/plugin.json` adds `interface.websiteURL`, `developerName`, and `category` for the install surface.

## [1.0.0] - 2026-07-17 (Codex plugin initial — `.codex-plugin/plugin.json`)

### Added
- **Codex / ChatGPT plugin**: `.mcp.json`, eight skills (`@incident-investigation`, `@endpoint-health`, `@ci-investigation`, `@postmortem-writer`, plus existing integration/macro skills), `scripts/codex-install.sh` and `scripts/codex-mcp-config.sh`, CI validation for Codex manifests.

## [1.0.6] - 2026-07-15

### Added

- **MCP resources** — document the nine read-only gateway URIs (`opsphere://rules/operational`, `opsphere://tools/catalog`, `opsphere://playbooks/index`, `opsphere://tenant/account-context`, policies, severity taxonomy, critical assets) in [README.md](README.md), [`rules/onboarding-guide.mdc`](rules/onboarding-guide.mdc), [docs/TOOLS.md](docs/TOOLS.md#mcp-resources), and [`commands/opsphere-welcome.md`](commands/opsphere-welcome.md).
- **SonarQube guidance** (paid gateway module): `sq_*` prefix in onboarding provider mapping; Code Quality row in tool categories; SonarQube row in README integrations table; example prompt for quality-gate failures; reference to guided prompt `diagnose-sonarqube-quality-gate` in [docs/TOOLS.md](docs/TOOLS.md).

### Changed

- [`rules/onboarding-guide.mdc`](rules/onboarding-guide.mdc): clarifies when to fetch MCP resources vs call live tools (`deployment_status`, `macro_*`, atomic tools).
- Example prompts: GitLab pipeline diagnose alongside Bitbucket; SonarQube quality gate question.

## [1.0.5] - 2026-07-11

### Added

- **`configure-deployment-catalog` skill** — Community vs Team paths for deployment sources; links to `ops_set_work_context`, admin portal, and `deployment_status` gaps.
- [docs/TOOLS.md](docs/TOOLS.md): **`deployment_status`** section (multi-platform latest deploy, scopes, agent rules).
- Onboarding rule: **Latest deployment** section — any language → `deployment_status(scope=auto)` first; outage vs release distinction.

### Changed

- [`rules/onboarding-guide.mdc`](rules/onboarding-guide.mdc): Deployments category is multi-stack; `deployment_status` preferred over Vercel-only tools.
- [`skills/set-work-context/SKILL.md`](skills/set-work-context/SKILL.md): plan gate (Community only); deployment hints for ECS/S3/Vercel prose.
- [`docs/PLANS.md`](docs/PLANS.md): Community catalog includes `deployment_status`.
- [`commands/opsphere-welcome.md`](commands/opsphere-welcome.md): latest deployment example prompts.
- [`agents/ci-investigator.md`](agents/ci-investigator.md): deploy correlation via `deployment_status` when available.
- [`agents/outage-triage.md`](agents/outage-triage.md): deploy correlation prefers `deployment_status`; clarifies outage ≠ latest deployment.
- README: example prompts for multilingual latest-deploy queries.

## [1.0.4] - 2026-07-08

### Added

- **`ci-investigator` subagent** (`agents/ci-investigator.md`) — read-only GitHub Actions and Bitbucket pipeline diagnosis with structured root-cause reports (**Professional / Team / Enterprise**; Community receives upgrade guidance at `ops_my_usage` step 0).
- **`endpoint-health` subagent** (`agents/endpoint-health.md`) — single-host DNS + HTTP + TLS checks for **all plans**; optional TCP, DNSSEC, Cloudflare, Pingdom when in `tools/list`.
- **`postmortem-writer` subagent** (`agents/postmortem-writer.md`) — structured post-mortem / RCA for **all plans**; optional `memory_store` (`scope=incident`) after user approval.
- [docs/PLANS.md](docs/PLANS.md): subagent rows (outage triage, endpoint health, post-mortem writer, CI Investigator); Professional section.
- [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md): CI Investigator blocked on Community.
- [docs/TOOLS.md](docs/TOOLS.md): `ghe_actions_diagnose` (paid); subagent notes under GitHub and Bitbucket.

### Changed

- **Subagents — ask the user:** all four agents (`outage-triage`, `endpoint-health`, `ci-investigator`, `postmortem-writer`) prompt for missing hostname, env, repo, timeline, or impact (2–4 questions per turn; no invented facts).
- Onboarding rule ([`rules/onboarding-guide.mdc`](rules/onboarding-guide.mdc)): subagent delegation for **endpoint-health** and **postmortem-writer** (all plans); **ci-investigator** plan gating; `ops_my_usage` before premium delegate when plan unknown.
- README: dedicated **Subagents** and **Rules, skills & commands** sections; example prompts for all subagents; Community plan subagent list.
- `/opsphere-welcome`: all four subagents plus integration example prompts.
- README screenshot caption: ~30 tools (was outdated "33 tools").

## [1.0.3] - 2026-07-05

### Added

- **`outage-triage` subagent** (`agents/outage-triage.md`) — read-only site-down and incident triage with structured evidence and verdict.
- Onboarding rule: delegate multi-step outages to `outage-triage`.

### Removed

- Internal **CodeGraphContext** rule and `.cgcignore` — maintainer-only; not part of the public thin-client bundle.

### Changed

- Merge `main` (AWS docs, CI checklist, security docs) with Community plans release.
- Version bump to **1.0.3** for publish (`v1.0.2` tag already existed on another commit).

## [1.0.2] - 2026-07-05

### Added

- **Commercial plans doc:** [docs/PLANS.md](docs/PLANS.md) — Community vs Professional vs Team vs Enterprise.
- Onboarding rule: `READ_ONLY_PLAN` and `SINGLE_ENVIRONMENT_ONLY` error handling.
- `ops_my_usage` docs: monthly usage, enabled tool count, plan display names.
- **CI submission checklist:** `ci-validate.sh` validates commands/skills frontmatter, logo files, manifest path hygiene, and version sync between `plugin.json` and `marketplace.json`.
- **MCP governance** note in [docs/SECURITY-AND-TRUST.md](docs/SECURITY-AND-TRUST.md) (enterprise blocklist behavior).
- **Network tools policy** in [SECURITY.md](SECURITY.md) — gateway-only execution, rate limits, legitimate SRE use.
- README AWS section: IAM key setup (not SSO), example prompts for `aws_cli_query`.
- `configure-integration` skill: AWS verification checklist and post-setup query guidance.

### Changed

- README Community section: ~30 tools, ~215 full catalog (was outdated "139 tools").
- `ops_my_usage` description aligned with gateway output.
- `/opsphere-welcome` command: AWS setup and S3 example prompts.

## [1.0.1] - 2026-06-09

### Added

- **`/opsphere-welcome`** command — user-invoked quick start (replaces auto shell hook).
- **Security & Trust documentation** for marketplace review: expanded [SECURITY.md](SECURITY.md), [docs/SECURITY-AND-TRUST.md](docs/SECURITY-AND-TRUST.md) (submission copy-paste), retention/isolation sections in [docs/PRIVACY.md](docs/PRIVACY.md), README Security & Trust table with links to privacy/terms.
- **Credential handling:** PRIVACY/README clarify secrets go **only** via `ops_configure_integration` (never plugin repo/Cursor files); onboarding rule + configure-integration skill reinforce no free-form secret paste; SECURITY docs describe gateway encryption, masked list, audit trail for reviewers.
- **Remote MCP architecture:** [docs/REMOTE-MCP-ARCHITECTURE.md](docs/REMOTE-MCP-ARCHITECTURE.md) (flow diagrams, single endpoint `mcp-cursor.opsphere.io`); marketplace/plugin descriptions updated to "thin client; all tools on gateway"; SECURITY-AND-TRUST flag #3 for reviewers.
- **Clean bundle (flags #5–6):** SECURITY-AND-TRUST + README cite Cursor security agent (*no secrets, no install hooks, no exfiltration*); CI badge and explicit links to [`scripts/ci-validate.sh`](scripts/ci-validate.sh) + Gitleaks ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)); `ci-validate.sh` checks npm lifecycle hooks and `scripts/` allowlist.
- **Publisher compliance:** incident notification to Cursor (`legal@cursor.com`); user reports via `security-reports@cursor.com`; no use of plugin data for model training (PRIVACY + SECURITY-AND-TRUST).
- **Local install testing** instructions in [docs/INSTALL.md](docs/INSTALL.md) (`~/.cursor/plugins/local/opsphere`).
- **Work context onboarding**: `set-work-context` skill, Step 3.5 in `/opsphere-setup`, `ops_set_work_context` and `ops_get_work_context` tools.
- Gateway injects tenant account context on MCP `initialize` (default account + index of others).
- MCP resource `opsphere://tenant/account-context` for full per-account context.
- **Operational memory** documented in `onboarding-guide` rule and `docs/TOOLS.md`:
  `memory_search`, `memory_store`, `memory_session_touch`, `memory_invalidate`.
- Agent guidance: when to search/store/invalidate memory; quick selection table; catalog duplicate guard (`catalog_context_duplicate`).
- Example prompts for recall and saving investigation summaries.

### Removed

- `hooks/hooks.json` (`workspaceOpen` → `check-auth.sh`) — no automatic shell execution on workspace open (marketplace security review).
- `scripts/check-auth.sh` — welcome text lives in `/opsphere-welcome` and README instead.

## [1.0.0] - 2026-05-19

### Added

- Cursor Marketplace plugin with remote MCP server connection to the Opsphere gateway.
- Account creation and login via `/opsphere-setup` command (signup/login/refresh via gateway API).
- Conversational integration setup for 8 providers: Datadog, Vercel, GitHub Enterprise,
  Bitbucket, Cloudflare, Jira, Sentry, and AWS (`configure-integration` skill).
- Always-applied `onboarding-guide` rule — AI context for available tools, integration triggers,
  error handling (`TRIAL_EXPIRED`, `RATE_LIMIT_EXCEEDED`), and example prompts.
- `/integration-status` command to check connected services and suggest next steps.
- Welcome message on workspace open (`workspaceOpen` hook → `scripts/check-auth.sh`).
- `mcp.json` remote MCP configuration with OAuth2 Connect flow (`auth.CLIENT_ID`).
- Operational tools across 10 provider modules (up to 2 tools per provider in free tier).
- Network diagnostics (`dns_lookup`, `http_check`, `cert_status`) — available immediately
  after login with no integration setup required.
- 30-day free trial with 100 daily tool calls (configurable via `FREE_DAILY_TOOL_LIMIT` env).
- `TRIAL_EXPIRED` (HTTP 403) gateway enforcement when a free tenant's trial has expired.
- `RATE_LIMIT_EXCEEDED` (HTTP 429) gateway enforcement after the daily call limit is reached,
  with `details.resetsAt` (midnight UTC) in the response body.
- Usage nudge appended to tool responses when above 80% of the daily limit.
- `ops_my_usage` tool — shows plan name, trial end date, days remaining, daily usage
  (used/limit/resetsAt), configured integrations count, and upgrade link.
- Plugin manifest (`.cursor-plugin/plugin.json`) with full marketplace metadata.
- Documentation: `docs/INSTALL.md`, `docs/TOOLS.md`, `docs/TROUBLESHOOTING.md`.
- MIT license.

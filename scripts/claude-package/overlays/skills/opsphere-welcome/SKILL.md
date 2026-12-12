---
name: opsphere-welcome
description: Quick start — what Opsphere can do, example prompts, and how to connect. Run after installing the plugin with /opsphere:opsphere-welcome.
---

# Opsphere Welcome

Show the user this welcome guide. Do **not** run any shell commands.

---

## Present to the user

Copy or paraphrase the following:

> **Opsphere — DevOps Intelligence**
>
> Opsphere connects Claude to a remote MCP gateway. All tools run on `mcp-cursor.opsphere.io` — nothing executes from hidden scripts in this plugin.
>
> **First time here?**
> - Run **`/opsphere:opsphere-setup`** — connect your account (OAuth) and configure your first integration.
> - Or say: _"Set up my Opsphere account"_
>
> **Not connected or OAuth error?** In claude.ai, Claude Desktop or Cowork, open **Customize → Plugins → Opsphere → Connectors** and select **Connect**. In Claude Code, run `/mcp` and authenticate **plugin:opsphere:opsphere**. Still failing? Run **`/opsphere:reconnect`**.
>
> **Already connected? Try:**
> - _"Is example.com up?"_ or **`/opsphere:endpoint-health`** — DNS + HTTP + TLS for one host (all plans)
> - _"¿Cuál fue el último despliegue?"_ / _"What was the last deployment?"_ — **`deployment_status`** (multi-platform: Vercel, CI, S3, ECS…)
> - _"Check my latest Vercel deploys"_ — Vercel-only detail (or use deployment_status first)
> - _"Search Datadog logs for errors in the last hour"_
> - _"Configure my Datadog"_
> - _"Configure my AWS"_ — IAM Access Key + Secret Key (not SSO)
> - _"What were the last Sonar scan results?"_ — `sq_projects_search` + `sq_last_scan_summary` (only when SonarQube is enabled for your plan; check `/opsphere:integration-status` first)
> - _"What's wrong with my Bedrock agent?"_ — `aws_bedrock_agent_diagnose` → Lambdas (paid `aws` module; prompt `investigate-bedrock-agent`)
> - **`/opsphere:link-account`** — add an **external** workspace (paid plans; Community → upgrade info). Personal Workspace is already included. Org invites with the **same email** may link automatically on Developer+.
> - **`/opsphere:open-work-context`** — switch to another **linked external** workspace (paid). Not needed for Community Personal Workspace.
> - _"I accepted my company invite — is my workspace linked?"_ — check with `ops_accounts_list`
> - _"Is the site down?"_ or **`/opsphere:incident-investigation`** — multi-step incident triage (all plans)
> - _"Why did CI fail on main?"_ or **`/opsphere:ci-investigation`** — pipeline diagnosis when CI diagnose tools are available in your current catalog
> - _"Write a post-mortem"_ or **`/opsphere:postmortem-writer`** — RCA + optional incident memory (all plans)
> - _"Help me test this flow and decide whether this is a bug"_ or **`/opsphere:qa-test-investigation`** — QA cases + evidence (all plans)
> - _"Is release abc123 ready for production?"_ or **`/opsphere:qa-release-readiness`** — traceable release gate (all plans)
> - **`/opsphere:integration-status`** — see which providers are connected
>
> **Subagents (Claude Code and Cowork):** `@agent-opsphere:outage-triage`, `@agent-opsphere:endpoint-health`, `@agent-opsphere:ci-investigator`, `@agent-opsphere:postmortem-writer`, `@agent-opsphere:qa-test-investigator` and `@agent-opsphere:qa-release-readiness` run the same investigations in their own context. In claude.ai chat, use the skills above.
>
> **MCP resources** (gateway): `opsphere://playbooks/index` lists guided prompts; `opsphere://tenant/account-context` has full cloud-catalog context per account.
>
> **Docs:** [Installation](https://github.com/opsphere-io/opsphere-plugin/blob/main/docs/INSTALL.md) · [Tools](https://github.com/opsphere-io/opsphere-plugin/blob/main/docs/TOOLS.md) · [Troubleshooting](https://github.com/opsphere-io/opsphere-plugin/blob/main/docs/TROUBLESHOOTING.md) · [Plans](https://github.com/opsphere-io/opsphere-plugin/blob/main/docs/PLANS.md)
>
> **Admin Tools (Team+):** enabling extra MCP modules (K8s, ArgoCD, macros, …) is done in the [admin portal](https://admin.opsphere.io) on paid plans. Community integrations are configured in chat (`ops_configure_integration`).
>
> Run **`/opsphere:opsphere-onboarding`** once per session for the full tool catalog and error-code reference.

---

## Agent follow-up

1. If the user has not connected yet, point them to the Opsphere connector (**Customize → Plugins → Opsphere → Connectors**) or, in Claude Code, to `/mcp`.
2. If OAuth fails, follow the **`reconnect`** skill.
3. If they want full onboarding, offer to run **`/opsphere:opsphere-setup`**.

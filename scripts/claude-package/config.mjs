// Claude package mapping. Keep this file small and explicit: every root command must be
// either converted into a skill or skipped with a reason, so a new command forces a decision.

/** Legacy commands that become skills in opsphere-claude/skills/<name>/SKILL.md. */
export const COMMANDS_AS_SKILLS = ['execution-budget', 'integration-status', 'opsphere-setup', 'opsphere-welcome'];

/** Commands left out of the Claude package because a skill with the same purpose already ships. */
export const COMMANDS_SKIPPED = {
  'link-account': 'duplicate of skills/link-account',
  'noibu-analytics': 'duplicate of skills/noibu-analytics',
  'open-work-context': 'duplicate of skills/open-work-context',
  'opsphere-connect-another-client': 'connect-another-client is not shipped in the Claude package',
  'opsphere-reconnect': 'covered by skills/reconnect (Claude overlay)',
};

/** Subagents with no skill of the same name: `/name` becomes `@agent-opsphere:name`. */
export const AGENT_ONLY_NAMES = ['outage-triage', 'ci-investigator', 'qa-test-investigator'];

/** Bare `/name` references (Cursor style) mapped to the Claude skill they invoke: `/opsphere:<target>`. */
export const SLASH_TARGETS = {
  'opsphere-setup': 'opsphere-setup',
  'opsphere-welcome': 'opsphere-welcome',
  'opsphere-reconnect': 'reconnect',
  'opsphere-onboarding': 'opsphere-onboarding',
  'integration-status': 'integration-status',
  'execution-budget': 'execution-budget',
  'link-account': 'link-account',
  'open-work-context': 'open-work-context',
  'noibu-analytics': 'noibu-analytics',
  'endpoint-health': 'endpoint-health',
  'postmortem-writer': 'postmortem-writer',
  'qa-release-readiness': 'qa-release-readiness',
};

/**
 * Root skills that are not shipped in the Claude package. connect-another-client carries install
 * commands for the plugins of other clients, which the Claude directory policy treats as asking the
 * user to install another plugin.
 */
export const SKILLS_EXCLUDED = {
  'connect-another-client': 'lists install commands for other clients\' plugins',
};

/** Generated files that may mention other Opsphere clients (none today). */
export const REWRITE_EXEMPT_PREFIXES = [];

/**
 * Full-file Claude overlays (scripts/claude-package/overlays/<path>). Each is pinned to the
 * sha256 of its root source in overlay-pins.json, so CI fails when the source changes and the
 * overlay needs review.
 */
export const FULL_OVERLAYS = {
  'skills/reconnect/SKILL.md': { source: 'skills/reconnect/SKILL.md' },
  'skills/opsphere-welcome/SKILL.md': { source: 'commands/opsphere-welcome.md' },
};

/** Exact text replacements; a replacement that no longer matches fails generation. */
export const REPLACEMENTS = [
  // execution-budget
  {
    path: 'skills/execution-budget/SKILL.md',
    find: 'description: Show the current Cursor investigation budget,',
    replace: 'description: Show the current Opsphere investigation budget,',
  },
  {
    path: 'skills/execution-budget/SKILL.md',
    find: '- In Cursor Automations, continue only when the tool itself reports `workload_type: automation`, a valid entitlement, and a valid run session. If it reports `interactive` or `AUTOMATION_WORKLOAD_NOT_ACTIVE`, stop and follow `docs/CURSOR-AUTOMATIONS.md`; prompt text cannot activate the profile.',
    replace: '- In scheduled automation runs, continue only when the tool itself reports `workload_type: automation`, a valid entitlement, and a valid run session. If it reports `interactive` or `AUTOMATION_WORKLOAD_NOT_ACTIVE`, stop; prompt text cannot activate the profile.',
  },
  {
    path: 'skills/execution-budget/SKILL.md',
    find: '**Claude Code:** invoke this command as `/opsphere:execution-budget`.',
    replace: 'Invoke this skill as `/opsphere:execution-budget`.',
  },
  // opsphere-setup
  {
    path: 'skills/opsphere-setup/SKILL.md',
    find: `**Cursor / Codex:** tell the user:

> "To connect Opsphere, open **Settings → Extensions** (or the Marketplace tab), find the **Opsphere** plugin, and click **Sign in** / **Connect**. A browser window opens for sign-up or log-in. Cursor stores the token automatically.
>
> **Note:** With the marketplace plugin, Opsphere often does **not** show as a separate server under **Settings → MCP** — use the plugin card for connection status (green = connected)."

**Claude Code:** tell the user:

> "Run **\`/mcp\`** to check the Opsphere connection. If it shows **Needs authentication**, select it to open a browser window for sign-up or log-in, or run **\`claude mcp login opsphere\`** from the shell. Claude Code stores the token automatically."`,
    replace: `**claude.ai, Claude Desktop or Cowork:** tell the user:

> "Open **Customize → Plugins → Opsphere**, go to the **Connectors** tab and select **Connect** on the Opsphere connector. A browser window opens for sign-up or log-in. Claude stores the token automatically."

**Claude Code:** tell the user:

> "Run **\`/mcp\`** and select **plugin:opsphere:opsphere**. If it shows **Needs authentication**, choose **Authenticate** to open a browser window for sign-up or log-in, or run **\`claude mcp login plugin:opsphere:opsphere\`** from the shell. Claude Code stores the token automatically."`,
  },
  {
    path: 'skills/opsphere-setup/SKILL.md',
    find: '> Access tokens last **24 hours**. The client should refresh them automatically via OAuth. If the plugin turns red or tools return 401, run **`/opsphere-reconnect`** (Cursor/Codex) or `claude mcp login opsphere` (Claude Code) — the gateway does not rotate refresh tokens (by design, to support the client\'s refresh behavior).',
    replace: '> Access tokens last **24 hours**. Claude refreshes them automatically via OAuth. If tools return 401 or the connector shows as disconnected, run **`/opsphere-reconnect`** — the gateway does not rotate refresh tokens (by design, to support the client\'s refresh behavior).',
  },
  {
    path: 'skills/opsphere-setup/SKILL.md',
    find: 'If OAuth keeps failing after reconnect, run the **`opsphere-reconnect`** command flow (Cursor/Codex) or re-run `claude mcp login opsphere` (Claude Code) instead of repeating setup from scratch.',
    replace: 'If OAuth keeps failing after reconnect, follow the **`reconnect`** skill instead of repeating setup from scratch.',
  },
  {
    path: 'skills/opsphere-setup/SKILL.md',
    find: "explain that Cursor manages it automatically and they don't need to handle it manually.",
    replace: "explain that Claude manages it automatically and they don't need to handle it manually.",
  },
  // opsphere-onboarding
  {
    path: 'skills/opsphere-onboarding/SKILL.md',
    find: "— Claude Code has no always-on rule mechanism, so this skill is the substitute for Cursor's rules/onboarding-guide.mdc.",
    replace: '— Claude plugins have no always-on rule mechanism, so this skill carries that context.',
  },
  {
    path: 'skills/opsphere-onboarding/SKILL.md',
    find: " — unlike Cursor's `alwaysApply: true` rule.",
    replace: '.',
  },
  // run-macro-workflows
  {
    path: 'skills/run-macro-workflows/SKILL.md',
    find: '**Cursor:** Requires Cursor **2026+** with Streamable HTTP support for progress UI. If `tools/list` has no `macro_*` tools, skip this skill and use subagents or atomic tools.',
    replace: 'If `tools/list` has no `macro_*` tools, skip this skill and use the investigation skills, subagents (Claude Code and Cowork) or atomic tools.',
  },
  {
    path: 'skills/run-macro-workflows/SKILL.md',
    find: '(or `/endpoint-health` subagent)',
    replace: '(or the `/endpoint-health` skill)',
  },
  // noibu-analytics
  {
    path: 'skills/noibu-analytics/SKILL.md',
    find: '(Cursor automation → **cursor** profile; Admin Connect → **web** profile)',
    replace: '(plugin and automation sessions → **cursor** profile; Admin Connect → **web** profile)',
  },
  {
    path: 'skills/noibu-analytics/SKILL.md',
    find: '6. For **weekly checkout Slack jobs**, the full run prompt is **not** in this repo — maintain it in Cursor Automation. Public contract:',
    replace: '6. For **weekly checkout Slack jobs**, the full run prompt is maintained outside this plugin. Public contract:',
  },
  {
    path: 'skills/noibu-analytics/SKILL.md',
    find: '## Cursor Automation guardrails',
    replace: '## Scheduled automation guardrails',
  },
  {
    path: 'skills/noibu-analytics/SKILL.md',
    find: 'For a scheduled Cursor background run,',
    replace: 'For a scheduled background run,',
  },
  {
    path: 'skills/noibu-analytics/references/store-pulse-opsphere.md',
    find: '## What you can reproduce in Cursor / Opsphere MCP',
    replace: '## What you can reproduce with Opsphere MCP',
  },
  {
    path: 'skills/noibu-analytics/references/store-pulse-opsphere.md',
    find: 'For Cursor Automations, this remains an atomic-tool workflow:',
    replace: 'For scheduled automations, this remains an atomic-tool workflow:',
  },
  {
    path: 'skills/noibu-analytics/references/weekly-checkout-health-automation.md',
    find: 'lives in **Cursor Automation only** — not in this repository.',
    replace: 'lives in the scheduled automation platform only — not in this plugin.',
  },
  {
    path: 'skills/noibu-analytics/references/weekly-checkout-health-automation.md',
    find: '(maintained in Cursor Automation)',
    replace: '(maintained outside this plugin)',
  },
];

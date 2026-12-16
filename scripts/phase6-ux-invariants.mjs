#!/usr/bin/env node
/**
 * Phase 6 UX content invariants for mcp-ops-plugin.
 * Fails if legacy Hub onboarding copy resurfaces in always-on / primary surfaces.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** @type {{ file: string, forbid: RegExp[], require?: RegExp[] }[]} */
const checks = [
  {
    file: 'rules/opsphere-router.mdc',
    forbid: [/CodeGraphContext/i],
    require: [
      /explicit user instruction not to use Opsphere revokes that authority/i,
      /zero Opsphere MCP calls/i,
      /do not request Smart Mode approval/i,
      /only after the user explicitly reauthorizes/i,
      /memory_search/i,
      /opsphere:\/\/rules\/operational/i,
      /does not index the user's local repository/i,
    ],
  },
  {
    file: 'skills/endpoint-health/SKILL.md',
    forbid: [],
    require: [
      /Explicit opt-out is authoritative/i,
      /stop before every Opsphere call/i,
      /do not invoke this skill indirectly/i,
      /only after the user explicitly reauthorizes/i,
    ],
  },
  {
    file: 'rules/onboarding-guide.mdc',
    forbid: [
      /`unknown`[^`\n]{0,80}ask once if the host allows/i,
      /not an operational workspace/i,
      /Pass `context_id` on every scoped call/i,
      /\*\*Tools:\*\*\s*\d+\s*MCP tools enabled/i,
    ],
    require: [
      /current_catalog_degraded/i,
      /Personal Workspace/i,
      /Work Context/i,
      /External Workspace/i,
      /BROKER_LINK_LIMIT_EXCEEDED/,
      /PERSONAL_WORKSPACE_UNLINK_FORBIDDEN/,
      /WORKSPACE_SUSPENDED/,
      /A request for a ticket, zone, repository, project, provider, or tool associated with another workspace is \*\*not\*\* permission to switch/i,
      /Never switch temporarily to answer a question/i,
    ],
  },
  {
    file: 'skills/link-account/SKILL.md',
    forbid: [
      /after Hub signup with zero connections/i,
      /accounts:\s*\[\]/,
    ],
    require: [
      /Personal Workspace/i,
      /upgrade/i,
      /BROKER_LINK_LIMIT_EXCEEDED/,
      /PERSONAL_WORKSPACE_UNLINK_FORBIDDEN/,
    ],
  },
  {
    file: 'skills/open-work-context/SKILL.md',
    forbid: [
      /every tenant-scoped tool call needs the returned `context_id`/i,
      /Pass `context_id` as a \*\*tool argument\*\* on every tenant-scoped/i,
    ],
    require: [
      /Personal Workspace is already active/i,
      /Not required for Community/i,
      /resource lookup is not an implicit switch request/i,
      /There is no temporary lookup mode/i,
    ],
  },
  {
    file: 'skills/plan-and-usage/SKILL.md',
    forbid: [/\*\*Tools:\*\*\s*\d+\s*MCP tools enabled/i],
    require: [
      /Personal Workspace/i,
      /Work context/i,
      /If \*\*`ops_my_usage`\*\* is present/i,
      /direct\s+corporate-workspace session/i,
      /do not infer that Opsphere or the active\s+workspace is disconnected/i,
    ],
  },
  {
    file: 'skills/opsphere-onboarding/SKILL.md',
    forbid: [
      /so do \*\*not\*\* re-list or reconnect/i,
      /with `union` the list is\s+unchanged and only the execution context moved/i,
    ],
    require: [
      /Live capability discovery \(mandatory\)/i,
      /MCP `tools\/list` describes callable definitions, not workspace authorization/i,
      /Use `ops_my_usage`, workspace availability and `ops_list_integrations`/i,
      /follow the refresh signal the gateway reports/i,
      /`recommended` \(`true`\)/i,
      /a new client session may be\s+needed/i,
      /`unknown` \(`null`\)/i,
      /do not state how many tools are visible/i,
      /\| A \| Public catalog total/i,
      /E \| Tools the client retained/i,
      /`clientVisibleToolCount` is always `null`/i,
      /Never switch workspace on your own to repair any of these/i,
      /self-service `ops_\*` tools are not\s+guaranteed in a direct corporate-workspace login/i,
      /Jira retry discipline/i,
      /Do not brute-force query variants/i,
      /Workspace switching requires explicit consent/i,
      /Never switch temporarily to answer/i,
    ],
  },
  {
    file: 'skills/open-work-context/SKILL.md',
    forbid: [
      /ask the user to reload the MCP connection \(no new sign-in is needed\); never invent/i,
      /do not re-list or reconnect, and do not ask the user to/i,
    ],
    require: [
      /strategy: effective/i,
      /strategy: union/i,
      /list_refresh/i,
      /a new client session may be needed/i,
      /discovery\.refreshRecommended/i,
      /listState=current/i,
      /listState=incomplete/i,
      /basis=announcement/i,
      /current_catalog_degraded/i,
      /confirm with `ops_accounts_list`/i,
    ],
  },
  {
    file: 'rules/onboarding-guide.mdc',
    forbid: [/Re-run `tools\/list` when\s+the fingerprint changes, when the host sends `notifications\/tools\/list_changed`,\s+or when `ops_context_open` \/ `ops_context_close` returns `tools_discovery.stale`\./i],
    require: [
      /`effective` follows the active workspace/i,
      /`union` announces every linked workspace/i,
      /do not\s+assume the refresh rule from the strategy alone/i,
      /`not_required`: keep the session/i,
      /current_catalog_degraded/i,
      /Never change\s+workspace\s+to\s+bypass a denied operation or to repair discovery/i,
    ],
  },
  {
    file: 'skills/plan-and-usage/SKILL.md',
    forbid: [
      /`catalog.mode` is `stable`, switching workspace needs no catalog reconnection/i,
      /is `union`, switching workspace needs no refresh or reconnection;\s+when it is `effective`/i,
    ],
    require: [
      /catalog\.publicToolCount/i,
      /never present an estimate as announced/i,
      /discoveryStrategy/i,
      /refreshRecommended/i,
      /retained by the client/i,
    ],
  },
  {
    file: 'commands/opsphere-setup.md',
    forbid: [
      /If empty, offer skill \*\*`link-account`\*\*/i,
      /tenant-scoped calls include `context_id`/i,
    ],
    require: [/Personal Workspace: Active/i],
  },
  {
    file: 'commands/opsphere-reconnect.md',
    forbid: [/invalid_grant.*automatically retry indefinitely/i],
    require: [
      /zero additional Opsphere tool calls/i,
      /Opsphere unavailable/i,
      /exactly once/i,
      /30 s, 60 s, then 120 s/i,
      /ten-minute negative cache/i,
    ],
  },
  {
    file: 'skills/reconnect/SKILL.md',
    forbid: [
      /invalid_grant.*automatically retry indefinitely/i,
      /under\s+`union` the list never changes on a switch and no reconnection is needed/i,
      /refresh is required \(`false`, a complete list\)/i,
    ],
    require: [
      /discovery\.refreshRecommended/i,
      /discovery\.refreshBasis/i,
      /current_catalog_degraded/i,
      /ask for a new client session only if the host\s+keeps the old list/i,
      /zero additional Opsphere tool calls/i,
      /exactly once/i,
      /Opsphere unavailable/i,
      /ten-minute negative cache/i,
    ],
  },
  {
    file: 'scripts/claude-package/overlays/skills/reconnect/SKILL.md',
    forbid: [/refresh is required \(`false`, a complete list\)/i],
    require: [/discovery\.refreshBasis/i, /listState/i, /incomplete/i],
  },
  {
    file: 'opsphere-claude/skills/reconnect/SKILL.md',
    forbid: [/refresh is required \(`false`, a complete list\)/i],
    require: [/discovery\.refreshBasis/i, /listState/i],
  },
  {
    file: 'docs/PLANS.md',
    forbid: [/OPS_DEVELOPER_PLAN_ENABLED=true/i],
    require: [/Personal Workspace/i, /Community.*Developer.*Team.*Enterprise.*Custom/is, /tools\/list/i],
  },
];

let failed = 0;

for (const check of checks) {
  const full = path.join(root, check.file);
  const text = fs.readFileSync(full, 'utf8');
  for (const re of check.forbid) {
    if (re.test(text)) {
      console.error(`FAIL ${check.file}: forbidden pattern ${re}`);
      failed += 1;
    }
  }
  for (const re of check.require ?? []) {
    if (!re.test(text)) {
      console.error(`FAIL ${check.file}: missing required pattern ${re}`);
      failed += 1;
    }
  }
  if (failed === 0 || check.forbid.every((re) => !re.test(text))) {
    // keep going; report ok per file only if no fails for this file
  }
}

if (failed > 0) {
  console.error(`phase6-ux-invariants: ${failed} failure(s)`);
  process.exit(1);
}

console.log('phase6-ux-invariants: ok');

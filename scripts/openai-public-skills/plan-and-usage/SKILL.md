---
name: plan-and-usage
description: Report the connected Opsphere account's current usage, quotas, workspace access, and configured integrations. Use ops_my_usage and ops_execution_budget when available.
---

# Current account usage

Call `ops_my_usage` without arguments when advertised. For remaining investigation capacity or reset times, also call `ops_execution_budget` if advertised.

Summarize the connected account's current status, daily and monthly usage, quotas, and accessible workspaces. Distinguish the advertised tool count from workspace configuration. Keep unknown values separate from zero and summarize the result without copying the entire tool output.

If a capability is unavailable, explain what the connected account can access. For provider setup, use the `configure-integration` skill to direct users to the Opsphere account portal.

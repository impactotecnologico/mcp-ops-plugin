---
name: reconnect
description: Recover Opsphere authentication when Claude reports an expired session, 401, invalid_grant, a disconnected Opsphere connector or MCP server, or a transient Gateway failure.
---

# Reconnect Opsphere

Use this skill when Opsphere authentication or connectivity fails. It must remain useful while MCP tools are unavailable. Never ask for passwords or OAuth tokens, never run shell commands on the user's machine, and never edit the plugin files.

## Not a reconnect case

A workspace switch that "did not change the tools" with no authentication error reported is a discovery question, not an authentication failure. Call `ops_accounts_list` and read `discovery.strategy`, `discovery.listState`, `discovery.refreshRecommended`, and `discovery.refreshBasis`. `refreshRecommended === false` is not a guarantee of a complete list: when `listState` is `incomplete` or `unknown`, explain the limitation instead of treating the session as verified. When `refreshBasis` is `announcement` only, treat `not_required` as provisional and rely on `listState` plus `refreshReasons`. If refresh is recommended (`true`), request `tools/list` again when the host allows it, and ask for a new client session only if the host keeps the old list (the sign-in stays valid). For `null`, follow the matrix in the shared reconnect skill (unknown without composition failure may try once; `current_catalog_degraded` must not refresh blindly). Reconnect only for the authentication failures below.

## Classify before acting

- **`invalid_grant`**, unknown/expired/revoked refresh token, or revoked session means the saved authorization is terminal. Explain that the session expired and requires **Reconnect**; this does not mean Opsphere is unavailable or that account data was lost.
- **429** means rate limiting. Honor `Retry-After` (at least 60 seconds if absent), retry at most once, and do not create a loop.
- **5xx, timeout, DNS/TLS, or network error** means Opsphere or the network may be unavailable. Preserve the saved authorization; do not recommend disconnecting or reinstalling based only on these errors.

## Terminal-grant rule

After `invalid_grant`, make zero additional Opsphere tool calls in the current task. Do not poll, wait for the Gateway's ten-minute negative cache, or call `ops_my_usage`. Resume only after the user confirms a new browser authentication.

## Reconnect in claude.ai, Claude Desktop or Cowork

1. Tell the user to open **Customize → Plugins → Opsphere**, go to the **Connectors** tab, and select **Disconnect** and then **Connect** on the Opsphere connector (or **Connect** if it already shows as disconnected).
2. They finish sign-in in the browser window and return to the same conversation.
3. If tools still fail, ask them to start a new conversation so Claude reloads the connector.

## Reconnect in Claude Code

1. Tell the user to run `/mcp`, select **plugin:opsphere:opsphere**, and choose **Authenticate** (or **Clear authentication** and then **Authenticate** when the saved session is terminal).
2. From a terminal outside the session they can also run `claude mcp logout plugin:opsphere:opsphere` and then `claude mcp login plugin:opsphere:opsphere`.
3. If tools are still missing after a successful login, run `/reload-plugins` or start a new session.

## Verify once

After the user confirms authentication and real tools are available, call `ops_my_usage` with no parameters exactly once and without announcing the internal verification. On success, report only that Opsphere is reconnected unless the user asked for plan or usage details. If it still returns `invalid_grant`, stop calls and ask for one disconnect/connect cycle in a new conversation or session. Never loop.

## Transient-failure policy

For 5xx or network failures, optionally check `https://mcp-cursor.opsphere.io/health` once. If healthy, retry at most three times with 30-second, 60-second, then 120-second delays. Stop early if health is unavailable and report **Opsphere unavailable**. Do not replace credentials.

The Gateway's ten-minute negative cache protects PostgreSQL from repeated rejected tokens. Client-side retry suppression is still required.

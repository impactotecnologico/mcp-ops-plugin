---
name: reconnect
description: Recover Opsphere authentication when Codex reports an expired session, 401, invalid_grant, a disconnected MCP server, or a transient Gateway failure.
---

# Reconnect Opsphere

Use this skill when Opsphere authentication or connectivity fails. It must remain useful while MCP tools are unavailable. Never ask for passwords or OAuth tokens and never edit the plugin manifest.

## Not a reconnect case

A workspace switch that "did not change the tools" with no
authentication error reported is a discovery question, not an authentication failure. Call
`ops_accounts_list` and read `discovery.strategy`, `discovery.listState` and
`discovery.refreshRecommended`, and `discovery.refreshBasis`. If `ops_accounts_list` says no refresh is required with `listState=current` and `discovery.refreshBasis=current`,
the session is fine and no reconnection is needed. `false` with `listState=incomplete` still means
some tools may be missing — that is not an authentication failure. If discovery recommends refresh (`true`), request
`tools/list` again when the host allows it, and ask for a new client session only if the host
keeps the old list (the sign-in stays valid). If `discovery.refreshRecommended` is `null` with `listState=unknown`, read `discovery.refreshReasons`: without `current_catalog_degraded` you may request `tools/list` once if the host allows it; with `current_catalog_degraded` do not refresh blindly — keep visible tools and explain the gateway cannot rebuild the full catalog. Do not claim a tool count. Reconnect only for the authentication failures below.

## Classify before acting

- **`invalid_grant`**, unknown/expired/revoked refresh token, or revoked session means the saved authorization is terminal. Explain that the session expired and requires **Reconnect**; this does not mean Opsphere is unavailable or that account data was lost.
- **429** means rate limiting. Honor `Retry-After` (at least 60 seconds if absent), retry at most once, and do not create a loop.
- **5xx, timeout, DNS/TLS, or network error** means Opsphere or the network may be unavailable. Preserve the saved authorization; do not recommend logout or reinstall based only on these errors.

## Terminal-grant rule

After `invalid_grant`, make zero additional Opsphere tool calls in the current task. Do not poll, wait for the Gateway's ten-minute negative cache, or call `ops_my_usage`. Resume only after the user confirms a new browser authentication. Verify once in the same conversation if real tools have refreshed; request a new task/session only if the host retains the old authorization or catalog.

## Codex reconnect flow

1. Tell the user to open **Plugins → Opsphere → Connect/Reconnect** and finish the browser login.
2. Tell them to return to the same conversation. The callback may say "You may close this window"; the host controls that page and application focus.
3. After the user confirms authentication and real tools are available, call `ops_my_usage` with no parameters exactly once and without announcing the internal verification.
4. On success, report only that Opsphere is reconnected unless the user requested plan or usage details.
5. If it still returns `invalid_grant`, stop calls and open a new task/session to reload authorization. If a fresh session still fails, ask for one disconnect/reconnect cycle. Never loop.

For Codex CLI, the user runs `npx @openai/codex mcp logout opsphere` and then `npx @openai/codex mcp login opsphere` outside the active session, followed by a new session.

## Transient-failure policy

For 5xx or network failures, optionally check `https://mcp-cursor.opsphere.io/health` once. If healthy, retry at most three times with 30-second, 60-second, then 120-second delays. Stop early if health is unavailable and report **Opsphere unavailable**. Do not replace credentials.

The Gateway's ten-minute negative cache protects PostgreSQL from repeated rejected tokens. Client-side retry suppression is still required.

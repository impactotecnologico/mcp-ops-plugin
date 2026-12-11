---
name: get-started
description: Welcome users to Opsphere in Codex and ChatGPT, verify the real MCP connection, and guide authentication when needed.
---

# Get started with Opsphere

Use the user's language. Give a brief overview of incident investigation, endpoint
health, deployments, CI, and operational reporting, qualified by live availability.

## Identify the connection

Inspect the tools available in this conversation and their provenance before calling
anything. The real Opsphere server uses https://mcp-cursor.opsphere.io/mcp.
A separately configured server called opsphere-demo-replay or similar supplies
demonstrations. Never use its replies as evidence of account authentication or
production connectivity.

- Real server available: call ops_my_usage once, alone, if advertised. Confirm
  connection only after a successful authenticated result. Describe account details
  only when requested. A corporate connection may omit self-service tools; use an
  advertised read-only operation appropriate to the user's request instead.
- Only a demonstration server: explain that demonstration tools are available and
  the real Opsphere connection is not exposed here.
- No real tools: report connection status as unverified. Missing tools can mean a
  disabled server, incomplete authorization, host policy, or stale discovery. Do not
  declare the session expired without an authentication error.
- Explicit authentication required: use the host's Connect/Reconnect action for
  Opsphere in Plugins. In ChatGPT, accept the native linking prompt if offered.
  The MCP's OAuth challenge triggers this interface; prose cannot create a native
  modal. Never invent a modal, a tool call, or an authorization URL.

## Finish browser authentication

Tell the user to return to the same conversation after completing browser OAuth.
Codex may finish with "Authentication complete. You may close this window."
The host owns the final callback page and window focus. Never replace the registered
callback with a guessed deep link.

After the user confirms login, rediscover available real tools and verify once in
this conversation. Request a new conversation or MCP reload only if the host still
exposes the old catalog. Do not ask for passwords, tokens, or authorization codes.

After invalid_grant or a revoked refresh token, stop calls until the user completes
fresh authentication. After that explicit confirmation, try one verification; if
the old authorization remains, request a new session and stop retrying. Do not
logout or reinstall for network failures, 5xx, provider permissions, plan denials,
or usage limits. Report the actual error and any supplied reset time.

End successful setup by inviting one concrete operational request. Do not switch
workspaces, configure provider credentials, or change infrastructure during setup.

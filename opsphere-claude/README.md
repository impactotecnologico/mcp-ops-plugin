# Opsphere — DevOps & SRE Intelligence for Claude

Opsphere lets Claude investigate production problems with evidence from the tools your team already uses. Ask in plain language and Claude checks your monitoring, CI/CD, deployment, cloud and issue-tracking systems, then answers with what it found and how sure it is.

## What you can do

- **Triage an outage:** "Is the site down?" — DNS, HTTP and TLS checks, recent deployments, error logs and incidents, correlated into one verdict.
- **Diagnose a failed pipeline:** "Why did CI fail on main?" — GitHub Actions, GitLab and Bitbucket runs with the failing step and log excerpt.
- **Check deployments:** "What was the last deployment to production?" — Vercel, Railway, AWS (ECS, S3), Kubernetes and Argo CD.
- **Check one endpoint:** "Is api.example.com up, and when does its certificate expire?"
- **Decide on a release:** "Is release abc123 ready for production?" — a traceable go / no-go with the evidence behind it.
- **Investigate a suspected bug** and get a ticket-ready report, or **write a post-mortem** after an incident.
- **Search logs and issues** in Datadog, Sentry, Jira, Confluence, SonarQube and other connected providers.

Which providers you can use depends on your Opsphere plan and on the integrations you connect. The free Community plan includes network checks and a trial of the connected tools.

## Get started

1. Add the plugin from the Claude directory, or in Claude Code run `/plugin install opsphere --marketplace opsphere-io/opsphere-plugin`. Then connect the **Opsphere** connector. In claude.ai, Claude Desktop or Cowork: **Customize → Plugins → Opsphere → Connectors → Connect**. In Claude Code: run `/mcp` and authenticate **plugin:opsphere:opsphere**.
2. Sign in or create a free account in the browser window that opens.
3. Run `/opsphere:opsphere-welcome` for a tour, or `/opsphere:opsphere-setup` to connect your first integration (for example, say "Configure my Datadog").

![Opsphere sign-in page](assets/screenshots/oauth-login.png)

## What the plugin contains

- **Skills** for incident investigation, CI investigation, endpoint health, deployment and integration setup, release readiness, QA investigation, post-mortems, plan and usage, and reconnecting. They work in claude.ai, Cowork and Claude Code.
- **Subagents** (`@agent-opsphere:outage-triage`, `@agent-opsphere:ci-investigator` and four more) that run the same investigations in their own context. They load in Claude Code and Cowork; claude.ai chat uses the skills instead.
- **One remote MCP connector** to `https://mcp-cursor.opsphere.io/mcp`.

The plugin is Markdown and JSON only. It has no hooks, no local scripts and no executables.

![Opsphere tools available in Claude Code](assets/screenshots/claude-mcp-tools-included.png)

## Data and privacy

- **What is sent:** your requests to Opsphere tools and their arguments (for example a hostname, repository, service name or time range) go to the Opsphere gateway at `mcp-cursor.opsphere.io` over HTTPS. The plugin sends data to no other destination.
- **Sign-in:** OAuth 2.0 with PKCE. Claude stores the access token; you never paste tokens or passwords into the chat.
- **What Opsphere stores:** your account and workspace, the integration credentials you choose to connect (encrypted on the gateway, entered through a guided setup flow), usage records for plan limits, and incident notes that the post-mortem flow saves only when you ask it to.
- **How it is used:** Opsphere calls only the providers you connected, on your behalf, with the credentials you provided. Your workspace source code is not sent unless you paste it into the chat. Opsphere does not sell your data or use it to train AI models.
- **Your control:** disconnect the connector at any time, remove an integration by asking (for example "Remove my Datadog integration"), and request account deletion at contact@opsphere.io. Removing the plugin does not delete your account or server-side credentials.

Full policy: [opsphere.io/en/privacy](https://opsphere.io/en/privacy) · Terms: [opsphere.io/en/terms](https://opsphere.io/en/terms)

## Support

- Documentation: [opsphere.io/en/claude-integration](https://opsphere.io/en/claude-integration)
- Contact: [opsphere.io/en/contact](https://opsphere.io/en/contact) or contact@opsphere.io
- Source and issues: [github.com/opsphere-io/opsphere-plugin](https://github.com/opsphere-io/opsphere-plugin)

## License

MIT — see [LICENSE](LICENSE).

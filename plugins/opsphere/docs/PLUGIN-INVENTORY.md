# Plugin inventory (skills and subagents)

Canonical counts for the **repository root** Cursor / Claude / Codex plugin. Portable client packages (Warp, OpenCode, Antigravity, Copilot) ship subsets; see each package `skills/` and `agents/`.

## Subagents (`agents/*.md`)

**6** read-only subagents:

| Kind | File | Cursor invoke | Claude invoke |
|------|------|---------------|---------------|
| Operational | `outage-triage.md` | `/outage-triage` | `@opsphere:outage-triage` |
| Operational | `endpoint-health.md` | `/endpoint-health` | `@opsphere:endpoint-health` |
| Operational | `ci-investigator.md` | `/ci-investigator` | `@opsphere:ci-investigator` |
| Operational | `postmortem-writer.md` | `/postmortem-writer` | `@opsphere:postmortem-writer` |
| QA | `qa-test-investigator.md` | `/qa-test-investigator` | `@opsphere:qa-test-investigator` |
| QA | `qa-release-readiness.md` | `/qa-release-readiness` | `@opsphere:qa-release-readiness` |

The four **operational** subagents cover incident, endpoint, CI, and post-mortem runbooks. The two **QA** subagents are for defect investigation and release-readiness gates. Plan gating is enforced inside each agent and in `rules/onboarding-guide.mdc` — not by hiding agents from the bundle.

## Portable skills (`skills/*/SKILL.md`)

**18** skills at the repository root:

1. `ci-investigation`
2. `configure-deployment-catalog`
3. `configure-integration`
4. `connect-another-client`
5. `endpoint-health`
6. `evidence-backed-verdict`
7. `incident-investigation`
8. `link-account`
9. `noibu-analytics`
10. `open-work-context`
11. `opsphere-onboarding`
12. `plan-and-usage`
13. `postmortem-writer`
14. `qa-release-readiness`
15. `qa-test-investigation`
16. `reconnect`
17. `run-macro-workflows`
18. `set-work-context`

Skills are slash-invoked playbooks (`/opsphere:…` on Claude, `/skill-name` on Cursor where exposed). They overlap **names** with some subagents but are a different mechanism (skill vs delegated agent).

### Codex bundle

`scripts/ci-validate.sh` validates **14** skills declared for the Codex plugin (subset of the 18 above). Codex does not ship every Cursor-only skill (for example `connect-another-client`, `evidence-backed-verdict`, `noibu-analytics`, `opsphere-onboarding`).

### Portable client packages

`scripts/sync-portable-skills.mjs` keeps **8** operational skills in sync across Warp, OpenCode, Antigravity, and Copilot. Each package may add host-specific skills (for example Warp ships **12** skill folders including `connect-another-client`, `opsphere-onboarding`, and `set-work-context`). See `opsphere-warp/agents/catalog.md` for the Warp skill-as-agent map.

## Maintenance

- After adding or removing an `agents/*.md` or `skills/*/SKILL.md`, update this file and run `node --test scripts/plugin-inventory.test.mjs`.
- Cursor marketplace package: `node scripts/sync-cursor-marketplace.mjs` after manifest or doc changes under synced paths.
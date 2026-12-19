---
name: security-investigation
description: Read-only multi-domain security investigations via security_investigation_plan and security_investigation_run. Use for credential abuse, edge/WAF signals, or CI compromise triage with explicit gaps and calibrated confidence.
---

# Security Investigation

Playbook for Opsphere **security investigation** tools (Fase 1+). Read-only; no OpenSpec.

## When to use

- Suspicious API or credential activity, unknown IPs, Cloudflare/WAF anomalies, or CI/workflow drift tied to a security incident.
- User wants a **plan + run** with coverage matrix and Veredicto markdown — not ad-hoc scattered tools.

## Steps

1. Confirm workspace (`ops_accounts_list` / active context) — do not switch without user approval.
2. Collect: `incident_type` (or symptom), `window_hours`, optional `iocs` (IPv4 for WAF audit; `org/repo` if GitHub scope is not the default catalog repo).
3. **`security_investigation_plan`** — inspect skipped steps (`ioc_required` means missing IOC; do not retry without user input).
4. **`security_investigation_run`** — trust **confidence_band** only when it aligns with verdict; LOW + “evidencia insuficiente” means no causal RCA.
5. Summarize **Paso a paso** table: tool, outcome (`findings` vs `empty`), event counts, and redacted samples.

## Evidence rules

- Distinguish **planned** coverage from **collected** evidence (`outcome: findings` vs `empty`).
- Partial domains (Datadog, Akamai, GitLab missing) are expected on many workspaces — list them under gaps.

## Related

- Incident symptom overlap: `incident-investigation` / `@agent-opsphere:outage-triage` for generic downtime.
- CI-only failures: `@agent-opsphere:ci-investigator` when security investigation is not needed.
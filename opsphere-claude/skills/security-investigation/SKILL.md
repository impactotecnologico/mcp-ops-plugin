---
name: security-investigation
description: Read-only multi-domain security investigations via security_investigation_plan and security_investigation_run (Fase 1+2). Use for credential abuse, edge/WAF signals, or CI compromise triage with explicit gaps, declarative polarity, and calibrated confidence.
---

# Security Investigation

Playbook for Opsphere **security investigation** tools (Fase 1+2). Read-only; no OpenSpec.

## When to use

- Suspicious API or credential activity, unknown IPs, Cloudflare/WAF anomalies, or CI/workflow drift tied to a security incident.
- User wants a **plan + run** with coverage matrix and Veredicto markdown — not ad-hoc scattered tools.
- IOC pivot or containment **proposals** (never execution) via `security_ioc_pivot` / `security_containment_propose`.

## Steps

1. Confirm workspace (`ops_accounts_list` / active context) — do not switch without user approval.
2. Collect: `incident_type` (or symptom), `window_hours`, optional `iocs` (IPv4 for WAF audit; `org/repo` if GitHub scope is not the default catalog repo).
3. **`security_investigation_plan`** — inspect skipped steps (`ioc_required`, `missing_config`, `session_required`, `permission_denied`).
4. **`security_investigation_run`** — read Paso a paso: **outcome** `findings` vs `empty` vs **skipped** vs **failed**. Confidence uses declarative **polarity** (`supports` / `rejects`) on timeline evidence, not narrative alone.
5. Optional: **`security_ioc_pivot`** for a single validated IOC; **`security_containment_propose`** for reversible WAF/IAM/key proposals only.
6. Summarize gaps, `missing_iam_action` when AWS denies, and `ops_execution_budget` if advertised.

## Evidence rules

- Distinguish **planned** coverage from **collected** evidence (`findings` vs `empty`).
- Azure Log Analytics / Key Vault / default CloudWatch log group missing in catalog → **`skipped` / `missing_config`**, not failed.
- Partial domains are expected — list under gaps; do not claim RCA on LOW + “evidencia insuficiente”.

## Related

- Generic downtime: `incident-investigation` / `@agent-opsphere:outage-triage`.
- CI-only failures: `@agent-opsphere:ci-investigator` when security playbook is not needed.
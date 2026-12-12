#!/usr/bin/env bash
# Pre-publish validation for the Opsphere Cursor plugin (no runtime deps).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
FAIL=0

red() { echo "FAIL: $*"; FAIL=1; }
ok() { echo "OK: $*"; }

HAS_RG=0
if command -v rg >/dev/null 2>&1; then
  HAS_RG=1
fi

search_quiet() {
  local pattern="$1"
  shift
  if [[ "$HAS_RG" -eq 1 ]]; then
    rg -q -- "$pattern" "$@"
  else
    grep -E -q -- "$pattern" "$@"
  fi
}

search_list_files() {
  local pattern="$1"
  shift
  if [[ "$HAS_RG" -eq 1 ]]; then
    rg -l -- "$pattern" "$@" 2>/dev/null
  else
    grep -E -l -- "$pattern" "$@" 2>/dev/null
  fi
}

tracked_match_exists() {
  local pattern="$1"
  shift || true
  if [[ "$#" -eq 0 ]]; then
    return 1
  fi
  search_list_files "$pattern" "$@" >/dev/null
}

echo "=== Opsphere plugin — public repo validation ==="

# 1. Required manifest files
for f in .cursor-plugin/plugin.json .codex-plugin/plugin.json .claude-plugin/marketplace.json opsphere-claude/.claude-plugin/plugin.json opsphere-claude/.mcp.json .codex.mcp.json mcp.json README.md CHANGELOG.md LICENSE; do
  [[ -f "$f" ]] || { red "missing $f"; continue; }
  ok "$f exists"
done

# 2. Icon (PNG for marketplace; SVG for Cursor UI)
[[ -f assets/icon.png || -f assets/logo-icon.svg || -f assets/isotipo.png ]] \
  || red "no plugin icon (assets/icon.png or logo-icon.svg)"
[[ -f assets/icon.png ]] && ok "assets/icon.png"

# 3. JSON syntax
for j in .cursor-plugin/plugin.json .cursor-plugin/marketplace.json .codex-plugin/plugin.json .claude-plugin/marketplace.json opsphere-claude/.claude-plugin/plugin.json opsphere-claude/.mcp.json .agents/plugins/marketplace.json .codex.mcp.json mcp.json client-connectivity/catalog.json opsphere-opencode/mcp/opsphere.json opsphere-opencode/opencode.json opsphere-antigravity/plugin.json opsphere-antigravity/mcp.json opsphere-antigravity/mcp_config.json opsphere-warp/mcp/opsphere.json opsphere-copilot/plugin.json opsphere-copilot/mcp.json .github/plugin/marketplace.json; do
  [[ -f "$j" ]] || continue
  python3 -m json.tool "$j" >/dev/null || red "invalid JSON: $j"
done
if [[ -f hooks/hooks.json ]]; then
  python3 -m json.tool hooks/hooks.json >/dev/null || red "invalid JSON: hooks/hooks.json"
  if search_quiet 'workspaceOpen' hooks/hooks.json; then
    red "hooks/hooks.json must not define workspaceOpen (no auto shell on open)"
  else
    ok "hooks/hooks.json present without workspaceOpen"
  fi
else
  ok "no hooks/hooks.json (no auto shell on workspace open)"
fi
ok "JSON manifests parse"

# 4. No secrets / env in tree
if search_quiet '^\.env$|^\.env\..*|^\*\.env$' .gitignore; then ok ".env gitignored"; else red ".env not in .gitignore"; fi
[[ ! -f .env ]] || red ".env must not be committed"

# 5. package.json — no npm install lifecycle hooks
if [[ -f package.json ]]; then
  if python3 -c "
import json, sys
scripts = json.load(open('package.json')).get('scripts') or {}
bad = [k for k in scripts if k in ('preinstall', 'postinstall', 'prepare', 'install')]
sys.exit(1 if bad else 0)
"; then
    ok "package.json has no install lifecycle hooks"
  else
    red "package.json must not define preinstall/postinstall/prepare/install"
  fi
fi

# 6. scripts/ — maintainer CI only (no runtime shell in bundle)
ALLOWED_SCRIPTS=(openai-review-cases.json package-openai.mjs package-openai.test.mjs ci-validate.sh codex-install.sh codex-mcp-config.sh plan-entitlement-invariants.mjs phase6-ux-invariants.mjs multiclient-release-invariants.mjs plugin-inventory.test.mjs sync-cursor-marketplace.mjs sync-portable-skills.mjs sync-claude-package.mjs claude-package.test.mjs warp-package.test.mjs opencode-package.test.mjs antigravity-package.test.mjs copilot-package.test.mjs generate-client-guides.mjs sync-memory-policy.mjs memory-policy.test.mjs memory-policy.canonical.md memory-policy.short.md)
EXTRA_SCRIPTS=()
while IFS= read -r script; do
  [[ -z "$script" ]] && continue
  # Exact maintainer-only R08 paths; do not allow arbitrary new scripts/directories.
  case "$script" in
    scripts/openai-public-skills/configure-integration/SKILL.md|scripts/openai-public-skills/plan-and-usage/SKILL.md) continue ;;
    scripts/claude-package/config.mjs|scripts/claude-package/overlay-pins.json|scripts/claude-package/overlays/skills/reconnect/SKILL.md|scripts/claude-package/overlays/skills/opsphere-welcome/SKILL.md) continue ;;
    scripts/supply-chain/check.mjs|scripts/supply-chain/inventory.mjs|scripts/supply-chain/verify-image.mjs|scripts/supply-chain/supply-chain.test.mjs|scripts/supply-chain/sign-release.mjs|scripts/supply-chain/sign-release.test.mjs|scripts/supply-chain/scan-release.mjs) continue ;;
  esac
  base="$(basename "$script")"
  allowed=0
  for a in "${ALLOWED_SCRIPTS[@]}"; do
    [[ "$base" == "$a" ]] && { allowed=1; break; }
  done
  [[ "$allowed" -eq 0 ]] && EXTRA_SCRIPTS+=("$script")
done < <(find scripts -type f 2>/dev/null || true)
if [[ "${#EXTRA_SCRIPTS[@]}" -gt 0 ]]; then
  red "unexpected files in scripts/: ${EXTRA_SCRIPTS[*]}"
else
  ok "scripts/ contains only allowed maintainer scripts"
fi

# 7. Sensitive patterns in tracked files (not docs about env var *names*)
TRACKED="$(git ls-files 2>/dev/null || find . -type f ! -path './.git/*')"
SCAN_FILES=()
while IFS= read -r f; do
  [[ -z "$f" ]] && continue
  [[ "$f" == "scripts/ci-validate.sh" ]] && continue
  SCAN_FILES+=("$f")
done <<<"$TRACKED"
if tracked_match_exists 'AKIA[0-9A-Z]{16}|ghp_[a-zA-Z0-9]{20,}|sk-[a-zA-Z0-9]{20,}' "${SCAN_FILES[@]}"; then
  red "possible secret material in tracked files"
else
  ok "no high-confidence secret patterns in tracked files"
fi

# 8. Private IP literals in tracked files
if tracked_match_exists '192\.168\.|10\.[0-9]+\.[0-9]+\.[0-9]+|172\.(1[6-9]|2[0-9]|3[0-1])\.' "${SCAN_FILES[@]}"; then
  red "private IP literals in tracked files"
else
  ok "no private IP literals in tracked tree"
fi

# 9. _internal must not be tracked
if git ls-files _internal 2>/dev/null | grep -q .; then
  red "_internal/ is tracked — must stay gitignored"
else
  ok "_internal/ not tracked"
fi

# 10. mcp.json public endpoint only
if search_quiet 'mcp-cursor\.opsphere\.io' mcp.json; then ok "mcp.json uses public gateway URL"; else red "unexpected mcp.json URL"; fi
if search_quiet 'cursor-mcp' mcp.json && search_quiet '"scopes"' mcp.json; then
  ok "mcp.json bundles cursor-mcp CLIENT_ID and OAuth scopes"
else
  red "mcp.json must include auth.CLIENT_ID cursor-mcp and scopes (e.g. mcp:tools)"
fi
if search_quiet 'mcp-cursor\.opsphere\.io' .codex.mcp.json; then ok ".codex.mcp.json uses public gateway URL"; else red "unexpected .codex.mcp.json URL"; fi
if search_quiet '"auth"[[:space:]]*:[[:space:]]*"oauth"' .codex.mcp.json; then ok ".codex.mcp.json uses oauth auth"; else red ".codex.mcp.json must set auth oauth"; fi
if search_quiet 'codex-mcp' .codex.mcp.json && search_quiet 'User-Agent' .codex.mcp.json && search_quiet 'oauth_resource' .codex.mcp.json; then
  ok ".codex.mcp.json bundles Codex OAuth client_id, User-Agent, oauth_resource"
else
  red ".codex.mcp.json must include oauth.client_id, http_headers.User-Agent, oauth_resource for ChatGPT desktop"
fi

# 11–14. Cursor submission checklist (frontmatter, logo, paths, version sync)
if ROOT="$ROOT" python3 <<'PY'
import glob
import json
import os
import re
import sys

ROOT = os.environ.get("ROOT", ".")
failures: list[str] = []


def fail(msg: str) -> None:
    failures.append(msg)
    print(f"FAIL: {msg}")


# 11. Frontmatter name + description on commands/, skills/, and agents/
for pattern in ("commands/*.md", "skills/*/SKILL.md", "agents/*.md"):
    for path in sorted(glob.glob(os.path.join(ROOT, pattern))):
        rel = os.path.relpath(path, ROOT)
        with open(path, encoding="utf-8") as f:
            content = f.read()
        if not content.startswith("---"):
            fail(f"missing YAML frontmatter: {rel}")
            continue
        parts = content.split("---", 2)
        if len(parts) < 3:
            fail(f"invalid frontmatter delimiters: {rel}")
            continue
        fm = parts[1]
        if not re.search(r"^name:\s*\S", fm, re.MULTILINE):
            fail(f"frontmatter missing name: {rel}")
        if not re.search(r"^description:\s*\S", fm, re.MULTILINE):
            fail(f"frontmatter missing description: {rel}")

if not failures:
    print("OK: commands/skills/agents frontmatter (name + description)")

# 12. Logo referenced in manifests exists
with open(os.path.join(ROOT, ".cursor-plugin/plugin.json"), encoding="utf-8") as f:
    plugin = json.load(f)
logo = plugin.get("logo")
if not logo:
    fail("plugin.json missing logo field")
elif not os.path.isfile(os.path.join(ROOT, logo)):
    fail(f"plugin.json logo not found: {logo}")
else:
    print(f"OK: plugin.json logo exists ({logo})")

with open(os.path.join(ROOT, ".cursor-plugin/marketplace.json"), encoding="utf-8") as f:
    marketplace = json.load(f)
plugin_root = (marketplace.get("metadata") or {}).get("pluginRoot", "")
allowed_marketplace_entry_fields = {"name", "source", "description", "minClientVersions"}
for i, entry in enumerate(marketplace.get("plugins") or []):
    extra = set(entry) - allowed_marketplace_entry_fields
    if extra:
        fail(f"marketplace.json plugins[{i}] unsupported fields: {sorted(extra)}")
    source = entry.get("source")
    if not isinstance(source, str) or source in {".", "./"} or source.startswith("./"):
        fail(f"marketplace.json plugins[{i}] source must be a bare plugin directory name")
        continue
    nested_manifest = os.path.join(ROOT, plugin_root, source, ".cursor-plugin", "plugin.json")
    if not os.path.isfile(nested_manifest):
        fail(f"marketplace.json plugins[{i}] does not resolve to {nested_manifest}")
    else:
        print(f"OK: marketplace.json plugins[{i}] resolves to {os.path.relpath(nested_manifest, ROOT)}")

# 13. No parent-segment or absolute paths in JSON manifests
MANIFESTS = (
    ".cursor-plugin/plugin.json",
    ".cursor-plugin/marketplace.json",
    "mcp.json",
    ".claude-plugin/marketplace.json",
    "opsphere-claude/.claude-plugin/plugin.json",
    "opsphere-claude/.mcp.json",
)


def walk_strings(obj, label: str, trail: str = "") -> None:
    if isinstance(obj, str):
        key = f"{label}{trail}"
        if "/.." in obj or obj.startswith("..") or "/../" in obj:
            fail(f"{key}: path contains '..': {obj!r}")
        if re.match(r"^/[A-Za-z]", obj):
            fail(f"{key}: absolute filesystem path: {obj!r}")
    elif isinstance(obj, dict):
        for k, v in obj.items():
            walk_strings(v, label, f"{trail}.{k}" if trail else f".{k}")
    elif isinstance(obj, list):
        for idx, v in enumerate(obj):
            walk_strings(v, label, f"{trail}[{idx}]")


for manifest in MANIFESTS:
    manifest_path = os.path.join(ROOT, manifest)
    with open(manifest_path, encoding="utf-8") as f:
        data = json.load(f)
    before = len(failures)
    walk_strings(data, manifest)
    if len(failures) == before:
        print(f"OK: {manifest} has no .. or absolute paths")

# 14. Version sync plugin.json ↔ marketplace.json
plugin_version = plugin.get("version")
metadata_version = (marketplace.get("metadata") or {}).get("version")
if plugin_version != metadata_version:
    fail(
        f"version mismatch: plugin.json={plugin_version!r} vs "
        f"marketplace metadata={metadata_version!r}"
    )
else:
    print(f"OK: plugin.json and marketplace metadata version ({plugin_version})")

for i, entry in enumerate(marketplace.get("plugins") or []):
    source = entry.get("source")
    if not isinstance(source, str):
        continue
    nested_manifest = os.path.join(ROOT, plugin_root, source, ".cursor-plugin", "plugin.json")
    if not os.path.isfile(nested_manifest):
        continue
    with open(nested_manifest, encoding="utf-8") as f:
        nested_version = json.load(f).get("version")
    if nested_version != plugin_version:
        fail(f"version mismatch: plugin.json={plugin_version!r} vs nested plugin={nested_version!r}")
    else:
        print(f"OK: canonical and Git marketplace plugin versions ({plugin_version})")

sys.exit(1 if failures else 0)
PY
then
  :
else
  FAIL=1
fi

# 15. Deployment catalog skills document Team plugin restriction
for skill in skills/set-work-context/SKILL.md skills/configure-deployment-catalog/SKILL.md; do
  if [[ -f "$skill" ]] && search_quiet 'WorkContextForbiddenError' "$skill"; then
    ok "$skill documents WorkContextForbiddenError"
  else
    red "$skill must document WorkContextForbiddenError for Team tenants"
  fi
done

# 16. Codex plugin manifest (independent version from Cursor)
if ROOT="$ROOT" python3 <<'PY'
import glob
import json
import os
import re
import sys

ROOT = os.environ.get("ROOT", ".")
failures: list[str] = []


def fail(msg: str) -> None:
    failures.append(msg)
    print(f"FAIL: {msg}")


codex_path = os.path.join(ROOT, ".codex-plugin/plugin.json")
if not os.path.isfile(codex_path):
    fail("missing .codex-plugin/plugin.json")
else:
    with open(codex_path, encoding="utf-8") as f:
        codex = json.load(f)
    version = codex.get("version")
    if not version or not re.match(r"^\d+\.\d+\.\d+", str(version)):
        fail(f".codex-plugin/plugin.json invalid version: {version!r}")
    else:
        print(f"OK: .codex-plugin/plugin.json version ({version})")
    skills_ref = codex.get("skills")
    if skills_ref != "./skills/":
        fail(f".codex-plugin/plugin.json skills must be ./skills/ (got {skills_ref!r})")
    mcp_ref = codex.get("mcpServers")
    if mcp_ref != "./.codex.mcp.json":
        fail(f".codex-plugin/plugin.json mcpServers must be ./.codex.mcp.json (got {mcp_ref!r})")
    iface = codex.get("interface") or {}
    icon = iface.get("composerIcon") or iface.get("logo")
    if icon and not os.path.isfile(os.path.join(ROOT, icon.lstrip("./"))):
        fail(f".codex-plugin composerIcon/logo not found: {icon}")
    elif icon:
        print(f"OK: .codex-plugin interface icon exists ({icon})")

codex_skills = {
    "incident-investigation",
    "endpoint-health",
    "ci-investigation",
    "postmortem-writer",
    "configure-integration",
    "set-work-context",
    "configure-deployment-catalog",
    "run-macro-workflows",
    "plan-and-usage",
    "link-account",
    "open-work-context",
    "reconnect",
    "qa-test-investigation",
    "qa-release-readiness",
}
for name in sorted(codex_skills):
  path = os.path.join(ROOT, "skills", name, "SKILL.md")
  if not os.path.isfile(path):
    fail(f"Codex skill missing: skills/{name}/SKILL.md")
    continue
  with open(path, encoding="utf-8") as f:
    content = f.read()
  if not content.startswith("---"):
    fail(f"Codex skill missing frontmatter: skills/{name}/SKILL.md")
    continue
  parts = content.split("---", 2)
  fm = parts[1]
  if not re.search(r"^name:\s*" + re.escape(name) + r"\s*$", fm, re.MULTILINE):
    fail(f"Codex skill name mismatch: skills/{name}/SKILL.md")
  if not re.search(r"^description:\s*\S", fm, re.MULTILINE):
    fail(f"Codex skill missing description: skills/{name}/SKILL.md")

if not failures:
  print(f"OK: Codex skills frontmatter ({len(codex_skills)} skills)")

sys.exit(1 if failures else 0)
PY
then
  :
else
  FAIL=1
fi

# 17. Claude plugin package (opsphere-claude/) + marketplace (independent version from Cursor/Codex)
if ROOT="$ROOT" python3 <<'PY'
import json
import os
import re
import sys

ROOT = os.environ.get("ROOT", ".")
failures: list[str] = []


def fail(msg: str) -> None:
    failures.append(msg)
    print(f"FAIL: {msg}")


PACKAGE = "opsphere-claude"
claude_plugin_path = os.path.join(ROOT, PACKAGE, ".claude-plugin/plugin.json")
claude_mcp_path = os.path.join(ROOT, PACKAGE, ".mcp.json")
claude_marketplace_path = os.path.join(ROOT, ".claude-plugin/marketplace.json")

# The repo root must not look like a Claude plugin: the directory submission is the package folder.
for legacy in (".claude-plugin/plugin.json", ".claude.mcp.json"):
    if os.path.exists(os.path.join(ROOT, legacy)):
        fail(f"{legacy} must not exist at the repo root — the Claude plugin lives in {PACKAGE}/")
    else:
        print(f"OK: no root {legacy}")

claude_plugin: dict = {}
if not os.path.isfile(claude_plugin_path):
    fail(f"missing {PACKAGE}/.claude-plugin/plugin.json")
else:
    with open(claude_plugin_path, encoding="utf-8") as f:
        claude_plugin = json.load(f)
    if claude_plugin.get("name") != "opsphere":
        fail(f"{PACKAGE} plugin name must stay 'opsphere' (got {claude_plugin.get('name')!r})")
    version = claude_plugin.get("version")
    if not version or not re.match(r"^\d+\.\d+\.\d+", str(version)):
        fail(f"{PACKAGE}/.claude-plugin/plugin.json invalid version: {version!r}")
    else:
        print(f"OK: {PACKAGE}/.claude-plugin/plugin.json version ({version})")
    if "mcpServers" in claude_plugin:
        fail(f"{PACKAGE}/.claude-plugin/plugin.json must not set mcpServers (use {PACKAGE}/.mcp.json)")
    for key in ("description", "author", "license", "icon", "privacyPolicyUrl", "termsOfServiceUrl", "supportUrl", "documentationUrl"):
        if not claude_plugin.get(key):
            fail(f"{PACKAGE}/.claude-plugin/plugin.json missing directory field {key}")
    for key in ("homepage", "privacyPolicyUrl", "termsOfServiceUrl", "supportUrl", "documentationUrl"):
        value = claude_plugin.get(key)
        if value and not str(value).startswith("https://"):
            fail(f"{PACKAGE}/.claude-plugin/plugin.json {key} must be https: {value!r}")
    icon = claude_plugin.get("icon")
    if icon and not os.path.isfile(os.path.join(ROOT, PACKAGE, icon)):
        fail(f"{PACKAGE} icon not found: {icon!r}")
    else:
        print(f"OK: {PACKAGE} directory listing fields")

if not os.path.isfile(claude_mcp_path):
    fail(f"missing {PACKAGE}/.mcp.json")
else:
    with open(claude_mcp_path, encoding="utf-8") as f:
        claude_mcp = json.load(f)
    servers = claude_mcp.get("mcpServers") or {}
    if list(servers) != ["opsphere"]:
        fail(f"{PACKAGE}/.mcp.json must declare exactly one server named 'opsphere' (got {list(servers)!r})")
    opsphere = servers.get("opsphere") or {}
    if opsphere.get("type") != "http":
        fail(f'{PACKAGE}/.mcp.json opsphere.type must be "http" (got {opsphere.get("type")!r})')
    else:
        print(f'OK: {PACKAGE}/.mcp.json sets opsphere.type "http"')
    if opsphere.get("url") != "https://mcp-cursor.opsphere.io/mcp":
        fail(f"{PACKAGE}/.mcp.json unexpected gateway URL: {opsphere.get('url')!r}")
    else:
        print(f"OK: {PACKAGE}/.mcp.json uses public gateway URL")
    if "headers" in opsphere:
        fail(f"{PACKAGE}/.mcp.json must not carry headers (no credentials in plugin files)")
    oauth = opsphere.get("oauth") or {}
    if oauth.get("clientId") != "claude-mcp":
        fail(f'{PACKAGE}/.mcp.json oauth.clientId must be "claude-mcp" (got {oauth.get("clientId")!r})')
    else:
        print(f"OK: {PACKAGE}/.mcp.json bundles claude-mcp OAuth clientId")
    if oauth.get("callbackPort") != 8787:
        fail(f"{PACKAGE}/.mcp.json oauth.callbackPort must be 8787 (got {oauth.get('callbackPort')!r})")
    else:
        print(f"OK: {PACKAGE}/.mcp.json pins oauth.callbackPort 8787")

RESERVED_MARKETPLACE_NAMES = {
    "claude-plugins-official",
    "claude-community",
    "anthropic-marketplace",
}

if not os.path.isfile(claude_marketplace_path):
    fail("missing .claude-plugin/marketplace.json")
else:
    with open(claude_marketplace_path, encoding="utf-8") as f:
        claude_marketplace = json.load(f)
    mp_name = claude_marketplace.get("name")
    if not mp_name or mp_name in RESERVED_MARKETPLACE_NAMES:
        fail(f".claude-plugin/marketplace.json name invalid or reserved: {mp_name!r}")
    else:
        print(f"OK: .claude-plugin/marketplace.json name ({mp_name})")
    entries = claude_marketplace.get("plugins") or []
    if len(entries) != 1:
        fail(".claude-plugin/marketplace.json must list exactly one plugin")
    plugin_version = claude_plugin.get("version")
    for i, entry in enumerate(entries):
        if entry.get("name") != "opsphere":
            fail(f".claude-plugin/marketplace.json plugins[{i}].name must stay 'opsphere'")
        entry_source = entry.get("source")
        if entry_source != f"./{PACKAGE}":
            fail(f".claude-plugin/marketplace.json plugins[{i}].source must be './{PACKAGE}' (got {entry_source!r})")
        else:
            print(f"OK: .claude-plugin/marketplace.json plugins[{i}].source ({entry_source})")
        entry_version = entry.get("version")
        if plugin_version and entry_version != plugin_version:
            fail(
                f"version mismatch: {PACKAGE}/.claude-plugin/plugin.json={plugin_version!r} vs "
                f".claude-plugin/marketplace.json plugins[{i}]={entry_version!r}"
            )
        else:
            print(f"OK: Claude plugin and marketplace plugins[{i}] version ({entry_version})")

sys.exit(1 if failures else 0)
PY
then
  :
else
  FAIL=1
fi

# 18. Execution policy agent contract documented
if search_quiet 'execution_policy_missing|execution_module_not_enabled|execution_budget_exhausted|-32003' rules/onboarding-guide.mdc; then
  ok "onboarding-guide documents execution policy denials"
else
  red "onboarding-guide.mdc must document execution policy JSON-RPC denials (-32003/-32004)"
fi
if search_quiet 'Never include in .tools/call. arguments' rules/onboarding-guide.mdc || \
   search_quiet 'Never include in `tools/call` arguments' rules/onboarding-guide.mdc; then
  ok "onboarding-guide warns against sending policy fields in tools/call"
else
  red "onboarding-guide must tell agents never to send policy authority fields in tools/call"
fi
if search_quiet 'workload_type.*derived and signed|derived and signed.*workload_type' rules/onboarding-guide.mdc && \
   search_quiet 'terminal_for_run=true' rules/onboarding-guide.mdc skills/noibu-analytics/SKILL.md && \
   search_quiet 'at most 48 Noibu data calls' skills/noibu-analytics/SKILL.md; then
  ok "automation contract is bounded and server-authoritative"
else
  red "automation contract must keep workload identity server-side, stop terminal runs, and bound Noibu calls"
fi
if search_quiet 'there is no Opsphere Noibu macro' skills/noibu-analytics/SKILL.md; then
  ok "Noibu automation uses existing atomic tools without a new macro"
else
  red "Noibu automation guidance must explicitly exclude a new macro"
fi
if search_quiet 'BROKER_SUBPROCESS_BUSY|WORKSPACE_ACCESS_REVOKED' docs/TROUBLESHOOTING.md; then
  ok "TROUBLESHOOTING documents broker subprocess and workspace errors"
else
  red "docs/TROUBLESHOOTING.md must document BROKER_SUBPROCESS_BUSY and WORKSPACE_ACCESS_REVOKED"
fi

# Isolation: OpenCode, Antigravity and Copilot packages must not land at the repo root
if [[ -e opencode.json || -e .opencode || -e mcp_config.json || -e marketplace.json || -e .github/mcp.json || -e .github/plugin/plugin.json ]]; then
  red "OpenCode/Antigravity/Copilot manifests must stay inside their packages, not the repo root"
else
  ok "no repo-root OpenCode, Antigravity or Copilot MCP/marketplace manifests"
fi
if [[ -f opsphere-antigravity/hooks.json || -f opsphere-copilot/hooks.json ]]; then
  red "portable packages must not ship hooks.json (no auto-exec hooks)"
else
  ok "Antigravity and Copilot packages have no hooks.json"
fi
if [[ -f opsphere-opencode/mcp/opsphere.json ]] && python3 -c "import json; c=json.load(open('opsphere-opencode/mcp/opsphere.json')); s=c['mcp']['opsphere']; assert s.get('codemode') is False; assert s.get('timeout')>=60000; assert 'oauth' not in s"; then
  ok "OpenCode MCP snippet uses DCR, catalog timeout and codemode false"
else
  red "opsphere-opencode/mcp/opsphere.json must set type remote, timeout>=60000, codemode false, no oauth client secret"
fi
if [[ -f opsphere-antigravity/mcp.json ]] && python3 -c "
import json
c=json.load(open('opsphere-antigravity/mcp.json'))
assert c.get('\$schema')=='https://agent-plugins.org/schemas/1.0.0/mcp.schema.json'
s=c['mcpServers']['opsphere']
assert s.get('type')=='streamable-http'
assert s.get('url')=='https://mcp-cursor.opsphere.io/mcp'
assert 'serverUrl' not in s and 'oauth' not in s and 'headers' not in s
p=json.load(open('opsphere-antigravity/plugin.json'))
assert p.get('\$schema')=='https://agent-plugins.org/schemas/1.0.0/plugin.schema.json'
assert p.get('name')=='opsphere'
n=json.load(open('opsphere-antigravity/mcp_config.json'))
ns=n['mcpServers']['opsphere']
assert ns.get('serverUrl')=='https://mcp-cursor.opsphere.io/mcp'
assert 'oauth' not in ns and 'headers' not in ns and 'client_id' not in ns
"; then
  ok "Antigravity ships Agent Plugins mcp.json and native mcp_config.json without OAuth secrets"
else
  red "opsphere-antigravity must ship plugin.json, mcp.json (streamable-http url) and mcp_config.json (serverUrl) with no OAuth fields"
fi
if [[ -f opsphere-copilot/mcp.json ]] && python3 -c "
import json
c=json.load(open('opsphere-copilot/mcp.json'))
assert c.get('\$schema')=='https://agent-plugins.org/schemas/1.0.0/mcp.schema.json'
s=c['mcpServers']['opsphere']
assert s.get('type')=='streamable-http'
assert s.get('url')=='https://mcp-cursor.opsphere.io/mcp'
assert 'serverUrl' not in s and 'oauth' not in s and 'headers' not in s
p=json.load(open('opsphere-copilot/plugin.json'))
assert p.get('\$schema')=='https://agent-plugins.org/schemas/1.0.0/plugin.schema.json'
assert p.get('name')=='opsphere'
m=json.load(open('.github/plugin/marketplace.json'))
assert m['plugins'][0]['source']=='./opsphere-copilot'
import os
assert not os.path.exists('opsphere-copilot/agents')
assert not os.path.exists('opsphere-copilot/install.mjs')
"; then
  ok "Copilot ships Agent Plugins mcp.json without OAuth secrets and marketplace source ./opsphere-copilot"
else
  red "opsphere-copilot must ship plugin.json and mcp.json (streamable-http url) with Copilot marketplace source ./opsphere-copilot"
fi

# Phase 6 Community UX content invariants
if node scripts/phase6-ux-invariants.mjs; then
  ok "phase6 UX content invariants"
else
  red "phase6 UX content invariants failed"
fi

# Client tenant / customer literals must not appear in the public bundle (patterns embedded here — no separate list file)
CLIENT_LITERAL_SCAN=()
while IFS= read -r f; do
  [[ -z "$f" ]] && continue
  [[ "$f" == "scripts/ci-validate.sh" ]] && continue
  CLIENT_LITERAL_SCAN+=("$f")
done <<<"$TRACKED"
CLIENT_LITERAL_PATTERN='breitling|moeve|gallet|universalgeneve|ug-static'
CLIENT_LITERAL_HIT=0
if [[ "$HAS_RG" -eq 1 ]]; then
  if rg -i -q -- "$CLIENT_LITERAL_PATTERN" "${CLIENT_LITERAL_SCAN[@]}" 2>/dev/null; then
    CLIENT_LITERAL_HIT=1
    rg -n -i -- "$CLIENT_LITERAL_PATTERN" "${CLIENT_LITERAL_SCAN[@]}" 2>/dev/null | head -20 || true
  fi
elif [[ "${#CLIENT_LITERAL_SCAN[@]}" -gt 0 ]]; then
  if grep -E -i -q -- "$CLIENT_LITERAL_PATTERN" "${CLIENT_LITERAL_SCAN[@]}" 2>/dev/null; then
    CLIENT_LITERAL_HIT=1
  fi
fi
if [[ "$CLIENT_LITERAL_HIT" -eq 1 ]]; then
  red "client-specific tenant or brand literals in tracked files (use acme/example.com placeholders)"
else
  ok "no client-specific tenant literals in tracked tree"
fi

echo "=== done (failures: $FAIL) ==="
exit "$FAIL"

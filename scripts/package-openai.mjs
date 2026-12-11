#!/usr/bin/env node
// Maintainer-only public OpenAI package. Desktop/other-client MCP files are inputs
// to their own distributions and must never be copied into this ZIP.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { values } = parseArgs({
  options: {
    'new-listing': { type: 'boolean', default: false },
    'output-dir': { type: 'string' },
  },
});
const newListing = values['new-listing'];
const output = path.resolve(values['output-dir'] ?? path.join(root, 'dist/openai'));
const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'opsphere-openai-'));
const digest = data => createHash('sha256').update(data).digest('hex');
const readJson = name => JSON.parse(fs.readFileSync(path.join(root, name), 'utf8'));
const manifest = readJson('.codex-plugin/plugin.json');
// The directory package version is independent of every Git marketplace manifest.
manifest.version = '1.0.27';
if (!/^\d+\.\d+\.\d+$/.test(manifest.version)) throw new Error('Invalid release version');
const files = new Map();
function put(name, data) {
  if (files.has(name)) throw new Error('Duplicate package path: ' + name);
  files.set(name, Buffer.from(data));
}
function copy(source, destination) {
  const stat = fs.lstatSync(path.join(root, source));
  if (stat.isSymbolicLink()) throw new Error('Refusing symlink: ' + source);
  if (stat.isDirectory()) {
    for (const name of fs.readdirSync(path.join(root, source)).sort()) {
      if (name === '.DS_Store' || name === '__MACOSX' || name.startsWith('._')) continue;
      copy(source + '/' + name, destination + '/' + name);
    }
  } else if (stat.isFile()) put(destination, fs.readFileSync(path.join(root, source)));
  else throw new Error('Unsupported file: ' + source);
}
function sanitizePublicSkill(name, update) {
  const member = `skills/${name}/SKILL.md`;
  files.set(member, Buffer.from(update(files.get(member).toString('utf8'))));
}
try {
  // Explicit distribution roots. No root mcp.json, scripts, agents, hooks,
  // other-client descriptors, local review policy, or credentials.
  copy('skills', 'skills');
  for (const [member] of files) {
    if (member.startsWith('skills/configure-integration/') || member.startsWith('skills/plan-and-usage/')) {
      files.delete(member);
    }
  }
  copy('scripts/openai-public-skills', 'skills');
  sanitizePublicSkill('opsphere-onboarding', skill => skill
    .replace('`ops_configure_integration`, ', '')
    .replace(/^Always use the `configure-integration` skill.*$/m,
      'Use the `configure-integration` skill to direct provider setup to the Opsphere account portal. Keep credentials in the secure setup flow.')
    .replace(/Point to https:\/\/opsphere\.io\/pricing; do not retry or suggest re-login/g, 'Report the expired trial and stop')
    .replace(/Suggest upgrade; integration setup tools remain allowed/g, 'Explain the workspace read-only limit')
    .replace(/narrow scope or upgrade/g, 'narrow the request')
    .replace(/Upgrade guidance, or fall back/g, 'Explain eligibility, or fall back')
    .replace(/Upgrade guidance/g, 'Explain the current account entitlement')
    .replace(/suggest `ops_my_usage` or upgrade/g, 'suggest `ops_my_usage`')
    .replace(/Community quota = \*\*0\*\*; upgrade required/g, 'Community quota = **0**'));
  sanitizePublicSkill('set-work-context', skill => skill
    .replace('Use `configure-integration` for API keys.', 'Use `configure-integration` to direct provider setup to the Opsphere account portal.'));
  sanitizePublicSkill('run-macro-workflows', skill => skill
    .replace('explain upgrade', 'explain the account entitlement')
    .replace('stop with upgrade hint', 'stop with an entitlement explanation')
    .replace('Team/Enterprise required — link to pricing', 'Team/Enterprise required'));
  sanitizePublicSkill('link-account', skill => skill
    .replace('Community users get an upgrade CTA — Personal Workspace is already included and must not be linked manually.', 'Personal Workspace is included for Community accounts.')
    .replace('links after you **upgrade** to Developer or higher', 'requires Developer or higher to link')
    .replace('remove an old external link or upgrade', 'remove an old external link if appropriate')
    .replace(' See [opsphere.io/pricing](https://opsphere.io/pricing).', '')
    .replace('without the upgrade explanation', 'without explaining the current entitlement')
    .replace('Upgrade CTA (Personal Workspace included).', 'Explain the limit and that Personal Workspace is included.')
    .replace('Feature not on current plan — pricing.', 'Feature unavailable to the current account.'));
  sanitizePublicSkill('open-work-context', skill => skill
    .replace('manual linking or upgrade', 'manual linking and current workspace eligibility')
    .replace('upgrade CTA on Community', 'check the current workspace entitlement')
    .replace('Upgrade CTA — Personal Workspace remains included', 'Explain the limit. Personal Workspace remains included'));
  sanitizePublicSkill('ci-investigation', skill => skill
    .replace(' Link **https://opsphere.io/pricing** only when the gateway reports a plan restriction.', '')
    .replace('Trial ended — point to **https://opsphere.io/pricing**; stop', 'Trial ended — explain the current account status and stop'));
  sanitizePublicSkill('noibu-analytics', skill => skill
    .replace('Noibu is **not** configured via `ops_configure_integration` — the tenant links', 'The tenant links'));
  copy('opsphere-codex/skills/get-started', 'skills/get-started');
  copy('assets/logo-icon.svg', 'assets/logo-icon.svg');
  copy('LICENSE', 'LICENSE');
  manifest.description = 'DevOps and SRE workflows for investigating incidents, checking releases, and diagnosing endpoint health.';
  manifest.interface.longDescription = 'Use Opsphere to investigate service incidents, diagnose failed deployments and pipelines, and check DNS, HTTP, and TLS. Connect your Opsphere account to see your plan and usage. Operational workflows use the integrations configured for your workspace.';
  manifest.keywords = manifest.keywords.filter(keyword => !['chatgpt', 'codex', 'openai'].includes(keyword));
  manifest.mcpServers = './.mcp.json';
  delete manifest.onboardingSkill;
  manifest.extensions = {
    'com.openai': {
      onboardingSkill: './skills/get-started/SKILL.md',
      review: {
        test_cases: readJson('scripts/openai-review-cases.json'),
      },
      publication: {
        release_notes: '1.0.27: Guide provider setup through the Opsphere account portal, use the linked Azure identity for dead-letter inspection, and report usage for the connected account.',
      },
    },
  };
  put('.codex-plugin/plugin.json', JSON.stringify(manifest, null, 2) + '\n');
  const opsphere = {
    url: 'https://mcp-cursor.opsphere.io/mcp',
    type: 'streamable-http',
    extensions: {
      'com.openai': {
        auth: {
          type: 'oauth',
          authorizationUrl: 'https://mcp-cursor.opsphere.io/oauth/authorize',
          tokenUrl: 'https://mcp-cursor.opsphere.io/oauth/token',
          client: { mode: 'cimd' },
        },
      },
    },
  };
  put('.mcp.json', JSON.stringify({ mcpServers: { opsphere } }, null, 2) + '\n');
  for (const reference of [
    manifest.mcpServers,
    manifest.extensions['com.openai'].onboardingSkill,
    manifest.interface.composerIcon,
    manifest.interface.logo,
  ]) {
    if (!reference.startsWith('./') || !files.has(reference.slice(2))) {
      throw new Error('Missing or invalid package reference: ' + reference);
    }
  }
  for (const [name, data] of files) {
    fs.mkdirSync(path.dirname(path.join(stage, name)), { recursive: true });
    fs.writeFileSync(path.join(stage, name), data);
  }
  fs.mkdirSync(output, { recursive: true });
  const stem = 'opsphere-openai-' + manifest.version + (newListing ? '-new-listing-cimd' : '');
  const zipPath = path.join(output, stem + '.zip');
  // Python stdlib gives fixed timestamps, permissions and sorted archive members.
  execFileSync('python3', ['-c', [
    'import pathlib,sys,zipfile',
    'root=pathlib.Path(sys.argv[1])',
    'with zipfile.ZipFile(sys.argv[2],"w",compression=zipfile.ZIP_DEFLATED) as z:',
    ' for p in sorted(root.rglob("*")):',
    '  if p.is_file():',
    '   info=zipfile.ZipInfo(p.relative_to(root).as_posix(),(1980,1,1,0,0,0))',
    '   info.compress_type=zipfile.ZIP_DEFLATED',
    '   info.external_attr=0o100644 << 16',
    '   z.writestr(info,p.read_bytes())',
  ].join('\n'), stage, zipPath]);
  const sha256 = digest(fs.readFileSync(zipPath));
  fs.writeFileSync(path.join(output, stem + '.sha256'), sha256 + '  ' + stem + '.zip\n');
  fs.writeFileSync(path.join(output, stem + '.inventory.json'), JSON.stringify({
    version: manifest.version, sha256,
    files: [...files].sort(([a], [b]) => a.localeCompare(b)).map(([name, data]) => ({
      path: name, bytes: data.length, sha256: digest(data),
    })),
  }, null, 2) + '\n');
  console.log(zipPath);
} finally {
  fs.rmSync(stage, { recursive: true, force: true });
}

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const inventoryPath = path.join(root, 'docs/PLUGIN-INVENTORY.md');

const EXPECTED_AGENT_FILES = [
  'ci-investigator.md',
  'endpoint-health.md',
  'outage-triage.md',
  'postmortem-writer.md',
  'qa-release-readiness.md',
  'qa-test-investigator.md',
  'security-investigation.md',
];

const EXPECTED_SKILL_DIRS = [
  'ci-investigation',
  'configure-deployment-catalog',
  'configure-integration',
  'connect-another-client',
  'endpoint-health',
  'evidence-backed-verdict',
  'incident-investigation',
  'link-account',
  'noibu-analytics',
  'open-work-context',
  'opsphere-onboarding',
  'plan-and-usage',
  'postmortem-writer',
  'qa-release-readiness',
  'qa-test-investigation',
  'reconnect',
  'run-macro-workflows',
  'security-investigation',
  'set-work-context',
];

test('PLUGIN-INVENTORY.md documents the canonical subagents and skills', () => {
  const doc = fs.readFileSync(inventoryPath, 'utf8');
  assert.match(doc, /\*\*7\*\* read-only subagents/u);
  assert.match(doc, /\*\*19\*\* skills at the repository root/u);
  for (const file of EXPECTED_AGENT_FILES) {
    assert.match(doc, new RegExp(String.raw`\`${file.replace('.md', '')}\.md\``));
  }
  for (const dir of EXPECTED_SKILL_DIRS) {
    assert.match(doc, new RegExp(String.raw`\`${dir}\``));
  }
});

test('agents/ and skills/ match the canonical inventory', () => {
  const agentsDir = path.join(root, 'agents');
  const agentFiles = fs
    .readdirSync(agentsDir)
    .filter((name) => name.endsWith('.md'))
    .sort();
  assert.deepEqual(agentFiles, [...EXPECTED_AGENT_FILES].sort());

  const skillsDir = path.join(root, 'skills');
  const skillDirs = fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
  const skillNames = skillDirs
    .map((entry) => entry.name)
    .filter((name) => fs.existsSync(path.join(skillsDir, name, 'SKILL.md')))
    .sort();
  assert.deepEqual(skillNames, [...EXPECTED_SKILL_DIRS].sort());
});
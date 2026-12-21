#!/usr/bin/env node
// Generates the Claude plugin package (opsphere-claude/skills and opsphere-claude/agents)
// from the shared root sources, so Cursor, Codex and portable clients keep reading
// skills/, commands/ and agents/ exactly as before.
//
//   node scripts/sync-claude-package.mjs           regenerate opsphere-claude/{skills,agents}
//   node scripts/sync-claude-package.mjs --check   fail on drift (CI)
//   node scripts/sync-claude-package.mjs --pin-overlays   re-pin full-file overlays after review
//
// Hand-maintained files (plugin.json, .mcp.json, README.md, LICENSE, assets/) are never touched.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  AGENT_ONLY_NAMES,
  COMMANDS_AS_SKILLS,
  COMMANDS_SKIPPED,
  FULL_OVERLAYS,
  REPLACEMENTS,
  REWRITE_EXEMPT_PREFIXES,
  SKILLS_EXCLUDED,
  SLASH_TARGETS,
} from './claude-package/config.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const packageDir = path.join(root, 'opsphere-claude');
const overlayDir = path.join(root, 'scripts', 'claude-package', 'overlays');
const pinsFile = path.join(root, 'scripts', 'claude-package', 'overlay-pins.json');
const GENERATED_DIRS = ['skills', 'agents'];

const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const sha256 = text => crypto.createHash('sha256').update(text).digest('hex');

function filesUnder(directory, prefix = '') {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true })
    .filter(entry => entry.name !== '.DS_Store')
    .flatMap(entry => {
      const relative = path.posix.join(prefix, entry.name);
      return entry.isDirectory() ? filesUnder(path.join(directory, entry.name), relative) : [relative];
    })
    .sort();
}

function stripAgentReadonly(content, filename) {
  const match = content.match(/^(---\n[\s\S]*?\n---\n)([\s\S]*)$/);
  assert.ok(match, `Expected frontmatter in ${filename}`);
  // `readonly` is a Cursor field; Claude Code ignores it. Read-only intent stays in disallowedTools.
  const frontmatter = match[1].split('\n').filter(line => !/^readonly:/.test(line)).join('\n');
  return frontmatter + match[2];
}

function rewriteSlashReferences(text) {
  return text.replace(/(^|[\s`(*"'])\/([a-z][a-z-]*)(?![\w-])/gm, (whole, lead, name) => {
    if (AGENT_ONLY_NAMES.includes(name)) return `${lead}@agent-opsphere:${name}`;
    const target = SLASH_TARGETS[name];
    return target ? `${lead}/opsphere:${target}` : whole;
  });
}

function applyReplacements(relative, text) {
  for (const { path: target, find, replace } of REPLACEMENTS) {
    if (target !== relative) continue;
    assert.ok(text.includes(find), `Claude package replacement no longer matches ${relative}: ${JSON.stringify(find.slice(0, 80))}`);
    text = text.split(find).join(replace);
  }
  return text;
}

/** Build the generated tree in memory: Map<relative path under opsphere-claude, content>. */
function buildPackage() {
  const out = new Map();
  const skillsRoot = path.join(root, 'skills');
  for (const skill of fs.readdirSync(skillsRoot, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name).sort()) {
    if (Object.hasOwn(SKILLS_EXCLUDED, skill)) continue;
    for (const relative of filesUnder(path.join(skillsRoot, skill))) {
      out.set(`skills/${skill}/${relative}`, read(`skills/${skill}/${relative}`));
    }
  }

  const commands = fs.readdirSync(path.join(root, 'commands')).filter(f => f.endsWith('.md')).map(f => f.replace(/\.md$/, '')).sort();
  for (const command of commands) {
    const converted = COMMANDS_AS_SKILLS.includes(command);
    const skipped = Object.hasOwn(COMMANDS_SKIPPED, command);
    assert.ok(converted !== skipped, `commands/${command}.md must be listed exactly once in COMMANDS_AS_SKILLS or COMMANDS_SKIPPED (scripts/claude-package/config.mjs)`);
    if (!converted) continue;
    const target = `skills/${command}/SKILL.md`;
    assert.ok(!out.has(target), `Command ${command} collides with an existing skill`);
    const content = read(`commands/${command}.md`);
    assert.match(content, new RegExp(`^---\\n(?:[\\s\\S]*?\\n)?name: ${command}\\n`), `commands/${command}.md frontmatter name must be ${command}`);
    out.set(target, content);
  }

  for (const agent of fs.readdirSync(path.join(root, 'agents')).filter(f => f.endsWith('.md')).sort()) {
    out.set(`agents/${agent}`, stripAgentReadonly(read(`agents/${agent}`), `agents/${agent}`));
  }

  for (const [relative, text] of out) {
    let next = applyReplacements(relative, text);
    if (!REWRITE_EXEMPT_PREFIXES.some(prefix => relative.startsWith(prefix))) next = rewriteSlashReferences(next);
    out.set(relative, next);
  }

  for (const [relative, { source }] of Object.entries(FULL_OVERLAYS)) {
    assert.ok(out.has(relative), `Overlay target ${relative} is not generated`);
    assert.ok(fs.existsSync(path.join(root, source)), `Overlay source ${source} is missing`);
    out.set(relative, fs.readFileSync(path.join(overlayDir, relative), 'utf8'));
  }

  for (const { path: target } of REPLACEMENTS) assert.ok(out.has(target), `Replacement target ${target} is not generated`);
  return out;
}

function currentPins() {
  return Object.fromEntries(Object.entries(FULL_OVERLAYS).map(([relative, { source }]) => [relative, { source, sha256: sha256(read(source)) }]));
}

function checkPins() {
  const pinned = JSON.parse(fs.readFileSync(pinsFile, 'utf8'));
  for (const [relative, pin] of Object.entries(currentPins())) {
    assert.ok(pinned[relative], `Missing overlay pin for ${relative}`);
    assert.equal(pinned[relative].source, pin.source, `Overlay pin source changed for ${relative}`);
    assert.equal(
      pinned[relative].sha256,
      pin.sha256,
      `${pin.source} changed since the Claude overlay scripts/claude-package/overlays/${relative} was reviewed. ` +
        'Port the change to the overlay, then run: node scripts/sync-claude-package.mjs --pin-overlays',
    );
  }
  assert.deepEqual(Object.keys(pinned).sort(), Object.keys(FULL_OVERLAYS).sort(), 'Stale entries in overlay-pins.json');
}

const args = new Set(process.argv.slice(2));
if (args.has('--pin-overlays')) {
  fs.writeFileSync(pinsFile, `${JSON.stringify(currentPins(), null, 2)}\n`);
  console.log('claude-package: overlay pins updated');
}

const generated = buildPackage();
if (args.has('--check')) {
  checkPins();
  const expected = [...generated.keys()].sort();
  const actual = GENERATED_DIRS.flatMap(dir => filesUnder(path.join(packageDir, dir), dir)).sort();
  assert.deepEqual(actual, expected, 'opsphere-claude/ generated file list differs — run npm run sync:claude-package');
  for (const relative of expected) {
    assert.equal(
      fs.readFileSync(path.join(packageDir, relative), 'utf8'),
      generated.get(relative),
      `opsphere-claude/${relative} differs — run npm run sync:claude-package`,
    );
  }
  console.log(`claude-package: in sync (${expected.length} generated files)`);
} else if (!args.has('--pin-overlays') || args.size > 1) {
  for (const dir of GENERATED_DIRS) fs.rmSync(path.join(packageDir, dir), { recursive: true, force: true });
  for (const [relative, content] of generated) {
    const destination = path.join(packageDir, relative);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, content);
  }
  console.log(`Generated opsphere-claude/{skills,agents} (${generated.size} files)`);
}

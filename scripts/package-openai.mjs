#!/usr/bin/env node
// Maintainer-only public OpenAI package. Desktop/other-client MCP files are inputs
// to their own distributions and must never be copied into this ZIP.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
if (args.length && (args.length !== 2 || args[0] !== '--output-dir')) {
  throw new Error('Usage: npm run package:openai -- [--output-dir DIRECTORY]');
}
const output = path.resolve(args[1] ?? path.join(root, 'dist/openai'));
const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'opsphere-openai-'));
const digest = data => createHash('sha256').update(data).digest('hex');
const readJson = name => JSON.parse(fs.readFileSync(path.join(root, name), 'utf8'));
const manifest = readJson('.codex-plugin/plugin.json');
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
try {
  // Explicit distribution roots. No root mcp.json, scripts, agents, hooks,
  // other-client descriptors, local review policy, or credentials.
  copy('skills', 'skills');
  copy('opsphere-codex/skills/get-started', 'skills/get-started');
  copy('assets/logo-icon.svg', 'assets/logo-icon.svg');
  copy('LICENSE', 'LICENSE');
  // Preserve the existing portal package identity when uploading a new version.
  manifest.name = 'app-6a5e3fdca2648191a9819e5e50a115ab';
  manifest.mcpServers = './.mcp.json';
  delete manifest.onboardingSkill;
  manifest.extensions = {
    'com.openai': {
      onboardingSkill: './skills/get-started/SKILL.md',
      review: {
        test_cases: {
          positive: readJson('chatgpt-app-submission.json').test_cases.map(t => ({
            description: t.description, prompt: t.user_prompt,
            tools_triggered: t.tools_triggered, expected_behavior: t.expected_output,
          })),
          negative: readJson('chatgpt-app-submission.json').negative_test_cases.map(t => ({
            description: t.description, prompt: t.user_prompt,
          })),
        },
      },
      publication: {
        release_notes: '1.0.26: Add connection-aware onboarding and same-conversation verification; package explicit OAuth metadata for OpenAI distribution.',
      },
    },
  };
  put('.codex-plugin/plugin.json', JSON.stringify(manifest, null, 2) + '\n');
  put('.mcp.json', JSON.stringify({
    mcpServers: {
      opsphere: {
        url: 'https://mcp-cursor.opsphere.io/mcp',
        extensions: {
          'com.openai': {
            auth: {
              type: 'oauth',
              authorizationUrl: 'https://mcp-cursor.opsphere.io/oauth/authorize',
              tokenUrl: 'https://mcp-cursor.opsphere.io/oauth/token',
              client: { mode: 'cimd' },
              resource: 'https://mcp-cursor.opsphere.io/mcp',
              baseScopes: ['mcp:tools'],
            },
          },
        },
      },
    },
  }, null, 2) + '\n');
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
  const stem = 'opsphere-openai-' + manifest.version;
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

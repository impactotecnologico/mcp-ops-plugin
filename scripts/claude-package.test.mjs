// Directory-readiness and host-hygiene invariants for the Claude plugin package (opsphere-claude/).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = path.join(root, 'opsphere-claude');

function filesUnder(directory, prefix = '') {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const relative = path.posix.join(prefix, entry.name);
    return entry.isDirectory() ? filesUnder(path.join(directory, entry.name), relative) : [relative];
  }).sort();
}

const files = filesUnder(pkg);
const IMAGE = /\.(png|jpe?g|gif|webp|svg)$/i;
const TEXT = /\.(md|json)$/i;

test('package stays within Anthropic directory file limits', () => {
  assert.ok(files.length < 512, `too many files: ${files.length}`);
  for (const file of files) {
    const base = path.posix.basename(file);
    assert.ok(!['.DS_Store', 'Thumbs.db', 'desktop.ini'].includes(base), `system file in package: ${file}`);
    assert.ok(IMAGE.test(file) || TEXT.test(file) || base === 'LICENSE', `unexpected file type in package: ${file}`);
    const size = fs.statSync(path.join(pkg, file)).size;
    if (IMAGE.test(file)) assert.ok(size < 5 * 1024 * 1024, `${file} is over 5 MiB`);
    else assert.ok(size < 256 * 1024, `${file} is over 256 KiB`);
  }
  for (const forbidden of ['bin', 'hooks', 'commands', '.lsp.json', 'CLAUDE.md']) {
    assert.equal(fs.existsSync(path.join(pkg, forbidden)), false, `${forbidden} must not ship in the Claude package`);
  }
});

test('manifest, README and license meet directory requirements', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(pkg, '.claude-plugin/plugin.json'), 'utf8'));
  assert.equal(manifest.name, 'opsphere');
  assert.match(manifest.name, /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/);
  assert.equal(manifest.license, 'MIT');
  assert.ok(fs.existsSync(path.join(pkg, 'LICENSE')));
  assert.equal(manifest.icon, './.claude-plugin/icon.png');
  const png = fs.readFileSync(path.join(pkg, '.claude-plugin/icon.png'));
  assert.equal(png.subarray(1, 4).toString('ascii'), 'PNG');
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  assert.equal(width, height, 'icon must be square');
  assert.ok(width >= 512 && width <= 2048, `icon must be 512–2048 px (got ${width})`);
  const readme = fs.readFileSync(path.join(pkg, 'README.md'), 'utf8').replace(/```[\s\S]*?```/g, '');
  assert.ok(readme.split(/\s+/).filter(Boolean).length >= 40, 'README needs at least 40 words outside code blocks');
  assert.match(readme, /mcp-cursor\.opsphere\.io/, 'README must disclose where data is sent');
  for (const image of readme.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) {
    assert.ok(!image[1].startsWith('..') && fs.existsSync(path.join(pkg, image[1])), `README image must live in the package: ${image[1]}`);
  }
});

test('MCP config carries no credentials and a fixed https endpoint', () => {
  const raw = fs.readFileSync(path.join(pkg, '.mcp.json'), 'utf8');
  assert.doesNotMatch(raw, /Bearer |client_secret|refresh_token|api[_-]?key|\$\{/i);
  const server = JSON.parse(raw).mcpServers.opsphere;
  assert.equal(server.type, 'http');
  assert.match(server.url, /^https:\/\//);
});

test('skills and agents contain Claude-only guidance', () => {
  const hostForbidden = /Cursor|Codex|CallMcpTool|Settings → Extensions|alwaysApply|\.mdc\b|codex mcp|claude mcp login opsphere\b|(^|[\s`(*"'])\/opsphere-[a-z]/m;
  for (const file of files.filter(f => f.endsWith('.md') && /^(skills|agents)\//.test(f))) {
    // The connect-another-client guide intentionally lists every other Opsphere client.
    if (file.startsWith('skills/connect-another-client/')) continue;
    const text = fs.readFileSync(path.join(pkg, file), 'utf8');
    assert.doesNotMatch(text, hostForbidden, `host-specific guidance in opsphere-claude/${file}`);
  }
  for (const file of files.filter(f => /^agents\/.+\.md$/.test(f))) {
    const frontmatter = fs.readFileSync(path.join(pkg, file), 'utf8').split('\n---\n')[0];
    assert.doesNotMatch(frontmatter, /^readonly:/m, `${file} keeps the Cursor-only readonly field`);
    assert.doesNotMatch(frontmatter, /^(hooks|mcpServers|permissionMode):/m, `${file} uses a field plugin agents ignore`);
  }
});

test('every skill folder matches its frontmatter name and has a description', () => {
  const skills = fs.readdirSync(path.join(pkg, 'skills'));
  assert.equal(skills.length, 22);
  for (const skill of skills) {
    const text = fs.readFileSync(path.join(pkg, 'skills', skill, 'SKILL.md'), 'utf8');
    const frontmatter = text.match(/^---\n([\s\S]*?)\n---\n/);
    assert.ok(frontmatter, `skills/${skill}/SKILL.md has no frontmatter`);
    assert.match(frontmatter[1], new RegExp(`^name: ${skill}$`, 'm'));
    assert.match(frontmatter[1], /^description: \S.+$/m);
  }
  assert.equal(fs.readdirSync(path.join(pkg, 'agents')).length, 6);
});

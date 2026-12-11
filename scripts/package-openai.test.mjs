import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('public ZIP is reproducible, complete, and isolated from desktop/client config', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'openai-package-test-'));
  const desktop = fs.readFileSync(path.join(root, '.codex.mcp.json'));
  try {
    const run = name => execFileSync(process.execPath, [
      path.join(root, 'scripts/package-openai.mjs'), '--output-dir', path.join(tmp, name),
    ], { encoding: 'utf8' }).trim();
    const first = run('a');
    const second = run('b');
    assert.deepEqual(fs.readFileSync(first), fs.readFileSync(second));
    const entries = JSON.parse(execFileSync('python3', ['-c', [
      'import zipfile,json,sys',
      'with zipfile.ZipFile(sys.argv[1]) as z:',
      ' print(json.dumps({n:z.read(n).decode() for n in z.namelist() if not n.endswith(".svg")}))',
    ].join('\n'), first], { encoding: 'utf8' }));
    for (const name of Object.keys(entries)) {
      assert.match(name, /^(\.codex-plugin\/plugin.json|\.mcp.json|LICENSE|skills\/)/);
      assert.doesNotMatch(name, /\.DS_Store|__MACOSX|\.app.json|AGENTS.md|hooks\/|scripts\//);
    }
    const manifest = JSON.parse(entries['.codex-plugin/plugin.json']);
    const source = JSON.parse(fs.readFileSync(path.join(root, '.codex-plugin/plugin.json')));
    assert.equal(manifest.version, source.version);
    assert.equal(manifest.name, 'app-6a5e3fdca2648191a9819e5e50a115ab');
    assert.equal(source.name, 'opsphere');
    assert.equal(manifest.mcpServers, './.mcp.json');
    assert.ok(entries[manifest.extensions['com.openai'].onboardingSkill.slice(2)]);
    const mcp = JSON.parse(entries['.mcp.json']);
    assert.deepEqual(Object.keys(mcp.mcpServers), ['opsphere']);
    const server = mcp.mcpServers.opsphere;
    assert.equal(server.url, 'https://mcp-cursor.opsphere.io/mcp');
    assert.equal(server.extensions, undefined); // Reuse the portal's existing OAuth connection.
    assert.equal(server.headers, undefined);
    assert.equal(server.http_headers, undefined);
    const cases = manifest.extensions['com.openai'].review.test_cases;
    assert.deepEqual(cases.positive.map(entry => entry.tools_triggered), [
      'ops_my_usage', 'ops_my_usage, ops_execution_budget', 'dns_lookup', 'http_check', 'cert_status',
    ]);
    assert.equal(cases.negative.length, 3);
    assert.ok(cases.negative.every(entry => entry.expected_behavior && entry.tools_triggered === ''));
    for (const field of [manifest.description, manifest.interface.longDescription, ...manifest.keywords]) {
      assert.doesNotMatch(field, /\b(chatgpt|codex|openai|claude|cursor)\b/i);
    }
    const inventory = JSON.parse(fs.readFileSync(first.replace('.zip', '.inventory.json')));
    assert.equal(inventory.files.length, Object.keys(entries).length + 1);
    assert.deepEqual(fs.readFileSync(path.join(root, '.codex.mcp.json')), desktop);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

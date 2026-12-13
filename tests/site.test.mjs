import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const npmCli = process.env.npm_execpath;

function runBuild(cwd = root) {
  assert.ok(npmCli, 'Run the tests through npm test');
  return spawnSync(process.execPath, [npmCli, 'run', 'build'], {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, NO_COLOR: '1' },
    timeout: 120_000,
  });
}

function output(result) {
  return `${result.stdout}\n${result.stderr}`;
}

function copySource() {
  const sandbox = mkdtempSync(path.join(tmpdir(), 'comunicados-test-'));
  cpSync(path.join(root, 'src'), path.join(sandbox, 'src'), { recursive: true });
  for (const file of ['astro.config.mjs', 'package.json', 'package-lock.json', 'tsconfig.json']) {
    cpSync(path.join(root, file), path.join(sandbox, file));
  }
  symlinkSync(path.join(root, 'node_modules'), path.join(sandbox, 'node_modules'), 'dir');
  return sandbox;
}

function replaceFrontmatter(sandbox, original, replacement) {
  const file = path.join(sandbox, 'src/content/comunicados/primer-comunicado.md');
  const source = readFileSync(file, 'utf8');
  assert.ok(source.includes(original), `Missing fixture text: ${original}`);
  writeFileSync(file, source.replace(original, replacement));
}

test('the public build renders all comunicados and their detail routes', () => {
  const result = runBuild();
  assert.equal(result.status, 0, output(result));

  const index = readFileSync(path.join(root, 'dist/index.html'), 'utf8');
  for (const title of ['Primer comunicado', 'Publicar desde Pages CMS', 'Probar los límites']) {
    assert.ok(index.includes(title), `Missing comunicado on index: ${title}`);
  }
  assert.ok(index.includes('/astro-pagescms-comunicados/comunicados/primer-comunicado/'));

  const detail = readFileSync(
    path.join(root, 'dist/comunicados/primer-comunicado/index.html'),
    'utf8',
  );
  assert.ok(detail.includes('Primer comunicado'));
  assert.ok(detail.includes('Este contenido se edita en Markdown'));
});

test('the build rejects a malformed comunicado date', (t) => {
  const sandbox = copySource();
  t.after(() => rmSync(sandbox, { recursive: true, force: true }));
  replaceFrontmatter(sandbox, 'fecha: 2025-01-15', 'fecha: no-es-una-fecha');

  const result = runBuild(sandbox);
  assert.notEqual(result.status, 0, 'A malformed date must fail the build');
  assert.match(output(result), /fecha/);
  assert.equal(existsSync(path.join(sandbox, 'dist/index.html')), false);
});

test('the build rejects an empty required comunicado title', (t) => {
  const sandbox = copySource();
  t.after(() => rmSync(sandbox, { recursive: true, force: true }));
  replaceFrontmatter(sandbox, 'titulo: "Primer comunicado"', 'titulo: ""');

  const result = runBuild(sandbox);
  assert.notEqual(result.status, 0, 'An empty title must fail the build');
  assert.match(output(result), /titulo/);
  assert.equal(existsSync(path.join(sandbox, 'dist/index.html')), false);
});

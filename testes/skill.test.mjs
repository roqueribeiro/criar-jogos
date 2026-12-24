import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { SKILL } from './apoio.mjs';

const texto = readFileSync(path.join(SKILL, 'SKILL.md'), 'utf8');
const cabeca = Object.fromEntries(texto.split('---\n')[1].trim().split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));

test('o cabeçalho segue as regras do claude.ai e do Claude Code', () => {
  assert.deepEqual(Object.keys(cabeca), ['name', 'description']);
  assert.equal(cabeca.name, path.basename(SKILL));
  assert.match(cabeca.name, /^[a-z0-9-]{1,64}$/);
  assert.ok(cabeca.description.length <= 1024, `descrição com ${cabeca.description.length} caracteres`);
  assert.ok(!/[<>]/.test(cabeca.description));
  assert.ok(texto.split('\n').length < 500);
});
test('todo arquivo citado existe e todo arquivo é citado', () => {
  const pastas = ['referencias', 'modelos', 'scripts'], existe = pastas.flatMap((p) => readdirSync(path.join(SKILL, p)).filter((f) => f !== '__pycache__').map((f) => `${p}/${f}`));
  const tudo = [texto, ...existe.filter((f) => f.endsWith('.md')).map((f) => readFileSync(path.join(SKILL, f), 'utf8'))].join('\n');
  for (const [, f] of tudo.matchAll(/`((?:referencias|modelos|scripts)\/[\w./-]+\.\w+)/g)) assert.ok(existsSync(path.join(SKILL, f)), `citado e não existe: ${f}`);
  for (const f of existe) assert.ok(tudo.includes(path.basename(f)), `ninguém cita ${f}`);
});

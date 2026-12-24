import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { inflateRawSync } from 'node:zlib';
import { RAIZ, SKILL, node, pasta, script } from './apoio.mjs';

const lista = (d, b = d) => readdirSync(d, { withFileTypes: true }).filter((e) => e.name !== '__pycache__').flatMap((e) => (e.isDirectory() ? lista(path.join(d, e.name), b) : [path.relative(b, path.join(d, e.name)).split(path.sep).join('/')])).sort();
const igual = (d) => { assert.deepEqual(lista(d), lista(SKILL)); for (const f of lista(SKILL)) assert.ok(readFileSync(path.join(d, f)).equals(readFileSync(path.join(SKILL, f))), f); };

test('instala na pasta do Claude, e atualizar guarda uma cópia do que mudou', (t) => {
  const casa = pasta(t), env = { CLAUDE_CONFIG_DIR: casa }, onde = path.join(casa, 'skills/criar-jogos'), roda = () => node(path.join(RAIZ, 'instalar.mjs'), ['--sem-conferir'], { env });
  assert.equal(roda().codigo, 0); igual(onde); assert.ok(!existsSync(path.join(casa, 'criar-jogos-copias')), 'primeira instalação não gera cópia');
  writeFileSync(path.join(onde, 'SKILL.md'), 'mexido'); assert.match(roda().saida, /Guardei os antigos/); igual(onde);
  const copia = path.join(casa, 'criar-jogos-copias', readdirSync(path.join(casa, 'criar-jogos-copias'))[0]); assert.equal(readFileSync(path.join(copia, 'SKILL.md'), 'utf8'), 'mexido');
});
test('--projeto instala só na pasta atual, e opção desconhecida não instala nada', (t) => {
  const d = pasta(t); assert.equal(node(path.join(RAIZ, 'instalar.mjs'), ['--projeto', '--sem-conferir'], { cwd: d }).codigo, 0); igual(path.join(d, '.claude/skills/criar-jogos'));
  const v = pasta(t); assert.equal(node(path.join(RAIZ, 'instalar.mjs'), ['--projetos'], { cwd: v }).codigo, 2); assert.deepEqual(readdirSync(v), []);
});
test('o ZIP do claude.ai tem a pasta no topo e os mesmos bytes', () => {
  assert.equal(node(path.join(RAIZ, 'ferramentas/fazer-zip.mjs'), []).codigo, 0);
  const z = readFileSync(path.join(RAIZ, 'dist/criar-jogos.zip')), nomes = []; let o = 0;
  while (z.readUInt32LE(o) === 0x04034b50) {
    const t = z.readUInt32LE(o + 18), n = z.readUInt16LE(o + 26), nome = z.subarray(o + 30, o + 30 + n).toString(), dados = inflateRawSync(z.subarray(o + 30 + n, o + 30 + n + t));
    assert.ok(nome.startsWith('criar-jogos/')); assert.ok(dados.equals(readFileSync(path.join(SKILL, nome.slice(12)))), nome); nomes.push(nome.slice(12)); o += 30 + n + t;
  }
  assert.deepEqual(nomes.sort(), lista(SKILL));
});
test('conferir.mjs roda até o fim e o código de saída combina com o que ele diz', () => {
  const r = node(script('conferir.mjs'), []); assert.match(r.saida, /Node\.js 22 ou mais novo: v/);
  assert.equal(r.codigo, /Base completa/.test(r.saida) ? 0 : 1, r.saida); assert.equal(/falta\s+\[base\]/.test(r.saida), r.codigo === 1);
});

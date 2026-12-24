import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { node, pasta, script } from './apoio.mjs';

function jogo(t) {
  const d = pasta(t); mkdirSync(path.join(d, 'public'));
  const a = (...args) => node(script('assets.mjs'), args, { cwd: d }), p = (...args) => node(script('pacote.mjs'), args, { cwd: d });
  const poe = (f, c = f) => { mkdirSync(path.dirname(path.join(d, f)), { recursive: true }); writeFileSync(path.join(d, f), c); };
  const registra = (f, licenca, origem = 'https://exemplo.com') => a('registrar', f, '--titulo=T', '--autor=Fulana', `--licenca=${licenca}`, `--origem=${origem}`);
  return { d, a, p, poe, registra };
}
test('arquivo público sem registro reprova; com registro CC BY passa e entra nos créditos', (t) => {
  const j = jogo(t); j.poe('public/barco.glb');
  assert.equal(j.a('verificar').codigo, 1);
  assert.equal(j.registra('public/barco.glb', 'CC-BY-4.0').codigo, 0);
  assert.equal(j.a('verificar').codigo, 0);
  assert.equal(j.a('escrever').codigo, 0);
  assert.equal(JSON.parse(readFileSync(path.join(j.d, 'public/creditos.json'), 'utf8'))[0].autor, 'Fulana');
  j.poe('public/barco.glb', 'outro'); assert.match(j.a('verificar').saida, /mudou depois do registro/);
});
test('licença não comercial nem é registrada, e licenciado solto na pasta pública reprova', (t) => {
  const j = jogo(t); j.poe('public/x.png'); assert.equal(j.registra('public/x.png', 'CC-BY-NC-4.0').codigo, 1);
  assert.equal(j.registra('public/x.png', 'Fab-Standard').codigo, 0); assert.match(j.a('verificar').saida, /não pode ir solto/);
});
test('o pacote fecha, confere e abre igual; o que está dentro também precisa de registro', (t) => {
  const j = jogo(t); j.poe('fontes/licenciados/gente/ana.glb', 'malha'); j.poe('fontes/licenciados/tiro.wav', 'som');
  assert.equal(j.p('chave', '.segredo/pacote.key').codigo, 0);
  assert.equal(j.p('fechar', 'fontes/licenciados', 'public/pacote/gente.pak', '.segredo/pacote.key').codigo, 0);
  assert.equal(j.registra('public/pacote/gente.pak', 'Pacote-Fechado', 'fontes/licenciados').codigo, 0);
  assert.match(j.a('verificar').saida, /sem registro: fontes\/licenciados\/gente\/ana\.glb/);
  j.registra('fontes/licenciados/gente/ana.glb', 'MetaHuman'); j.registra('fontes/licenciados/tiro.wav', 'Sonniss-GDC');
  assert.equal(j.a('verificar').codigo, 0);
  assert.equal(j.p('abrir', 'public/pacote/gente.pak', 'aberto', '.segredo/pacote.key').codigo, 0);
  assert.equal(readFileSync(path.join(j.d, 'aberto/gente/ana.glb'), 'utf8'), 'malha');
  renameSync(path.join(j.d, 'fontes'), path.join(j.d, 'guardado')); assert.match(j.a('verificar').saida, /2 de fontes\/licenciados não conferidos/);
});
test('chave errada ou pacote adulterado não abre', (t) => {
  const j = jogo(t); j.poe('f/a.txt'); j.p('chave', 'a.key'); j.p('chave', 'b.key'); j.p('fechar', 'f', 'x.pak', 'a.key');
  assert.equal(j.p('abrir', 'x.pak', 's', 'b.key').codigo, 1);
  const b = readFileSync(path.join(j.d, 'x.pak')); b[b.length - 1] ^= 1; writeFileSync(path.join(j.d, 'x.pak'), b);
  assert.equal(j.p('abrir', 'x.pak', 's', 'a.key').codigo, 1); assert.equal(j.p('chave', 'a.key').codigo, 1, 'não pode trocar chave que já existe');
});

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { PYTHON, RAIZ, SKILL, falta, pasta, roda } from './apoio.mjs';

test('a página embute a skill inteira, e o trecho que ela ensina a grava igual', { skip: falta(PYTHON, 'Python') }, (t) => {
  const d = pasta(t); assert.equal(roda(PYTHON, [path.join(RAIZ, 'pagina/montar.py')]).codigo, 0);
  const html = readFileSync(path.join(RAIZ, 'dist/pagina/index.html'), 'utf8'); assert.ok(!html.includes('@@'), 'sobrou marcador no modelo');
  const trecho = html.match(/<pre class="cmd" id="extrator">([\s\S]*?)<\/pre>/)[1].replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&#x27;', "'").replaceAll('&amp;', '&');
  const r = roda(PYTHON, ['-c', trecho, path.join(RAIZ, 'dist/pagina/index.html'), path.join(d, 'criar-jogos')]); assert.equal(r.codigo, 0, r.saida); assert.match(r.saida, /27 arquivos conferidos/);
  assert.ok(readFileSync(path.join(d, 'criar-jogos/SKILL.md')).equals(readFileSync(path.join(SKILL, 'SKILL.md'))));
});

import assert from 'node:assert/strict';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { PYTHON, falta, pasta, roda, script, temPy } from './apoio.mjs';

const semSom = falta(temPy('numpy') && roda('ffmpeg', ['-version']).codigo === 0, 'numpy e ffmpeg'), semLuz = falta(temPy('PIL') && temPy('numpy'), 'Pillow e numpy');

test('sons.py corta, emenda e nivela; trecho além do fim da gravação reprova', { skip: semSom }, (t) => {
  const d = pasta(t), gera = (f, filtro, s) => assert.equal(roda('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', `${filtro}:d=${s}`, '-ar', '48000', f], { cwd: d }).codigo, 0);
  gera('mar.wav', 'anoisesrc=c=pink:a=0.3:r=48000:seed=7', 14); gera('motor.wav', 'sine=f=87:r=48000', 8);
  const conf = (itens) => { writeFileSync(path.join(d, 'sons.json'), JSON.stringify({ saida: 'public/som', itens })); return roda(PYTHON, [script('sons.py'), 'sons.json'], { cwd: d }); };
  const r = conf([{ id: 'mar', de: 'mar.wav', inicio: 2, dura: 10, tipo: 'cama' }, { id: 'motor', de: 'motor.wav', inicio: 1, dura: 3.17, tipo: 'laco' }, { id: 'passo', de: 'mar.wav', inicio: 5, dura: 0.4, tipo: 'avulso' }]);
  assert.equal(r.codigo, 0, r.saida); for (const f of ['mar.m4a', 'motor.flac', 'passo.m4a']) assert.ok(existsSync(path.join(d, 'public/som', f)), f);
  const alvo = (nome) => Number(r.saida.split('\n').find((l) => l.startsWith(nome)).trim().split(/\s+/)[3]);
  assert.ok(Math.abs(alvo('mar') + 23) < 1.5, r.saida); assert.ok(Math.abs(alvo('motor') + 18) < 1.5, r.saida);
  assert.equal(conf([{ id: 'curto', de: 'motor.wav', inicio: 6, dura: 5, tipo: 'laco' }]).codigo, 1);
});
test('luz.py acusa imagem escura demais e grava a folha lado a lado', { skip: semLuz }, (t) => {
  const d = pasta(t); mkdirSync(path.join(d, 'f'));
  roda(PYTHON, ['-c', "import numpy as np;from PIL import Image\ng=np.tile(np.linspace(20,240,320).astype('uint8'),(180,1));Image.fromarray(np.dstack([g]*3)).save('ref.png');Image.fromarray(np.dstack([g//3]*3)).save('jogo.png')"], { cwd: d });
  const r = roda(PYTHON, [script('luz.py'), 'ref.png', 'jogo.png', '--folha=f/folha.jpg'], { cwd: d });
  assert.equal(r.codigo, 0, r.saida); assert.match(r.saida, /imagem escura demais/); assert.ok(existsSync(path.join(d, 'f/folha.jpg')));
  assert.doesNotMatch(roda(PYTHON, [script('luz.py'), 'ref.png', 'ref.png'], { cwd: d }).saida, /demais|falta contraste|apagados/);
});

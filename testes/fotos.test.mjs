import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';
import { test } from 'node:test';
import { RAIZ, falta, pasta, script } from './apoio.mjs';

let tem = false; try { tem = existsSync(createRequire(path.join(RAIZ, 'package.json'))('playwright').chromium.executablePath()); } catch { /* sem Playwright instalado */ }
const PAGINA = `<!DOCTYPE html><title>jogo</title><body style="margin:0"><canvas width="640" height="360"></canvas><script>
const c=document.querySelector('canvas').getContext('2d'),cor={praia:'#28a',mata:'#273'};
window.__jogo={pronto:true,cameras:['praia','mata'],camera(n){c.fillStyle=cor[n];c.fillRect(0,0,640,360)},conta(){return{desenhos:420,triangulos:9000}}}</script>`;

test('fotos.mjs fotografa cada câmera, mede e reprova quando passa do teto', { skip: falta(tem, 'Playwright com Chromium'), timeout: 120000 }, async (t) => {
  const d = pasta(t), s = createServer((q, r) => { r.writeHead(200, { 'content-type': 'text/html' }); r.end(PAGINA); }); await new Promise((ok) => s.listen(0, '127.0.0.1', ok)); t.after(() => s.close());
  const roda = (...extra) => new Promise((ok) => { const p = spawn(process.execPath, [script('fotos.mjs'), `http://127.0.0.1:${s.address().port}/`, path.join(d, 'qa'), '--segundos=1', '--tela=640x360', ...extra], { cwd: RAIZ }); let saida = ''; p.stdout.on('data', (x) => { saida += x; }); p.stderr.on('data', (x) => { saida += x; }); p.on('close', (codigo) => ok({ codigo, saida })); });
  const r = await roda(); assert.equal(r.codigo, 0, r.saida);
  const m = JSON.parse(readFileSync(path.join(d, 'qa/medidas.json'), 'utf8')); assert.deepEqual(Object.keys(m.cameras), ['praia', 'mata']); assert.equal(m.cameras.praia.desenhos, 420);
  assert.ok(!readFileSync(path.join(d, 'qa/praia.png')).equals(readFileSync(path.join(d, 'qa/mata.png'))));
  writeFileSync(path.join(d, 'tetos.json'), '{"desenhos": 300}'); const f = await roda(`--tetos=${path.join(d, 'tetos.json')}`, '--cameras=mata'); assert.equal(f.codigo, 1); assert.match(f.saida, /passou do teto 300/);
});

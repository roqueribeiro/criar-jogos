#!/usr/bin/env node
// Fotografa o jogo rodando, sempre das mesmas câmeras, e mede a fluidez. É a base de toda comparação antes e depois.
// Precisa do Playwright no projeto: yarn add -D playwright && yarn playwright install chromium
// Uso: node fotos.mjs http://localhost:5173 pasta-de-saida [--cameras=a,b] [--webgl] [--tela=1600x900] [--segundos=6] [--tetos=tetos.json]
//
// O jogo expõe um gancho só para teste:
//   window.__jogo = {
//     pronto: false,                      // vira true quando a cena está carregada, compilada e desenhada
//     cameras: ['chegada', 'praca'],      // uma por imagem de referência
//     camera(nome) {},                    // vai para o ponto e congela tempo, clima e sorteio
//     solta() {},                         // opcional: volta a andar, para medir fluidez com o jogo vivo
//     conta() { return { desenhos, triangulos, renderizador } },  // opcional: renderer.info
//   }
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2), opt = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => { const i = a.indexOf('='); return i < 0 ? [a.slice(2), true] : [a.slice(2, i), a.slice(i + 1)]; }));
const [url, saida] = args.filter((a) => !a.startsWith('--'));
if (!url || !saida) { console.error('Uso: node fotos.mjs <endereço> <pasta>'); process.exit(2); }
const { chromium } = createRequire(path.join(process.cwd(), 'package.json'))('playwright');
const [w, h] = (opt.tela ?? '1600x900').split('x').map(Number), segundos = Number(opt.segundos ?? 6);
mkdirSync(saida, { recursive: true });
const browser = await chromium.launch({ channel: 'chromium', headless: true, args: [...(opt.webgl ? [] : ['--enable-unsafe-webgpu']), '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
const r = { quando: new Date().toISOString(), url, tela: `${w}x${h}`, erros: [], cameras: {} };
try {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  if (opt.webgl) await page.addInitScript(() => Object.defineProperty(navigator, 'gpu', { value: undefined }));
  page.on('pageerror', (e) => r.erros.push(e.message)); page.on('console', (m) => { if (m.type() === 'error' && !/favicon/.test(m.location().url)) r.erros.push(m.text().slice(0, 300)); });
  const t0 = Date.now(); let bytes = 0; page.on('response', async (x) => { bytes += Number(x.headers()['content-length'] ?? 0); });
  await page.goto(url); await page.waitForFunction(() => window.__jogo?.pronto === true, undefined, { timeout: 180000 });
  r.segundosAtePronto = +((Date.now() - t0) / 1000).toFixed(1); r.megabytesAtePronto = +(bytes / 1e6).toFixed(1);
  r.placa = await page.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'), e = g?.getExtension('WEBGL_debug_renderer_info'); return e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : null; });
  const cameras = opt.cameras ? String(opt.cameras).split(',') : await page.evaluate(() => window.__jogo.cameras);
  for (const nome of cameras) {
    await page.evaluate((n) => window.__jogo.camera(n), nome); await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(saida, `${nome}.png`) });
    const q = await page.evaluate((ms) => new Promise((ok) => { window.__jogo.solta?.(); const t = []; let a = performance.now(); const fim = a + ms; const f = (n) => { t.push(n - a); a = n; n < fim ? requestAnimationFrame(f) : ok(t.slice(5)); }; requestAnimationFrame(f); }), segundos * 1000);
    q.sort((a, b) => a - b); const p = (k) => +(q[Math.min(q.length - 1, Math.floor(q.length * k))] ?? 0).toFixed(1);
    r.cameras[nome] = { p50: p(0.5), p95: p(0.95), pior: p(1), ...(await page.evaluate(() => window.__jogo.conta?.() ?? {})) };
  }
} finally { await browser.close(); }
writeFileSync(path.join(saida, 'medidas.json'), JSON.stringify(r, null, 2));
console.log(`pronto em ${r.segundosAtePronto}s, ${r.megabytesAtePronto} MB; placa: ${r.placa}`); console.table(r.cameras);
if (/swiftshader|llvmpipe|basic render/i.test(r.placa ?? '')) console.log('ATENÇÃO: desenhou sem placa de vídeo. As fotos valem, os tempos não.');
const falhas = r.erros.map((e) => `erro no jogo: ${e}`);
if (opt.tetos && existsSync(opt.tetos)) { const T = JSON.parse(readFileSync(opt.tetos, 'utf8')); for (const [n, c] of Object.entries(r.cameras)) for (const [k, teto] of Object.entries(T)) if (typeof c[k] === 'number' && c[k] > teto) falhas.push(`${n}: ${k} ${c[k]} passou do teto ${teto}`); if (r.megabytesAtePronto > (T.megabytesAtePronto ?? Infinity)) falhas.push(`peso até jogar: ${r.megabytesAtePronto} MB`); }
if (falhas.length) { console.error(falhas.join('\n')); process.exitCode = 1; }
console.log(`Fotos em ${saida}. Abra e olhe todas, ao lado das referências.`);

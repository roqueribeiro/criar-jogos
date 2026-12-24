#!/usr/bin/env node
// O livro-caixa dos assets: nada entra no jogo sem origem, licença e impressão digital (SHA-256).
//   node assets.mjs registrar public/barco.glb --titulo="Barco" --autor="Fulana" --licenca=CC-BY-4.0 --origem=https://... [--mudancas="..."] [--fonte=barco.zip]
//   node assets.mjs verificar      falha se houver arquivo sem registro, registro sem arquivo, arquivo trocado ou licença proibida
//   node assets.mjs escrever       gera ASSETS.md e public/creditos.json
// Pastas: --raiz=. --publico=public --fechados=fontes/licenciados (o que vai dentro do .pak; ali todo arquivo também precisa de registro)
// Grava só em assets/sources.json, ASSETS.md e public/creditos.json, dentro da raiz.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const [comando, ...resto] = process.argv.slice(2);
const opt = Object.fromEntries(resto.filter((a) => a.startsWith('--')).map((a) => { const i = a.indexOf('='); return i < 0 ? [a.slice(2), true] : [a.slice(2, i), a.slice(i + 1)]; }));
const raiz = path.resolve(opt.raiz ?? '.'), publico = path.join(raiz, opt.publico ?? 'public'), fechados = path.join(raiz, opt.fechados ?? 'fontes/licenciados'), livro = path.join(raiz, 'assets/sources.json');
const sha = (f) => createHash('sha256').update(readFileSync(f)).digest('hex');
const rel = (f) => path.relative(raiz, f).split(path.sep).join('/');
const le = () => (existsSync(livro) ? JSON.parse(readFileSync(livro, 'utf8')) : { itens: [] });
const MIDIA = /\.(glb|gltf|bin|fbx|obj|blend|usdz|png|jpe?g|webp|avif|ktx2|hdr|exr|mp3|m4a|ogg|opus|wav|flac|mp4|webm|woff2?|ttf|otf|pak)$/i;
// Livre para ir solto na pasta pública. O que não está aqui precisa ir dentro de um pacote fechado (.pak) ou não entra.
const SOLTO = new Set(['CC0-1.0', 'CC-BY-3.0', 'CC-BY-4.0', 'OFL-1.1', 'Apache-2.0', 'MIT', 'AUTORAL']);
const FECHADO = new Set(['Fab-Standard', 'MetaHuman', 'Sonniss-GDC', 'Mixamo', 'Mocap-Comercial', 'Royalty-Free-Comprado', 'Pacote-Fechado']);
const PROIBIDO = /(^|-)(NC|ND|SA)(-|$)|GPL|EDITORIAL|DESCONHECID/i;
function* arquivos(dir) { for (const e of existsSync(dir) ? readdirSync(dir, { withFileTypes: true }) : []) { const f = path.join(dir, e.name); if (e.isDirectory()) yield* arquivos(f); else if (MIDIA.test(e.name)) yield f; } }

function registrar() {
  const alvo = resto.find((a) => !a.startsWith('--'));
  if (!alvo || !existsSync(path.resolve(raiz, alvo))) throw new Error('arquivo não encontrado');
  for (const k of ['titulo', 'autor', 'licenca', 'origem']) if (typeof opt[k] !== 'string' || !opt[k]) throw new Error(`falta --${k}=`);
  if (PROIBIDO.test(opt.licenca) || !(SOLTO.has(opt.licenca) || FECHADO.has(opt.licenca))) throw new Error(`licença ${opt.licenca} não está entre as aceitas: ${[...SOLTO, ...FECHADO].join(', ')}`);
  const f = path.resolve(raiz, alvo), d = le(), arquivo = rel(f);
  const item = { arquivo, titulo: opt.titulo, autor: opt.autor, licenca: opt.licenca, origem: opt.origem, mudancas: opt.mudancas ?? '', sha256: sha(f), ...(opt.fonte ? { fonte: path.basename(opt.fonte), fonteSha256: sha(path.resolve(raiz, opt.fonte)) } : {}) };
  d.itens = [...d.itens.filter((x) => x.arquivo !== arquivo), item].sort((a, b) => a.arquivo.localeCompare(b.arquivo));
  mkdirSync(path.dirname(livro), { recursive: true }); writeFileSync(livro, `${JSON.stringify(d, null, 2)}\n`); console.log(`registrado: ${arquivo}`);
}
function verificar() {
  const d = le(), erros = [], por = new Map(d.itens.map((x) => [x.arquivo, x]));
  const naFechada = (a) => a.startsWith(`${rel(fechados)}/`), semPasta = !existsSync(fechados); let pulados = 0;
  for (const f of [...arquivos(publico), ...arquivos(fechados)]) {
    const x = por.get(rel(f));
    if (!x) erros.push(`sem registro: ${rel(f)}`);
    else if (x.sha256 !== sha(f)) erros.push(`mudou depois do registro: ${x.arquivo}`);
  }
  for (const x of d.itens) {
    if (semPasta && naFechada(x.arquivo)) pulados += 1;
    else if (!existsSync(path.join(raiz, x.arquivo))) erros.push(`registrado e sumiu: ${x.arquivo}`);
    if (PROIBIDO.test(x.licenca) || !(SOLTO.has(x.licenca) || FECHADO.has(x.licenca))) erros.push(`licença não aceita: ${x.arquivo} (${x.licenca})`);
    if (FECHADO.has(x.licenca) && !x.arquivo.endsWith('.pak') && !naFechada(x.arquivo)) erros.push(`${x.licenca} não pode ir solto, feche num .pak: ${x.arquivo}`);
    if (/^CC-BY/.test(x.licenca) && (!x.autor || !/^https?:/.test(x.origem))) erros.push(`CC BY sem autor ou link: ${x.arquivo}`);
  }
  if (erros.length) { console.error(erros.join('\n')); console.error(`\nREPROVADO: ${erros.length} problema(s)`); process.exit(1); }
  console.log(`APROVADO: ${d.itens.length - pulados} itens com origem, licença e SHA conferidos${pulados ? `; ${pulados} de ${rel(fechados)} não conferidos, a pasta não está nesta máquina` : ''}`);
}
function escrever() {
  const d = le(), c = (s) => String(s ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');
  writeFileSync(path.join(raiz, 'ASSETS.md'), `# Assets\n\nGerado por \`assets.mjs escrever\` a partir de \`assets/sources.json\`. Não edite à mão.\n\n| Arquivo | Título | Autor | Licença | Origem | Mudanças |\n| --- | --- | --- | --- | --- | --- |\n${d.itens.map((x) => `| \`${c(x.arquivo)}\` | ${c(x.titulo)} | ${c(x.autor)} | ${c(x.licenca)} | ${c(x.origem)} | ${c(x.mudancas)} |`).join('\n')}\n`);
  const cred = d.itens.filter((x) => /^CC-BY/.test(x.licenca)).map(({ titulo, autor, licenca, origem, mudancas }) => ({ titulo, autor, licenca, origem, mudancas }));
  mkdirSync(publico, { recursive: true }); writeFileSync(path.join(publico, 'creditos.json'), `${JSON.stringify(cred, null, 2)}\n`);
  console.log(`ASSETS.md com ${d.itens.length} itens; creditos.json com ${cred.length} autores que exigem crédito`);
}
const f = { registrar, verificar, escrever }[comando];
if (!f) { console.error('Use: registrar, verificar ou escrever (veja o topo do arquivo)'); process.exit(2); }
try { f(); } catch (e) { console.error(`erro: ${e.message}`); process.exit(1); }

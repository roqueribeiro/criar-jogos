#!/usr/bin/env node
// Reprova documentação que contradiz o disco: link quebrado, par em português faltando, opção de script fora da
// referência, versão diferente entre arquivos e qualquer coisa com cara de dado pessoal ou segredo.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), le = (f) => readFileSync(path.join(RAIZ, f), 'utf8'), erros = [];
const arquivos = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: RAIZ, encoding: 'utf8' }).trim().split('\n').filter((f) => existsSync(path.join(RAIZ, f)));
const docs = arquivos.filter((f) => f.endsWith('.md') && !f.startsWith('skills/'));
const semCodigo = (t) => t.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
const ancora = (h) => h.replace(/[`*]/g, '').trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
const titulos = (t) => [...t.replace(/```[\s\S]*?```/g, '').matchAll(/^(#+) (.+)$/gm)];

for (const f of docs) for (const [, alvo] of semCodigo(le(f)).matchAll(/(?:\]\(|(?:src|srcset|href)=")([^)"\s]+)/g)) {
  if (/^(https?:|mailto:)/.test(alvo)) continue;
  const [arq, anc] = alvo.split('#'), real = arq ? path.posix.join(path.posix.dirname(f), arq) : f;
  if (!existsSync(path.join(RAIZ, real))) erros.push(`${f}: link quebrado ${alvo}`);
  else if (anc && !titulos(le(real)).some(([, , h]) => ancora(h) === anc)) erros.push(`${f}: âncora não existe ${alvo}`);
}
const pares = [['README.md', 'README.pt-BR.md'], ...docs.filter((f) => /^docs\/[^/]+\.md$/.test(f)).map((f) => [f, f.replace('docs/', 'docs/pt-BR/')])];
for (const [en, pt] of pares) {
  if (!docs.includes(pt)) { erros.push(`falta o par em português: ${pt}`); continue; }
  const forma = (f) => titulos(le(f)).map(([, n]) => n.length).join(''), linhas = (f) => (le(f).match(/^\|/gm) ?? []).length;
  if (forma(en) !== forma(pt)) erros.push(`${pt}: títulos não acompanham ${en}`);
  if (linhas(en) !== linhas(pt)) erros.push(`${pt}: tabelas com ${linhas(pt)} linhas, ${en} tem ${linhas(en)}`);
}
for (const f of readdirSync(path.join(RAIZ, 'docs/pt-BR'))) if (!existsSync(path.join(RAIZ, 'docs', f))) erros.push(`docs/pt-BR/${f}: sem par em inglês`);

const pastaScripts = 'skills/criar-jogos/scripts', scripts = arquivos.filter((f) => f.startsWith(`${pastaScripts}/`)), codigo = [...scripts, 'instalar.mjs'];
const DE_OUTRO_PROGRAMA = new Set(['--factory-startup', '--python-exit-code', '--cask', '--get']), DE_FORA = /^--(version|enable-|ignore-|mute-|autoplay-|query-|format)/;
for (const ref of ['docs/REFERENCE.md', 'docs/pt-BR/REFERENCE.md']) {
  const t = le(ref);
  for (const f of codigo) {
    const nome = path.posix.basename(f), c = le(f); if (!t.includes(nome)) erros.push(`${ref}: não fala de ${nome}`);
    const opcoes = new Set([...c.matchAll(/(?<![\w-])--[a-z][a-z-]+/g)].map(([o]) => o).concat([...c.matchAll(/\bopt(?:\.|\["|\.get\(")([a-z]+)/g)].map(([, o]) => `--${o}`)));
    for (const o of opcoes) if (!DE_OUTRO_PROGRAMA.has(o) && !DE_FORA.test(o) && !t.includes(o)) erros.push(`${ref}: falta a opção ${o} de ${nome}`);
    for (const [, v] of c.matchAll(/(?:environ\["|process\.env\.)([A-Z_]+)/g)) if (!t.includes(v)) erros.push(`${ref}: falta a variável ${v} de ${nome}`);
  }
  for (const [, l] of le(`${pastaScripts}/assets.mjs`).split('const PROIBIDO')[0].split('const SOLTO')[1].matchAll(/'([\w.-]+)'/g)) if (!t.includes(l)) erros.push(`${ref}: falta a licença ${l}`);
}
const versao = JSON.parse(le('package.json')).version;
if (JSON.parse(le('.claude-plugin/plugin.json')).version !== versao) erros.push('plugin.json com versão diferente do package.json');
if (le('CHANGELOG.md').match(/^## (\d+\.\d+\.\d+)/m)?.[1] !== versao) erros.push(`CHANGELOG.md não começa pela versão ${versao}`);
const total = String(arquivos.filter((f) => f.startsWith('skills/criar-jogos/')).length);
for (const f of docs) for (const [, n] of le(f).matchAll(/(\d+) (?:text files|arquivos de texto)/g)) if (n !== total) erros.push(`${f}: diz ${n} arquivos, a skill tem ${total}`);

const SUSPEITO = [
  [/[\w.+-]+@(?!users\.noreply\.github\.com|anthropic\.com|exemplo\.com|example\.com)[\w-]+(?:\.[\w-]+)*\.(?:com|net|org|io|dev|br|casa|local)\b/i, 'e-mail'],
  [/\b(?:10\.\d+|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d+\.\d+\b/, 'endereço de rede interna'], [/(?:\/Users\/(?!Shared\b)|\/home\/(?!user\b)|C:\\Users\\)\w+/, 'pasta pessoal'],
  [/\b(?:gh[pousr]_|github_pat_|sk-|AKIA|xox[bp]-)[\w-]{12,}/, 'chave de acesso'], [/-----BEGIN [A-Z ]*PRIVATE KEY/, 'chave privada'], [/claude\.ai\/code\/session_/, 'sessão privada'],
];
for (const f of arquivos.filter((x) => !/\.(jpg|png|zip|lock)$/.test(x) && x !== 'ferramentas/conferir-repo.mjs')) for (const [re, nome] of SUSPEITO) { const m = le(f).match(re); if (m) erros.push(`${f}: parece ${nome}: ${m[0].slice(0, 24)}`); }

if (erros.length) { console.error(`${erros.join('\n')}\n\nREPROVADO: ${erros.length} problema(s)`); process.exit(1); }
console.log(`APROVADO: ${docs.length} documentos, ${pares.length} pares, ${codigo.length} programas na referência, versão ${versao}, nada pessoal em ${arquivos.length} arquivos`);

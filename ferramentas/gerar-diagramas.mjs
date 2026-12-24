#!/usr/bin/env node
// Desenha os diagramas da documentação (SVG, claro e escuro, inglês e português) com nomes e números lidos do disco.
//   node ferramentas/gerar-diagramas.mjs          escreve docs/assets/diagramas/*.svg
//   node ferramentas/gerar-diagramas.mjs --check  reprova se algum SVG está velho ou sobrando
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), SKILL = path.join(RAIZ, 'skills/criar-jogos'), SAIDA = path.join(RAIZ, 'docs/assets/diagramas');
const TEMAS = {
  claro: { fundo: '#ffffff', tinta: '#161a1a', fraca: '#4a5453', caixa: '#f2f6f5', borda: '#b9c8c5', sol: '#f6dfa6', solBorda: '#b07d0c', farol: '#fbdcd5', farolBorda: '#c42f18' },
  escuro: { fundo: '#0f1d1c', tinta: '#eef2ef', fraca: '#a9b8b5', caixa: '#1a302e', borda: '#4a6b66', sol: '#4d3b0c', solBorda: '#e9ae28', farol: '#4d1c12', farolBorda: '#ff8a73' },
};
const conta = (p, ext) => readdirSync(path.join(SKILL, p)).filter((f) => ext.test(f)).length;
const etapas = readFileSync(path.join(SKILL, 'SKILL.md'), 'utf8').split('## O caminho')[1].split('\n## ')[0].split('\n').filter((l) => /^\| \d/.test(l)).map((l) => l.split('|')[1].trim().replace(/^\d+\. /, ''));
const regras = readFileSync(path.join(SKILL, 'SKILL.md'), 'utf8').split('## Regras')[1].split('\n## ')[0].match(/^\d+\. /gm).length;
const NUM = { referencias: conta('referencias', /\.md$/), modelos: conta('modelos', /./), scripts: conta('scripts', /\.(mjs|py)$/) };
// Os nomes das etapas vêm do SKILL.md em português; etapa nova sem tradução derruba o gerador.
const ETAPA_EN = { Máquina: 'Machine', Conceito: 'Concept', Pacote: 'Package', Assets: 'Assets', 'Marco A': 'Milestone A', 'Marco B': 'Milestone B', 'Marco C': 'Milestone C', 'No ar': 'Live' };
const ETAPA_DIZ = {
  Máquina: [['what is missing,', 'nothing installed', 'without asking'], ['o que falta,', 'sem instalar nada', 'sem perguntar']], Conceito: [['eight images', 'a person', 'approves'], ['oito imagens que', 'uma pessoa', 'aprova']],
  Pacote: [['specification,', 'numbers and', 'acceptance tests'], ['especificação,', 'números e testes', 'de aceite']], Assets: [['three candidates', 'per item, licence', 'checked'], ['três candidatos', 'por item, licença', 'conferida']],
  'Marco A': [['a short stretch,', 'playable, at', 'final quality'], ['um trecho curto,', 'jogável, na', 'qualidade final']], 'Marco B': [['the whole match,', 'from menu', 'to result'], ['a partida inteira,', 'do menu', 'ao resultado']],
  'Marco C': [['finish, phone,', 'fast loading'], ['acabamento,', 'celular, carga', 'rápida']], 'No ar': [['public address,', 'credits,', 'licences'], ['endereço público,', 'créditos,', 'licenças']],
};
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function tela(w, h, c, titulo, sub) {
  const p = [`<rect width="${w}" height="${h}" fill="${c.fundo}"/>`];
  const texto = (x, y, s, { t = 14, cor = c.tinta, peso = 400, meio = false } = {}) => p.push(`<text x="${x}" y="${y}" font-size="${t}" font-weight="${peso}" fill="${cor}"${meio ? ' text-anchor="middle"' : ''}>${esc(s)}</text>`);
  texto(32, 42, titulo, { t: 23, peso: 700 }); texto(32, 68, sub, { t: 15, cor: c.fraca });
  const caixa = (x, y, l, a, nome, linhas = [], tom = '') => { p.push(`<rect x="${x}" y="${y}" width="${l}" height="${a}" rx="6" fill="${tom ? c[tom] : c.caixa}" stroke="${tom ? c[`${tom}Borda`] : c.borda}" stroke-width="1.5"/>`); texto(x + 14, y + 28, nome, { t: 17, peso: 700 }); linhas.forEach((s, i) => texto(x + 14, y + 52 + i * 19, s, { cor: c.fraca })); };
  const seta = (pts, rotulo, rx, ry) => { p.push(`<polyline points="${pts.map((q) => q.join(',')).join(' ')}" fill="none" stroke="${c.tinta}" stroke-width="2" marker-end="url(#s)"/>`); if (rotulo) texto(rx, ry, rotulo, { cor: c.fraca, meio: true }); };
  const fim = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="'Libre Franklin','Segoe UI',system-ui,-apple-system,Roboto,Arial,sans-serif" role="img" aria-label="${esc(titulo)}"><defs><marker id="s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c.tinta}"/></marker></defs>\n${p.join('\n')}\n</svg>\n`;
  return { caixa, seta, texto, fim };
}
const DIAGRAMAS = {
  caminho(c, en) {
    const d = tela(1120, 400, c, en ? `From an idea to a published game, in ${etapas.length} stages` : `Da ideia ao jogo no ar, em ${etapas.length} etapas`, en ? 'Yellow: a person decides. Red: do not move on until this stretch impresses.' : 'Amarelo: uma pessoa decide. Vermelho: não siga enquanto este trecho não impressionar.');
    const porLinha = Math.ceil(etapas.length / 2), l = 230, v = 45;
    etapas.forEach((n, i) => {
      if (!ETAPA_DIZ[n] || !ETAPA_EN[n]) throw new Error(`etapa sem texto no diagrama: ${n}`);
      const y = i < porLinha ? 96 : 256, x = 32 + (i % porLinha) * (l + v);
      d.caixa(x, y, l, 118, en ? ETAPA_EN[n] : n, ETAPA_DIZ[n][en ? 0 : 1], ['Conceito', 'Assets', 'No ar'].includes(n) ? 'sol' : n === 'Marco A' ? 'farol' : '');
      if (i % porLinha) d.seta([[x - v + 4, y + 59], [x - 4, y + 59]]);
      else if (i) d.seta([[32 + (porLinha - 1) * (l + v) + l / 2, 214], [32 + (porLinha - 1) * (l + v) + l / 2, 235], [x + l / 2, 235], [x + l / 2, 252]]);
    });
    return d.fim();
  },
  rodada(c, en) {
    const d = tela(1120, 330, c, en ? 'The round: how the game gets close to the image' : 'A rodada: como o jogo chega perto da imagem', en ? 'Same cameras every time, so before and after can be compared.' : 'Sempre as mesmas câmeras, para o antes e o depois serem comparáveis.');
    const cx = [[en ? 'Photograph' : 'Fotografar', en ? ['one shot per camera,', 'plus frame times', 'fotos.mjs'] : ['uma foto por câmera', 'e tempo de quadro', 'fotos.mjs']], [en ? 'Compare' : 'Comparar', en ? ['next to the image:', 'light and colour', 'luz.py'] : ['ao lado da imagem:', 'luz e cor', 'luz.py']], [en ? 'Pick three' : 'Escolher três', en ? ['the three biggest', 'differences,', 'no more'] : ['as três maiores', 'diferenças,', 'não mais']], [en ? 'Fix and note' : 'Corrigir e anotar', en ? ['what changed, the', 'proof, what is', 'still unverified'] : ['o que mudou, a', 'prova, o que falta', 'verificar']]];
    cx.forEach(([n, t], i) => { const x = 32 + i * 275; d.caixa(x, 100, 230, 118, n, t, i === 2 ? 'sol' : ''); if (i) d.seta([[x - 41, 159], [x - 4, 159]]); });
    d.seta([[32 + 3 * 275 + 115, 218], [32 + 3 * 275 + 115, 268], [147, 268], [147, 222]], en ? 'until the difference is small, or the person says stop' : 'até a diferença ser pequena, ou a pessoa mandar parar', 560, 294);
    return d.fim();
  },
  assets(c, en) {
    const d = tela(1120, 400, c, en ? 'Two doors for every file' : 'Duas portas para cada arquivo', en ? 'The licence decides the door. A file with no record does not go in.' : 'A licença decide a porta. Arquivo sem registro não entra.');
    d.caixa(32, 170, 215, 118, en ? 'Record' : 'Registro', en ? ['author, licence,', 'link and SHA-256', 'assets.mjs'] : ['autor, licença,', 'link e SHA-256', 'assets.mjs'], 'sol');
    d.caixa(345, 96, 330, 100, en ? 'Free to serve loose' : 'Pode ir solto', en ? ['CC0, CC BY, OFL, MIT, your own work', 'CC BY also goes to the credits screen'] : ['CC0, CC BY, OFL, MIT, obra sua', 'CC BY vai também para os créditos']);
    d.caixa(345, 262, 330, 100, en ? 'Licensed, never loose' : 'Licenciado, nunca solto', en ? ['Fab, MetaHuman, Sonniss, Mixamo, mocap', 'private repository only'] : ['Fab, MetaHuman, Sonniss, Mixamo, mocap', 'só em repositório privado'], 'farol');
    d.caixa(770, 262, 318, 100, en ? 'Encrypted package' : 'Pacote cifrado', en ? ['.pak, checked file by file', 'stops casual copying, not a vault'] : ['.pak, conferido arquivo por arquivo', 'evita a cópia casual, não é cofre'], 'farol');
    d.caixa(770, 96, 318, 100, en ? 'The game' : 'O jogo', en ? ['the check fails on any file', 'without origin or changed later'] : ['a verificação reprova arquivo', 'sem origem ou trocado depois']);
    d.seta([[247, 210], [296, 210], [296, 146], [341, 146]]); d.seta([[247, 248], [296, 248], [296, 312], [341, 312]]); d.seta([[675, 146], [766, 146]]); d.seta([[675, 312], [766, 312]]); d.seta([[929, 262], [929, 200]]);
    return d.fim();
  },
  conteudo(c, en) {
    const d = tela(1120, 380, c, en ? 'What Claude reads, and when' : 'O que o Claude lê, e quando', en ? 'Only SKILL.md is always read. The rest is opened when its stage arrives.' : 'Só o SKILL.md é lido sempre. O resto é aberto quando a etapa chega.');
    d.caixa(32, 160, 250, 118, 'SKILL.md', en ? [`${regras} rules, the path`, 'and the work rhythm'] : [`${regras} regras, o caminho`, 'e o ritmo de trabalho'], 'sol');
    const g = [[96, 'referencias/', NUM.referencias, en ? 'chapters: concept, assets, Blender, people, motion, sound, graphics, law...' : 'capítulos: conceito, assets, Blender, pessoas, movimento, som, gráficos, direitos...'], [186, 'modelos/', NUM.modelos, en ? 'templates: prompts, specification, acceptance tests, progress' : 'modelos: prompts, especificação, testes de aceite, progresso'], [276, 'scripts/', NUM.scripts, en ? 'scripts: they measure, convert, record and refuse' : 'scripts: medem, convertem, registram e reprovam']];
    for (const [y, n, q, t] of g) { d.caixa(400, y, 688, 74, `${n}  ${q}`, [t]); d.seta([[282, 219], [340, 219], [340, y + 37], [396, y + 37]]); }
    return d.fim();
  },
};
const feitos = Object.fromEntries(Object.entries(DIAGRAMAS).flatMap(([n, f]) => Object.entries(TEMAS).flatMap(([t, c]) => [['en', true], ['pt', false]].map(([i, en]) => [`${n}.${i}.${t}.svg`, f(c, en)]))));
if (process.argv.includes('--check')) {
  const ruins = [...Object.entries(feitos).filter(([n, s]) => !existsSync(path.join(SAIDA, n)) || readFileSync(path.join(SAIDA, n), 'utf8') !== s).map(([n]) => `${n}: velho ou faltando`), ...readdirSync(SAIDA).filter((n) => !feitos[n]).map((n) => `${n}: sobrando`)];
  if (ruins.length) { console.error(`${ruins.join('\n')}\nRode: yarn diagramas`); process.exit(1); }
  console.log(`${Object.keys(feitos).length} diagramas em dia`);
} else { for (const [n, s] of Object.entries(feitos)) writeFileSync(path.join(SAIDA, n), s); console.log(`${Object.keys(feitos).length} diagramas escritos`); }

#!/usr/bin/env node
// Procura assets livres para uso comercial em três acervos e devolve candidatos com licença, peso e link.
// Uso: node buscar.mjs "fishing boat" [--tipo=modelo|textura|hdri] [--n=5]      (termos em inglês acham muito mais)
const args = process.argv.slice(2);
const opt = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')));
const termo = args.filter((a) => !a.startsWith('--')).join(' ').trim();
const tipo = opt.tipo ?? 'modelo', n = Number(opt.n ?? 5);
if (!termo) { console.error('Diga o que procurar: node buscar.mjs "old wooden boat" --tipo=modelo'); process.exit(2); }
const pega = async (url) => {
  const r = await fetch(url, { headers: { 'User-Agent': 'busca-de-assets/1.0' }, signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
};
const mb = (b) => (b ? `${(b / 1e6).toFixed(1)} MB` : 'tamanho não informado');
const mostra = (titulo, linhas) => { console.log(`\n## ${titulo}`); console.log(linhas.length ? linhas.join('\n') : 'nada encontrado'); };

async function sketchfab() {
  for (const [slug, nome] of [['cc0', 'CC0'], ['by', 'CC BY: exige crédito ao autor']]) {
    const d = await pega(`https://api.sketchfab.com/v3/search?type=models&downloadable=true&license=${slug}&sort_by=-likeCount&count=${n}&q=${encodeURIComponent(termo)}`);
    mostra(`Sketchfab, ${nome}`, d.results.map((m) => `- ${m.name} | ${m.user.displayName ?? m.user.username} | ${m.faceCount.toLocaleString('pt-BR')} triângulos | textura até ${m.archives?.gltf?.textureMaxResolution ?? '?'} | ${mb(m.archives?.gltf?.size)} | ${m.license.label} | ${m.viewerUrl}`));
  }
  console.log('Baixar do Sketchfab pede a conta da pessoa: mande os links e deixe o clique com ela.');
}
async function polyhaven() {
  const d = await pega(`https://api.polyhaven.com/assets?type=${{ modelo: 'models', textura: 'textures', hdri: 'hdris' }[tipo]}`);
  const palavras = termo.toLowerCase().split(/\s+/);
  const nota = ([id, a]) => { const alvo = ` ${id.replaceAll('_', ' ')} ${a.name} ${(a.tags ?? []).join(' ')} ${(a.categories ?? []).join(' ')} `.toLowerCase(); return palavras.filter((p) => alvo.includes(` ${p}`)).length; };
  const r = Object.entries(d).map((x) => [nota(x), x]).filter(([k]) => k > 0).sort((a, b) => b[0] - a[0] || (b[1][1].download_count ?? 0) - (a[1][1].download_count ?? 0)).slice(0, n);
  mostra('Poly Haven, CC0', r.map(([, [id, a]]) => `- ${a.name} | ${Object.keys(a.authors ?? {}).join(', ')} | ${a.polycount ? `${a.polycount.toLocaleString('pt-BR')} polígonos | ` : ''}CC0 | https://polyhaven.com/a/${id} | arquivos: https://api.polyhaven.com/files/${id}`));
}
async function ambientcg() {
  const d = await pega(`https://ambientcg.com/api/v3/assets?type=${{ modelo: '3d-model', textura: 'material', hdri: 'hdri' }[tipo]}&limit=${n}&include=downloads,title,url&q=${encodeURIComponent(termo)}`);
  mostra('ambientCG, CC0', d.assets.map((a) => { const x = a.downloads?.find((z) => /^2K-JPG/.test(z.attributes)) ?? a.downloads?.[0]; return `- ${a.title ?? a.id} | CC0 | https://ambientcg.com/a/${a.id}${x ? ` | ${x.attributes}, ${mb(x.size)}: ${x.url}` : ''}`; }));
}
for (const [nome, f] of [['Sketchfab', tipo === 'modelo' && sketchfab], ['Poly Haven', polyhaven], ['ambientCG', ambientcg]]) {
  if (f) await f().catch((e) => console.log(`\n## ${nome}\nfora do ar ou mudou a API: ${e.message}`));
}
console.log(`\nFab (loja da Epic, filtre por Free): https://www.fab.com/search?q=${encodeURIComponent(termo)}&is_free=1`);

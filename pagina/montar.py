"""Monta a versão da skill em página web, em dist/pagina, com todos os arquivos embutidos.

Uso: python pagina/montar.py
"""
import hashlib,html,re
from pathlib import Path
B=Path(__file__).parent; K=B.parent/'skills/criar-jogos'
DESC={'SKILL.md':'o método e o caminho',
'referencias/instalacao.md':'programas, contas, modelo e esforço','referencias/conceito.md':'imagens, pacote e crítica','referencias/juiz.md':'quem constrói, quem julga e os critérios','referencias/menus.md':'menus, opções e níveis gráficos','referencias/diversao.md':'objetivo, progressão e ritmo','referencias/assets.md':'fontes, download, importação','referencias/blender.md':'conversão, malha, luz assada','referencias/personagens.md':'Unreal, MetaHuman, Mixamo, estilizado','referencias/movimento.md':'captura, passo, câmera','referencias/som.md':'Sonniss, corte, mistura','referencias/graficos.md':'luz, água, grama, desempenho, celular','referencias/qualidade.md':'fotos, testes, aceite','referencias/erros.md':'o que já deu errado','referencias/legal.md':'licenças, IA, lei brasileira, lojas','referencias/publicar.md':'hospedagem e multiplayer',
'modelos/prompts.md':'prompts do ChatGPT e do Claude','modelos/CLAUDE.md':'instruções do pacote','modelos/ESPECIFICACAO.md':'roteiro do jogo','modelos/PROGRESSO.md':'diário das rodadas','modelos/aceite.csv':'lista de testes',
'scripts/conferir.mjs':'o que falta instalar','scripts/buscar.mjs':'busca de assets com licença','scripts/assets.mjs':'registro de origem e licença','scripts/pacote.mjs':'pacote cifrado','scripts/blender_glb.py':'modelo pronto para o jogo','scripts/unreal_exporta.py':'exporta da Unreal','scripts/sons.py':'corta e nivela som','scripts/fotos.mjs':'fotos e fluidez','scripts/luz.py':'compara com a referência'}
real={p.relative_to(K).as_posix() for p in K.rglob('*') if p.is_file() and '__pycache__' not in p.parts}; assert real==set(DESC),real^set(DESC)
e=lambda s:html.escape(s,quote=True); N=str(len(DESC))
arq=''
for n,d in DESC.items():
    t=(K/n).read_text(encoding='utf-8'); assert '\r' not in t
    arq+=f'<details><summary>{n} <small>{d}</small></summary><div class="dentro"><p><button data-arq="{n}">Copiar este arquivo</button></p><pre data-arquivo="{n}" data-sha="{hashlib.sha256(t.encode()).hexdigest()[:16]}">{e(t)}</pre></div></details>\n'
inline=lambda s:re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',re.sub(r'\*"(.+?)"\*',r'“\1”',re.sub(r'`(.+?)`',r'<code>\1</code>',e(s).replace('&quot;','"'))))
def bloco(ls):
    out='';ul=False
    for l in ls:
        if l.startswith('- '):
            out+=('' if ul else '<ul>')+f'<li>{inline(l[2:])}</li>'; ul=True; continue
        if ul: out+='</ul>'; ul=False
        if l.strip(): out+=f'<p>{inline(l)}</p>'
    return out+('</ul>' if ul else '')
P='';sec=re.split(r'^## \d+\. ',(K/'modelos/prompts.md').read_text(encoding='utf-8'),flags=re.M)[1:]; k=0
for i,s in enumerate(sec):
    tit,corpo=s.split('\n',1); P+=f'<details{" open" if i==1 else ""}><summary>{e(tit)} <small>{"no ChatGPT" if i<4 else "no Claude" if "Claude" not in tit else ""}</small></summary><div class="dentro">'
    for g in re.split(r'\n\n(?=[^>\n])|(?<=[^\n])\n\n(?=>)',corpo.strip()):
        ls=g.strip().split('\n')
        if ls[0].startswith('>'): k+=1; P+=f'<blockquote id="p{k}">{bloco([l[1:].strip() if l.startswith(">") else l for l in ls])}</blockquote><p><button data-copia="p{k}">Copiar o prompt</button></p>'
        else: P+=bloco(ls)
    P+='</div></details>'
c=(B/'claude.html').read_text(encoding='utf-8').replace('@@EXTRATOR@@',e((B/'extrator.py').read_text(encoding='utf-8').strip()))
h=(B/'modelo.html').read_text(encoding='utf-8')
for a,b in (('@@CLAUDE@@',c),('@@PROMPTS@@',P),('@@ARQUIVOS@@',arq),('@@N@@',N)): h=h.replace(a,b)
out=B.parent/'dist/pagina'; out.mkdir(parents=True,exist_ok=True); [x.unlink() for x in out.iterdir()]; (out/'index.html').write_text(h,encoding='utf-8')
for i in('capa.jpg',): (out/i).write_bytes((B/i).read_bytes())
print(len(h),N,'arquivos')

---
name: criar-jogos
description: Cria jogos 3D de ponta a ponta com qualidade de estúdio, da imagem de referência ao jogo publicado. Use quando a pessoa pedir para criar, melhorar ou terminar um jogo, montar cenário, personagem realista (MetaHuman, Unreal), modelo no Blender, animação, som ou efeito, achar e baixar assets (Fab, Sketchfab, Poly Haven, Sonniss, Mixamo), deixar um jogo mais bonito, mais leve ou mais fluido, ou tirar dúvida de licença de asset. Cobre three.js com WebGPU, Unreal Engine, MetaHuman, Blender sem janela, mocap, som, testes visuais, desempenho e direitos autorais.
---

# Criar jogos

Método tirado da prática com jogos 3D de navegador. O resultado vem de quatro hábitos: decidir a aparência em imagem antes de escrever código, usar assets de verdade em vez de desenhar cenário por código, comparar o jogo com a imagem a cada rodada e só chamar de pronto o que foi jogado e olhado.

Fale no idioma da pessoa. Explique em palavras simples: muita gente que usa esta skill nunca programou.

## Regras que não se negociam

1. **Imagem antes de código.** Sem imagem de referência aprovada, não comece o cenário.
2. **Dentro do jogo desde o primeiro dia.** Nada de demo bonita numa página à parte. O primeiro pedaço já é jogável, na engine final, com controle, câmera e colisão.
3. **Arte vem de asset.** Prédio, carro, móvel, árvore, barco e pessoa são modelos com licença conferida. Código desenha partícula, chuva, fumaça, HUD, texto e colisor invisível. Nunca monte fachada com caixas.
4. **Movimento vem de captura** (mocap) ou de vídeo real medido. Balanço de câmera, corrida e recarga inventados ficam ruins sempre.
5. **Nada entra sem origem e licença.** Todo arquivo passa por `scripts/assets.mjs registrar`.
6. **Quem clica em conta, senha, compra e aceite de termos é a pessoa.** Você manda a lista curta com links; ela baixa. Nunca digite senha nem aceite contrato por ela.
7. **Pronto é jogado e olhado.** Rode o jogo, tire fotos das mesmas câmeras, abra cada uma e compare com a referência. Teste verde não prova que está bonito.
8. **Um constrói, outro julga.** Critérios escritos antes, nota por critério, vista geral e a 1 metro. Quem fez não dá nota ao próprio trabalho.
9. **Diga a verdade sobre o que não testou.** Separe sempre: feito, medido, não verificado. Emulador de celular não mede celular.
10. **Pergunte antes de instalar programa. Não publique, não compre e não envie asset licenciado para outro serviço** sem a pessoa pedir.

## O caminho

Siga em ordem. Leia o arquivo de cada etapa quando chegar nela, não antes.

| Etapa | O que sai dela | Leia |
| --- | --- | --- |
| 0. Máquina | tudo instalado, ou a lista do que falta | `referencias/instalacao.md`, script `conferir.mjs` |
| 1. Conceito | 8 imagens aprovadas, uma por momento do jogo, e os critérios de nota | `referencias/conceito.md`, `referencias/juiz.md`, `modelos/prompts.md` |
| 2. Pacote | `ESPECIFICACAO.md`, dados e `aceite.csv` | `referencias/conceito.md`, `modelos/` |
| 3. Assets | três candidatos por item, licença conferida, baixados | `referencias/assets.md`, `referencias/legal.md` |
| 4. Marco A | um trecho curto, jogável, na qualidade final | `referencias/graficos.md`, `referencias/qualidade.md` |
| 5. Marco B | a partida inteira, do menu ao resultado | `referencias/menus.md`, `referencias/diversao.md`, `referencias/blender.md`, `referencias/personagens.md`, `referencias/movimento.md`, `referencias/som.md` |
| 6. Marco C | acabamento, celular, carga rápida | `referencias/menus.md`, `referencias/juiz.md`, `referencias/graficos.md`, `referencias/qualidade.md` |
| 7. No ar | endereço público, créditos, licenças | `referencias/publicar.md`, `referencias/legal.md` |

Antes de qualquer etapa, passe o olho em `referencias/erros.md`: são os erros que costumam custar dias.

## Como começar uma conversa

Se a pessoa chegou só com uma ideia ("quero um jogo de barco"), não abra um questionário. Proponha você mesmo, em poucas linhas: gênero, câmera, o que se faz nos primeiros 30 segundos, onde se passa, uma partida de quantos minutos, computador ou celular. Pergunte só o que muda tudo, no máximo três coisas, com a sua sugestão marcada. Depois entregue os prompts de imagem prontos para colar (`modelos/prompts.md`).

Se a pessoa já trouxe um pacote ou imagens, leia tudo antes de escrever código e abra cada imagem uma por uma.

Se já existe um jogo, comece fotografando o estado atual com câmeras fixas. Sem o "antes", ninguém sabe se melhorou.

## Qual engine

- **Navegador, com three.js** (padrão desta skill): abre por link em qualquer aparelho, sem loja nem instalação, e você testa sozinho por linha de comando. Use `three/webgpu`, que cai para WebGL2 quando falta WebGPU.
- **Unreal Engine**: quando a pessoa quer jogo instalado, de computador ou console, com o teto gráfico mais alto. Dá para comandar pelo MCP oficial (veja `referencias/personagens.md`).
- **Unreal como oficina**: a mistura dos dois. A Unreal só fabrica as pessoas (MetaHuman) e abre assets do Fab; o Blender termina; o jogo roda no navegador.

Não troque de engine no meio sem a pessoa pedir.

## Ritmo de trabalho

Trabalhe em rodadas curtas, sem parar para pedir licença em cada passo:

1. Escolha as **três maiores diferenças** entre o jogo e a referência.
2. Corrija as três.
3. Fotografe de novo, das mesmas câmeras, e meça luz (`scripts/luz.py`) e fluidez (`scripts/fotos.mjs`).
4. Olhe as fotos lado a lado e mande ao juiz (`referencias/juiz.md`). Piorou alguma coisa? Volte.
5. Anote no `PROGRESSO.md`: o que mudou, a prova, o que falta, e qual foi a última versão que roda.
6. Faça um commit local e siga para as próximas três. Enviar para o GitHub ou publicar, só quando a pessoa tiver pedido.

Em rede de casa, deixe o jogo num endereço local (`vite --host`) para a pessoa abrir no celular e acompanhar. Em rede pública ou de empresa, use só `localhost`. Um navegador de teste por vez: dois disputam a placa de vídeo e as medidas mentem. Desligue servidor e navegador quando terminar.

Quando houver frentes independentes (som, personagem, cenário), divida entre agentes, com um dono por pasta e um só medindo desempenho. Na dúvida entre duas soluções visuais, monte as duas e mostre as fotos.

## Scripts desta skill

Todos ficam na pasta `scripts/` desta skill e explicam o uso no topo do arquivo. No começo do projeto, copie a pasta `scripts/` para dentro da pasta do jogo e rode tudo a partir dela: os comandos destes textos supõem isso, e os caminhos (`public/`, `fontes/`, `qa/`) são os do jogo.

| Script | Para quê |
| --- | --- |
| `conferir.mjs` | o que está instalado e o que falta |
| `buscar.mjs` | procura no Sketchfab, Poly Haven e ambientCG, com licença e peso |
| `assets.mjs` | registro de origem e licença, reprova arquivo sem registro na pasta pública e em `fontes/licenciados` |
| `pacote.mjs` | fecha assets licenciados num `.pak` cifrado |
| `blender_glb.py` | FBX, OBJ, .blend ou USD para GLB, em metros, com fotos de conferência |
| `unreal_exporta.py` | tira malhas e texturas de dentro da Unreal, sem janela |
| `sons.py` | corta, emenda e nivela sons, e mede o resultado |
| `fotos.mjs` | fotografa o jogo em câmeras fixas e mede fluidez, com tetos |
| `luz.py` | compara a luz e a cor do jogo com a referência |

## O que entregar no fim

Endereço para jogar, código-fonte, instruções de execução, `ASSETS.md` com licenças, `aceite.csv` preenchido, fotos finais ao lado das referências e a lista honesta do que ficou pendente ou sem teste.

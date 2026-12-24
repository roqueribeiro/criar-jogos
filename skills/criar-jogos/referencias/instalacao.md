# Instalação

Rode o `conferir.mjs`, mostre em palavras simples o que falta para o jogo que a pessoa quer e **pergunte antes de instalar**. Versões conferidas em 24/12/2026; prefira a mais nova estável.

## O mínimo e o completo

| Você quer | Precisa de | Espaço livre |
| --- | --- | --- |
| Jogo de navegador com assets prontos | Node, yarn, Git, Python, ffmpeg, Blender | 30 GB |
| O mesmo, com pessoas realistas (MetaHuman) e Fab | o de cima mais Epic Games Launcher e Unreal | 150 GB, por segurança |
| Jogo feito na própria Unreal | o de cima mais Visual Studio (Windows) ou Xcode (Mac) | 200 GB ou mais |

O tamanho exato da Unreal não está na página de requisitos da Epic: o launcher mostra antes de baixar.

**Computador.** Para navegador e Blender, um notebook recente com 16 GB de memória dá conta. Para Unreal, a Epic recomenda 32 GB de memória e 8 GB de memória de vídeo; para MetaHuman, no mínimo 16 núcleos rápidos, 32 GB e placa do nível de RTX 3070, RX 6800 XT ou M2 Ultra. Em máquina fraca o método não foi testado.

## Programas

| Programa | Windows | Mac |
| --- | --- | --- |
| Claude Code | `winget install Anthropic.ClaudeCode` | `brew install --cask claude-code` |
| Claude para computador (com a aba Code) | `winget install Anthropic.Claude` | `brew install --cask claude` |
| Node.js LTS | `winget install OpenJS.NodeJS.LTS` | `brew install node` |
| yarn | `npm install -g yarn` | `npm install -g yarn` |
| Git | `winget install Git.Git` | `xcode-select --install` |
| Python 3 | `winget install Python.Python.3.13` | `brew install python` |
| ffmpeg | `winget install Gyan.FFmpeg` | `brew install ffmpeg` |
| Blender 5.3 | `winget install BlenderFoundation.Blender` | `brew install --cask blender` |
| Texturas para placa de vídeo (opcional) | baixar o basisu no GitHub | `brew install basis_universal` |
| Epic Games Launcher | https://www.unrealengine.com/download | o mesmo |

No Mac, o Homebrew vem de https://brew.sh. No Windows, instale o Git primeiro: ele traz o Git Bash, que os comandos desta skill usam. Depois de instalar, feche e abra o terminal.

Estes comandos rodaram inteiros em Mac e Windows limpos em 24/12/2026, menos o da Unreal e o `xcode-select`. Se um falhar, use o site do programa.

Bibliotecas de Python, num ambiente só do projeto: `python3 -m venv .venv` e `.venv/bin/pip install numpy pillow`. Os scripts de Python rodam com esse Python: `.venv/bin/python scripts/...`. No Windows, `python -m venv .venv`, `.venv\Scripts\pip` e `.venv\Scripts\python`.

Dentro do projeto do jogo: `yarn add three`, `yarn add -D vite typescript playwright @gltf-transform/cli` e `yarn playwright install chromium`. Física: `yarn add @dimforge/rapier3d-compat`. Multiplayer: `yarn add colyseus` no servidor.

## Contas (a pessoa cria, todas têm versão grátis)

- **Epic Games**: Unreal, MetaHuman e Fab. https://www.epicgames.com
- **Sketchfab**: para baixar os modelos. Buscar não pede conta.
- **Adobe** (ID pessoal): Mixamo, animações e esqueleto automático.
- **ChatGPT**, ou outro gerador de imagem: conceito e crítica.
- **GitHub**: guardar o código. Repositório **privado** se houver asset licenciado.

## Claude: modelo, esforço e ultracode

A combinação que tem dado o melhor resultado é o **Opus 5.6 com esforço Extra high e ultracode ligado**: menos rodadas até ficar bom e mais coisa andando ao mesmo tempo.

- **Modelo:** `/model` no terminal, ou o nome do modelo ao lado do botão de enviar no app.
- **Esforço:** `/effort xhigh`. No app aparece como "Extra high". O padrão do modelo é `medium`, que serve para ajuste pequeno.
- **Ultracode:** `/effort ultracode` liga na sessão; `/effort ultracode off` desliga. Para usar numa tarefa só, escreva `ultracode` no pedido. Com ele, o Claude divide o trabalho entre vários agentes. No plano Pro, antes ligue "Dynamic workflows" em `/config`.
- **Custo:** gasta o limite do plano bem mais rápido. Comece com um pedaço pequeno. Ultracode compensa em trabalho largo (pesquisar assets, montar vários personagens, revisar o jogo todo); para acertar a cor de uma luz, desligue.
- **Plano:** o Claude Code não vem no grátis. O Pro dá para instalar e fazer uma cena pequena. Para um jogo inteiro com muitas rodadas de foto, o Max é o realista. É estimativa, não regra da Anthropic.

Se o modelo configurado não estiver disponível, avise a pessoa; não troque calado.

## Ver a tela da pessoa

Abrir o jogo e testar não precisa de nada além do Playwright. Para mexer em programa de janela (Unreal, launcher), o app do Claude tem controle do computador em Settings, Capabilities, nos planos pagos. Em navegador ele só olha: para clicar, use o painel de navegador do app ou o Claude in Chrome. Quase tudo da Unreal e do Blender fica melhor por script, sem janela.

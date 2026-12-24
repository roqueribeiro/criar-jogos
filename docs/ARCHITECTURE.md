# Architecture

*Also available in [Brazilian Portuguese](pt-BR/ARCHITECTURE.md).*

> How the skill is built, which decisions hold it up and where to change it. For options and formats, see the [REFERENCE](REFERENCE.md).

1. [The idea in one paragraph](#1-the-idea-in-one-paragraph)
2. [Context](#2-context)
3. [Containers](#3-containers)
4. [The main flows](#4-the-main-flows)
5. [Design decisions](#5-design-decisions)
6. [Extension points](#6-extension-points)
7. [Known limits](#7-known-limits)
8. [How the diagrams are made](#8-how-the-diagrams-are-made)

## 1. The idea in one paragraph

A model already knows how to write a game. It fails at taste, order and honesty: it draws scenery with boxes, builds the whole map before one good corner and says it is done without looking. The skill fixes the order in text, and puts in scripts whatever can be measured or refused, so that "it looks good" always comes with a photo and a number.

## 2. Context

- **The person** has the idea, approves images, downloads assets with their own accounts and decides to publish.
- **Claude** reads the skill, searches, converts, builds, photographs and compares.
- **An image generator**, such as ChatGPT, draws the references, writes the specification and later criticises the photos.
- **Outside programs**, Blender and Unreal, run without a window, driven by script.
- **Libraries**, Fab, Sketchfab, Poly Haven, ambientCG, Sonniss and Mixamo, provide the assets, each with its licence.

## 3. Containers

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagramas/conteudo.en.escuro.svg">
  <img alt="SKILL.md is always read; chapters, templates and scripts are opened when their stage arrives." src="assets/diagramas/conteudo.en.claro.svg">
</picture>

`SKILL.md` stays short because Claude loads it every time. Each chapter is one stage, and the table in `SKILL.md` says which one to open. Around the skill, the repository has the installer (`instalar.mjs`), the checks (`ferramentas/`), the tests (`testes/`) and the source of the web page (`pagina/`).

## 4. The main flows

**From the idea to the published game.** Three stages wait for a person, and milestone A is a gate: nothing grows before it impresses.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagramas/caminho.en.escuro.svg">
  <img alt="Eight stages from machine to live, with the decisions of a person in yellow and milestone A in red." src="assets/diagramas/caminho.en.claro.svg">
</picture>

**The round.** The game exposes a small test hook, `window.__jogo`, with fixed cameras. `fotos.mjs` photographs them, `luz.py` puts each photo next to its reference, and the three biggest differences become the next task.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagramas/rodada.en.escuro.svg">
  <img alt="Photograph, compare, pick three, fix and note, and back to photograph." src="assets/diagramas/rodada.en.claro.svg">
</picture>

**Assets.** Each file has a record with author, licence, link and SHA-256. The licence decides whether it can be served loose or only inside the package.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagramas/assets.en.escuro.svg">
  <img alt="Free files go loose to the game; licensed files go through an encrypted package." src="assets/diagramas/assets.en.claro.svg">
</picture>

## 5. Design decisions

| Decision | Why |
| --- | --- |
| Image before code | Without a ruler, each round is an opinion. With one, it is a difference that can be named |
| Browser as the default | Opens from a link, and Claude can test it alone from the command line |
| Unreal as a workshop for people | MetaHuman gives the best people; Blender makes them light enough for the browser |
| Scripts with no dependency beyond Node, numpy, Pillow and ffmpeg | A beginner's machine breaks at every extra install |
| Refuse by exit code | A warning in the middle of the log is not read; a red command is |
| The person clicks on accounts and terms | A contract is accepted by whoever is bound by it |
| Text in Portuguese | It was born for Portuguese speakers; Claude translates as it answers |

## 6. Extension points

- **New chapter:** a file in `referencias/` and a line in the `SKILL.md` table. A test fails if nobody cites it.
- **New licence:** the `SOLTO` or `FECHADO` set in `assets.mjs`, with a test.
- **New stage:** the table in `SKILL.md` and its text in `ferramentas/gerar-diagramas.mjs`, which stops when the text is missing.
- **Another engine:** the round works with anything that opens in a browser and exposes `window.__jogo`. Elsewhere, only `luz.py` and the method apply.

## 7. Known limits

- The Unreal export has never run in the editor in this version; the test uses a stand-in module.
- `fotos.mjs` without a graphics card gives valid photos and useless times. It warns when that happens.
- WebGPU is not exercised in CI, which has no graphics card.
- The `.pak` prevents casual copying only.

## 8. How the diagrams are made

`ferramentas/gerar-diagramas.mjs` writes the SVG files from code. The stage names come from the table in `SKILL.md`, and the counts come from the folders. `yarn conferir` compares what is on disk with what the code would draw, in both themes and both languages.

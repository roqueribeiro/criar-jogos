<p align="center">
  <img src="docs/assets/banner.en.jpg" alt="criar-jogos: a Claude skill that builds 3D games, from the reference image to the published game. Beside it, a scene from the game Maré Zero, photographed in its own engine." width="100%">
</p>

<p align="center">
  <a href="https://github.com/roqueribeiro/criar-jogos/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/roqueribeiro/criar-jogos/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://github.com/roqueribeiro/criar-jogos/actions/workflows/instalacao.yml"><img alt="Install commands" src="https://github.com/roqueribeiro/criar-jogos/actions/workflows/instalacao.yml/badge.svg"></a>
  <a href="https://github.com/roqueribeiro/criar-jogos/releases/latest"><img alt="Version" src="https://img.shields.io/github/v/tag/roqueribeiro/criar-jogos?label=version&sort=semver&color=b07d0c"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-16a34a"></a>
  <img alt="Linux, macOS and Windows" src="https://img.shields.io/badge/os-Linux%20%C2%B7%20macOS%20%C2%B7%20Windows-1d5a55">
</p>

<p align="center">
  <a href="docs/GETTING-STARTED.md"><b>Get started</b></a> ·
  <a href="docs/INDEX.md">Documentation</a> ·
  <a href="docs/REFERENCE.md">Reference</a> ·
  <a href="README.pt-BR.md">Português (Brasil)</a>
</p>

---

**criar-jogos teaches Claude to build a 3D game with someone who may never have programmed: first the reference images, then real assets, then a short stretch that has to impress, and only then the whole game.** It covers browser games with three.js, realistic people with Unreal and MetaHuman, Blender without opening a window, sound, licences and publishing.

> [!NOTE]
> **Version 1.0.** The skill's text is in Brazilian Portuguese; Claude reads it and answers in your language. What was tested, and where, is in [Project status](#project-status).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/diagramas/caminho.en.escuro.svg">
  <img alt="The stages: machine, concept, package, assets, milestones A, B and C, and live. A person decides at concept, assets and publishing; milestone A must impress before moving on." src="docs/assets/diagramas/caminho.en.claro.svg">
</picture>

## Contents

- [Get started in one minute](#get-started-in-one-minute)
- [Why it exists](#why-it-exists)
- [How it works](#how-it-works)
- [What ships in the project](#what-ships-in-the-project)
- [Project status](#project-status)
- [Known limits](#known-limits)
- [Documentation](#documentation)
- [Contributing, security and license](#contributing-security-and-license)
- [Languages](#languages)

## Get started in one minute

With **Node 22 or newer** and **Git**, in any terminal:

```bash
npx github:roqueribeiro/criar-jogos
```

It copies 27 text files to `~/.claude/skills/criar-jogos` and lists what is missing on your machine. It installs no program. Then open Claude Code and say your idea: *"I want to make a boat game in the rain"*. If the skill does not start by itself, type `/criar-jogos`.

Other ways in:

- **Let Claude do it.** Paste in Claude Code: *"Install the skill from https://github.com/roqueribeiro/criar-jogos and help me create my first game"*.
- **claude.ai, no terminal.** Download [criar-jogos.zip](https://github.com/roqueribeiro/criar-jogos/releases/latest/download/criar-jogos.zip) and upload it under Plugins, Add.
- **As a plugin.** `/plugin marketplace add roqueribeiro/criar-jogos`, then `/plugin install criar-jogos@criar-jogos`.

The best results came with Opus 5.6, effort Extra high and ultracode on. That uses up a plan's limit much faster; [GETTING-STARTED](docs/GETTING-STARTED.md#2-choose-the-model) says when it pays off.

## Why it exists

Ask for a game and you usually get boxes with flat colours, a character that slides over the floor and a demo nobody can play. The model can do better; what is missing is method. This skill writes down four habits:

- **Decide how it looks before writing code.** Eight images, one per moment of the game, become the ruler.
- **Use real assets.** Scenery is chosen from licensed libraries, not drawn with cubes.
- **Compare on every round.** Same cameras, side by side with the image, three biggest differences first.
- **Done means played and looked at.** A green test does not see a floating tree.

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/diagramas/rodada.en.escuro.svg">
  <img alt="The round: photograph, compare, pick the three biggest differences, fix and note, and photograph again." src="docs/assets/diagramas/rodada.en.claro.svg">
</picture>

An image generator draws the references and writes the specification. You approve. Claude looks for assets, builds the first playable stretch and enters the round above until it is close to the image. The conversation that made the images comes back as the critic. Accounts, purchases, terms and publishing are always yours: Claude sends the link, you click.

## What ships in the project

| Part | What it is |
| --- | --- |
| [`skills/criar-jogos/SKILL.md`](skills/criar-jogos/SKILL.md) | The rules, the path and the work rhythm. The only file Claude always reads |
| [`referencias/`](skills/criar-jogos/referencias) | Chapters opened when their stage arrives: concept, assets, Blender, people, motion, sound, graphics, quality, mistakes, law, publishing |
| [`modelos/`](skills/criar-jogos/modelos) | Ready prompts, specification, acceptance tests and progress log |
| [`scripts/`](skills/criar-jogos/scripts) | Programs that search, convert, record licences, measure and refuse |
| [`pagina/`](pagina) | The source of the web page version of this skill |

## Project status

| Piece | Tested on | How |
| --- | --- | --- |
| Installer, licence record, encrypted package, photos, sound, light | Linux, macOS, Windows | CI on every push |
| Install commands and Blender conversion | macOS, Windows | clean machines, when they change and monthly while the repository is active |
| Asset search (Sketchfab, Poly Haven, ambientCG) | Linux | live, on the same schedule |
| Unreal export | nowhere with the real editor | only our own logic, with a stand-in module |

## Known limits

- **The Unreal script was written for 5.8 and this version has not run in the editor.** Try it on a small folder first.
- **Claude cannot hear.** It measures level, peak and loop seams; a person has to listen.
- **A phone emulator is not a phone.** Smoothness, heat and memory need a real device.
- **The encrypted package is not a vault.** It stops casual copying. Read each licence before shipping an asset on the web.
- **The legal chapter is general information, focused on Brazil and checked on 24 December 2026.** It is not legal advice, and it lists the pages that could not be opened.
- **No asset ships here.** Each person downloads their own, with their own account.

## Documentation

| I want to... | Read |
| --- | --- |
| Install and make the first game | [GETTING-STARTED](docs/GETTING-STARTED.md) |
| Look up a script, option or file format | [REFERENCE](docs/REFERENCE.md) |
| Understand the design | [ARCHITECTURE](docs/ARCHITECTURE.md) |
| Fix something that failed | [WHEN-IT-BREAKS](docs/WHEN-IT-BREAKS.md) |

The full map is in [docs/INDEX.md](docs/INDEX.md).

## Contributing, security and license

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). Code and text are [MIT](LICENSE). The scene from the game Maré Zero, in the banner and in `pagina/capa.jpg`, is not: it belongs to its authors and is here only to illustrate.

Claude, Unreal Engine, MetaHuman, Blender, ChatGPT and the other names belong to their owners. This project is independent and has no tie to them.

## Languages

The documentation is in English and [Brazilian Portuguese](README.pt-BR.md). The skill itself is in Portuguese.

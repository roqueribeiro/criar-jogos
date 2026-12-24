# Getting started

*Also available in [Brazilian Portuguese](pt-BR/GETTING-STARTED.md).*

From nothing to the first playable stretch. You do not need to know how to program.

## 1. Install the skill

With Node 22 or newer and Git:

```bash
npx github:roqueribeiro/criar-jogos
```

At the end it prints what your machine has and what is missing. Run it again to update; if you changed a file, the old folder is kept in `~/.claude/criar-jogos-copias`.

No terminal? Download [criar-jogos.zip](https://github.com/roqueribeiro/criar-jogos/releases/latest/download/criar-jogos.zip), turn on code execution in claude.ai under Settings, Capabilities, and upload the ZIP under Plugins, Add. In the browser Claude can plan and write, but building and testing a game needs Claude Code on your computer.

## 2. Choose the model

```text
/model opus
/effort xhigh
/effort ultracode
```

This is the combination that gave the best results: fewer rounds until it looks good, and several fronts moving together. It uses up the plan's limit much faster. Turn ultracode off for small adjustments, such as the colour of a light. On the Pro plan, first turn on "Dynamic workflows" in `/config`. Claude Code is not in the free plan.

## 3. Install what the game needs

| The game | You need | Free disk |
| --- | --- | --- |
| In the browser | Node, yarn, Git, Python, ffmpeg, Blender | 30 GB |
| In the browser, with realistic people | the above plus Epic Games Launcher and Unreal with MetaHuman | 150 GB |
| Made in Unreal | the above plus Visual Studio or Xcode | 200 GB |

The disk figures are a safety margin, not official numbers. Claude shows the commands and asks before installing. The same commands are in [instalacao.md](../skills/criar-jogos/referencias/instalacao.md), and CI runs them on clean Mac and Windows machines.

## 4. Say the idea and approve the images

Say one sentence. Claude proposes genre, camera and place, asks at most three questions and hands you the prompts for an image generator. You get **eight images**, one per moment of the game, and approve them one by one. The same conversation then writes the specification and the acceptance tests.

## 5. Download the assets

Claude sends a short list: three candidates per item, with licence, size and link. You download with your account and accept the terms yourself. It never types a password.

## 6. Demand a perfect stretch

Milestone A is small: 30 metres of map or 40 seconds of track, already playable, at final quality. Put it next to the image. If it does not impress, stay here; the whole map would not either.

## 7. The whole game, and publishing

Milestone B goes from the menu to the result. Milestone C is loading, phone and credits. Publish only when you decide, after a match on a real phone and on the public address.

If something fails on the way, see [WHEN-IT-BREAKS](WHEN-IT-BREAKS.md).

# When it breaks

*Also available in [Brazilian Portuguese](pt-BR/WHEN-IT-BREAKS.md).*

What fails most, and what to do. Mistakes of method, such as a floating tree or a character that slides, are in [erros.md](../skills/criar-jogos/referencias/erros.md).

## Installing

| What you see | What to do |
| --- | --- |
| `npx` complains about `git` | install Git and open a new terminal, or use the ZIP |
| an old version comes with `npx` | `npx --yes github:roqueribeiro/criar-jogos#main`; if it goes on, `npm cache clean --force` |
| Claude does not use the skill | type `/criar-jogos`; if it is not listed, open Claude Code again |
| a program is installed and still "missing" | close and open the terminal: it only reads the new PATH when it starts |
| `numpy e Pillow` missing | run the check inside the game folder, where `.venv` is |

## Assets and Blender

| What you see | What to do |
| --- | --- |
| `sem registro` | record the file with `assets.mjs registrar`, or take it out |
| `não pode ir solto` | move it to `fontes/licenciados` and close the package |
| `mudou depois do registro` | if you changed it on purpose, record it again |
| Blender says success and there is no file | put `--python-exit-code 1` before `-P` and look for `Traceback` |
| `REPROVADO: não achei` | the model changed: look at the new name of the logo and use it in `--tira` |
| a library `fora do ar ou mudou a API` | try later and use the site's own search; the monthly CI run warns us |

## Unreal and MetaHuman

| What you see | What to do |
| --- | --- |
| the first run takes very long | it is compiling shaders; let it finish |
| half the files are missing | read `log.txt` in the output folder: each failure is there |
| folder with zero items | check `JOGO_PASTAS`, and whether MetaHuman Creator Core Data is installed |

## Photos and frame times

| What you see | What to do |
| --- | --- |
| it waits three minutes and stops | the game never set `window.__jogo.pronto` to true |
| `desenhou sem placa de vídeo` | the photos count, the times do not; run it on a machine with a graphics card |
| two photos of the same version are different | `camera()` has to freeze time, weather and random numbers |
| times change on every run | close other browsers, wait for the machine to cool and use the median of three |

## Asking for help

Open an [issue](https://github.com/roqueribeiro/criar-jogos/issues) with the command, its whole output and your system. Leave out keys, licensed files and personal folders.

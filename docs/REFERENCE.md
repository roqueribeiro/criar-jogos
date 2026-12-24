# Reference

*Also available in [Brazilian Portuguese](pt-BR/REFERENCE.md).*

Every program, option, format and variable. `yarn conferir` fails when an option exists in the code and not here.

At the start of a project, copy `scripts/` into the game folder and run everything from there. Python scripts use the project's own environment: `.venv/bin/python`, or `.venv\Scripts\python` on Windows.

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | done, or nothing wrong |
| 1 | refused, or something is missing; the reason is printed |
| 2 | wrong use of the command, in the Node programs |

## Installer

### instalar.mjs

`npx github:roqueribeiro/criar-jogos [options]`. Copies the skill. If a file there is different, the whole old folder is kept in `criar-jogos-copias`, next to `skills`.

| Option | What it does |
| --- | --- |
| `--projeto` | installs in `.claude/skills` of the current folder, for this project only |
| `--destino=<dir>` | another skills folder |
| `--sem-conferir` | does not check the machine at the end |
| `--ajuda` | shows the usage |

## Skill scripts

### conferir.mjs

`node conferir.mjs`. Says what is installed and what is missing. Installs nothing. In the game folder it uses the Python in `.venv`. Exit 1 when something from the base is missing.

### buscar.mjs

`node scripts/buscar.mjs "fishing boat"`. Searches Sketchfab, Poly Haven and ambientCG, and prints licence, size and link. English words find much more.

| Option | What it does |
| --- | --- |
| `--tipo=` | `modelo` (default), `textura` or `hdri` |
| `--n=` | how many results per library; default 5 |

### assets.mjs

The record of origin and licence, in `assets/sources.json`.

| Command | What it does |
| --- | --- |
| `registrar <file>` | adds or replaces the record of a file, with its SHA-256 |
| `verificar` | fails on a file without a record, a record without a file, a changed file, a licence not accepted, or a licensed file served loose |
| `escrever` | writes `ASSETS.md` and `public/creditos.json` |

| Option | What it does |
| --- | --- |
| `--titulo=` `--autor=` `--licenca=` `--origem=` | required when recording |
| `--mudancas=` | what you changed; CC BY asks for it |
| `--fonte=` | the original file, whose name and SHA-256 are kept |
| `--raiz=` | game folder; default is the current one |
| `--publico=` | served folder; default `public` |
| `--fechados=` | what goes in the package; default `fontes/licenciados` |

| Accepted licences | Where the file may be |
| --- | --- |
| `CC0-1.0` `CC-BY-3.0` `CC-BY-4.0` `OFL-1.1` `Apache-2.0` `MIT` `AUTORAL` | loose in the served folder |
| `Fab-Standard` `MetaHuman` `Sonniss-GDC` `Mixamo` `Mocap-Comercial` `Royalty-Free-Comprado` `Pacote-Fechado` | only inside a `.pak` |

### pacote.mjs

Closes licensed files in an encrypted package. It prevents casual copying and is not a vault: the key travels with the game.

| Command | What it does |
| --- | --- |
| `chave <key>` | creates the key; refuses to replace one |
| `fechar <dir> <file.pak> <key>` | closes, reopens and compares every file |
| `abrir <file.pak> <dir> <key>` | opens the package into a folder |

Format: `JPAK1` (5 bytes), iv (12), tag (16), then AES-256-GCM of: index size (uint32, little endian), JSON index `[{n, o, t, sha}]`, file bytes in sequence.

### blender_glb.py

`blender -b --factory-startup --python-exit-code 1 -P scripts/blender_glb.py -- in.fbx out.glb [options]`. Reads .fbx, .obj, .glb, .gltf, .blend and .usd. `--python-exit-code` must come before `-P`.

| Option | What it does |
| --- | --- |
| `--altura=` | final height, in metres |
| `--maior=` | or the largest side, in metres |
| `--tris=` | triangle ceiling; ignored when there is a skeleton |
| `--textura=` | largest texture side, in pixels |
| `--girar=` | turns around the vertical axis, in degrees |
| `--tira=` | deletes objects and materials by name, separated by commas; refuses if one is not found |
| `--fotos=` | photographs the result from four sides into this folder |

### unreal_exporta.py

Takes meshes, skeletons, animations and textures out of Unreal, without a window. Written for 5.8; this version has not run in the editor. The command is at the top of the file.

### sons.py

`.venv/bin/python scripts/sons.py sons.json`. Cuts, joins loops, levels and measures. Exit 1 for an empty stretch, a clipped source, a source that ends early or a likely click.

| Field | What it is |
| --- | --- |
| `saida` | output folder, from the JSON file's folder |
| `itens[].id` `de` | output name and source file |
| `inicio` `dura` | start and length, in seconds |
| `tipo` | `cama` (stereo ambience, .m4a, -23 LUFS), `laco` (seamless loop, .flac, -18 LUFS) or `avulso` (one-shot, .m4a, peak -3 dBFS) |
| `lufs` `pico` | another target |

### fotos.mjs

`node scripts/fotos.mjs http://localhost:5173 qa/01`. Photographs the fixed cameras, measures frame times and writes `medidas.json`. Needs Playwright in the project.

| Option | What it does |
| --- | --- |
| `--cameras=` | only these, separated by commas |
| `--webgl` | hides WebGPU, to test the fallback |
| `--tela=` | window size; default `1600x900` |
| `--segundos=` | measuring time per camera; default 6 |
| `--tetos=` | JSON with ceilings, such as `{"p95": 16.7, "desenhos": 500}`; above it, exit 1 |

The game exposes `window.__jogo` with `pronto` (true when the scene is ready), `cameras` (names), `camera(name)` (goes there and freezes time), and optionally `solta()` and `conta()`.

### luz.py

`.venv/bin/python scripts/luz.py reference.png game.png [more pairs] --folha=side-by-side.jpg`. Compares shadow, middle, highlight, contrast, saturation and warmth. It guides and does not refuse: exit 0 even with differences.

| Option | What it does |
| --- | --- |
| `--folha=` | writes the images side by side |

## Environment variables

| Variable | Who reads it | What it is |
| --- | --- | --- |
| `CLAUDE_CONFIG_DIR` | `instalar.mjs` | Claude's folder, when it is not `~/.claude` |
| `UE_ROOT` | `conferir.mjs` | where Unreal is, when it is not in the default place |
| `JOGO_SAIDA` | `unreal_exporta.py` | output folder |
| `JOGO_PASTAS` | `unreal_exporta.py` | content folders, separated by commas, without a leading slash |

## Repository commands

| Command | What it does |
| --- | --- |
| `yarn test` | runs the tests; without a program, that test is skipped |
| `yarn conferir` | links, pairs, reference, version, personal data and diagrams |
| `yarn diagramas` | draws the diagrams again |
| `yarn zip` | builds `criar-jogos.zip`; run it after any change to the skill |
| `python pagina/montar.py` | builds the web page in `dist/pagina` |

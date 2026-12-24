# Referência

*Também em [inglês](../REFERENCE.md).*

Todo programa, opção, formato e variável. O `yarn conferir` reprova quando uma opção existe no código e não aqui.

No começo do projeto, copie `scripts/` para a pasta do jogo e rode tudo a partir dela. Os scripts de Python usam o ambiente do projeto: `.venv/bin/python`, ou `.venv\Scripts\python` no Windows.

## Códigos de saída

| Código | Significado |
| --- | --- |
| 0 | feito, ou nada errado |
| 1 | reprovou, ou falta algo; o motivo aparece na tela |
| 2 | comando usado errado, nos programas de Node |

## Instalador

### instalar.mjs

`npx github:roqueribeiro/criar-jogos [opções]`. Copia a skill. Se algum arquivo de lá estiver diferente, a pasta antiga inteira fica guardada em `criar-jogos-copias`, ao lado de `skills`.

| Opção | O que faz |
| --- | --- |
| `--projeto` | instala em `.claude/skills` da pasta atual, só para este projeto |
| `--destino=<dir>` | outra pasta de skills |
| `--sem-conferir` | não confere a máquina no fim |
| `--ajuda` | mostra o uso |

## Scripts da skill

### conferir.mjs

`node conferir.mjs`. Diz o que está instalado e o que falta. Não instala nada. Na pasta do jogo, usa o Python do `.venv`. Sai com 1 quando falta algo da base.

### buscar.mjs

`node scripts/buscar.mjs "fishing boat"`. Procura no Sketchfab, no Poly Haven e no ambientCG e mostra licença, peso e link. Termos em inglês acham muito mais.

| Opção | O que faz |
| --- | --- |
| `--tipo=` | `modelo` (padrão), `textura` ou `hdri` |
| `--n=` | quantos resultados por acervo; padrão 5 |

### assets.mjs

O registro de origem e licença, em `assets/sources.json`.

| Comando | O que faz |
| --- | --- |
| `registrar <file>` | cria ou troca o registro de um arquivo, com o SHA-256 |
| `verificar` | reprova arquivo sem registro, registro sem arquivo, arquivo trocado, licença não aceita ou licenciado solto |
| `escrever` | escreve `ASSETS.md` e `public/creditos.json` |

| Opção | O que faz |
| --- | --- |
| `--titulo=` `--autor=` `--licenca=` `--origem=` | obrigatórias ao registrar |
| `--mudancas=` | o que você mudou; a CC BY pede |
| `--fonte=` | o arquivo original, do qual ficam nome e SHA-256 |
| `--raiz=` | pasta do jogo; padrão é a atual |
| `--publico=` | pasta servida; padrão `public` |
| `--fechados=` | o que vai no pacote; padrão `fontes/licenciados` |

| Licenças aceitas | Onde o arquivo pode ficar |
| --- | --- |
| `CC0-1.0` `CC-BY-3.0` `CC-BY-4.0` `OFL-1.1` `Apache-2.0` `MIT` `AUTORAL` | solto na pasta servida |
| `Fab-Standard` `MetaHuman` `Sonniss-GDC` `Mixamo` `Mocap-Comercial` `Royalty-Free-Comprado` `Pacote-Fechado` | só dentro de um `.pak` |

### pacote.mjs

Fecha arquivos licenciados num pacote cifrado. Evita a cópia casual e não é cofre: a chave viaja com o jogo.

| Comando | O que faz |
| --- | --- |
| `chave <key>` | cria a chave; não troca uma que já existe |
| `fechar <dir> <file.pak> <key>` | fecha, reabre e compara cada arquivo |
| `abrir <file.pak> <dir> <key>` | abre o pacote numa pasta |

Formato: `JPAK1` (5 bytes), iv (12), etiqueta (16) e depois AES-256-GCM de: tamanho do índice (uint32, little endian), índice JSON `[{n, o, t, sha}]`, bytes dos arquivos em sequência.

### blender_glb.py

`blender -b --factory-startup --python-exit-code 1 -P scripts/blender_glb.py -- entrada.fbx saida.glb [opções]`. Lê .fbx, .obj, .glb, .gltf, .blend e .usd. O `--python-exit-code` vem antes do `-P`.

| Opção | O que faz |
| --- | --- |
| `--altura=` | altura final, em metros |
| `--maior=` | ou o lado maior, em metros |
| `--tris=` | teto de triângulos; ignorado quando há esqueleto |
| `--textura=` | maior lado da textura, em pixels |
| `--girar=` | gira em torno do eixo vertical, em graus |
| `--tira=` | apaga objetos e materiais pelo nome, separados por vírgula; reprova se não achar |
| `--fotos=` | fotografa o resultado de quatro lados nesta pasta |

### unreal_exporta.py

Tira malhas, esqueletos, animações e texturas da Unreal, sem janela. Escrito para a 5.8; esta versão não rodou no editor. O comando está no topo do arquivo.

### sons.py

`.venv/bin/python scripts/sons.py sons.json`. Corta, emenda, nivela e mede. Sai com 1 em trecho vazio, fonte estourada, fonte que acaba antes ou estalo provável.

| Campo | O que é |
| --- | --- |
| `saida` | pasta de saída, a partir da pasta do JSON |
| `itens[].id` `de` | nome de saída e arquivo de origem |
| `inicio` `dura` | começo e duração, em segundos |
| `tipo` | `cama` (ambiente estéreo, .m4a, -23 LUFS), `laco` (repetição sem emenda, .flac, -18 LUFS) ou `avulso` (som único, .m4a, pico em -3 dBFS) |
| `lufs` `pico` | outro alvo |

### fotos.mjs

`node scripts/fotos.mjs http://localhost:5173 qa/01`. Fotografa as câmeras fixas, mede tempo de quadro e grava `medidas.json`. Precisa do Playwright no projeto.

| Opção | O que faz |
| --- | --- |
| `--cameras=` | só estas, separadas por vírgula |
| `--webgl` | esconde o WebGPU, para testar a queda |
| `--tela=` | tamanho da janela; padrão `1600x900` |
| `--segundos=` | tempo de medida por câmera; padrão 6 |
| `--tetos=` | JSON com tetos, como `{"p95": 16.7, "desenhos": 500}`; acima deles, sai com 1 |

O jogo expõe `window.__jogo` com `pronto` (verdadeiro quando a cena está pronta), `cameras` (nomes), `camera(nome)` (vai até lá e congela o tempo) e, se quiser, `solta()` e `conta()`.

### luz.py

`.venv/bin/python scripts/luz.py referencia.png jogo.png [mais pares] --folha=lado-a-lado.jpg`. Compara sombra, meio, claro, contraste, saturação e temperatura. Ele orienta e não reprova: sai com 0 mesmo com diferença.

| Opção | O que faz |
| --- | --- |
| `--folha=` | grava as imagens lado a lado |

## Variáveis de ambiente

| Variável | Quem lê | O que é |
| --- | --- | --- |
| `CLAUDE_CONFIG_DIR` | `instalar.mjs` | pasta do Claude, quando não é `~/.claude` |
| `UE_ROOT` | `conferir.mjs` | onde está a Unreal, quando não é no lugar padrão |
| `JOGO_SAIDA` | `unreal_exporta.py` | pasta de saída |
| `JOGO_PASTAS` | `unreal_exporta.py` | pastas de conteúdo, separadas por vírgula, sem barra na frente |

## Comandos do repositório

| Comando | O que faz |
| --- | --- |
| `yarn test` | roda os testes; sem algum programa, aquele teste é pulado |
| `yarn conferir` | links, pares, referência, versão, dado pessoal e diagramas |
| `yarn diagramas` | desenha os diagramas de novo |
| `yarn zip` | monta `criar-jogos.zip`; rode depois de qualquer mudança na skill |
| `python pagina/montar.py` | monta a página web em `dist/pagina` |

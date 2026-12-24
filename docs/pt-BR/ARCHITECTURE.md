# Arquitetura

*Também em [inglês](../ARCHITECTURE.md).*

> Como a skill é feita, que decisões a sustentam e onde mexer. Para opções e formatos, veja a [REFERENCE](REFERENCE.md).

1. [A ideia em um parágrafo](#1-a-ideia-em-um-parágrafo)
2. [Contexto](#2-contexto)
3. [Containers](#3-containers)
4. [Os fluxos principais](#4-os-fluxos-principais)
5. [Decisões de design](#5-decisões-de-design)
6. [Pontos de extensão](#6-pontos-de-extensão)
7. [Limites conhecidos](#7-limites-conhecidos)
8. [Como os diagramas são feitos](#8-como-os-diagramas-são-feitos)

## 1. A ideia em um parágrafo

O modelo já sabe escrever um jogo. Ele erra em gosto, ordem e honestidade: desenha cenário com caixas, faz o mapa inteiro antes de um canto bom e diz que acabou sem olhar. A skill fixa a ordem em texto e põe em script tudo o que dá para medir ou reprovar, para que "ficou bonito" venha sempre com uma foto e um número.

## 2. Contexto

- **A pessoa** tem a ideia, aprova imagens, baixa os assets com as contas dela e decide publicar.
- **O Claude** lê a skill, busca, converte, constrói, fotografa e compara.
- **Um gerador de imagem**, como o ChatGPT, desenha as referências, escreve a especificação e depois critica as fotos.
- **Programas de fora**, Blender e Unreal, rodam sem janela, comandados por script.
- **Acervos**, Fab, Sketchfab, Poly Haven, ambientCG, Sonniss e Mixamo, dão os assets, cada um com a sua licença.

## 3. Containers

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagramas/conteudo.pt.escuro.svg">
  <img alt="O SKILL.md é lido sempre; capítulos, modelos e scripts são abertos quando a etapa chega." src="../assets/diagramas/conteudo.pt.claro.svg">
</picture>

O `SKILL.md` fica curto porque o Claude o carrega toda vez. Cada capítulo é uma etapa, e a tabela do `SKILL.md` diz qual abrir. Em volta da skill, o repositório tem o instalador (`instalar.mjs`), as conferências (`ferramentas/`), os testes (`testes/`) e a fonte da página web (`pagina/`).

## 4. Os fluxos principais

**Da ideia ao jogo no ar.** Três etapas esperam uma pessoa, e o marco A é um portão: nada cresce antes de ele impressionar.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagramas/caminho.pt.escuro.svg">
  <img alt="Oito etapas, da máquina ao jogo no ar, com as decisões da pessoa em amarelo e o marco A em vermelho." src="../assets/diagramas/caminho.pt.claro.svg">
</picture>

**A rodada.** O jogo expõe um gancho pequeno de teste, `window.__jogo`, com câmeras fixas. O `fotos.mjs` fotografa, o `luz.py` põe cada foto ao lado da referência, e as três maiores diferenças viram a próxima tarefa.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagramas/rodada.pt.escuro.svg">
  <img alt="Fotografar, comparar, escolher três, corrigir e anotar, e voltar a fotografar." src="../assets/diagramas/rodada.pt.claro.svg">
</picture>

**Assets.** Cada arquivo tem um registro com autor, licença, link e SHA-256. A licença decide se ele pode ir solto ou só dentro do pacote.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagramas/assets.pt.escuro.svg">
  <img alt="Arquivo livre vai solto para o jogo; arquivo licenciado passa pelo pacote cifrado." src="../assets/diagramas/assets.pt.claro.svg">
</picture>

## 5. Decisões de design

| Decisão | Por quê |
| --- | --- |
| Imagem antes de código | Sem régua, cada rodada é opinião. Com régua, é uma diferença que dá para nomear |
| Navegador como padrão | Abre por link, e o Claude testa sozinho pela linha de comando |
| Unreal como oficina de gente | O MetaHuman dá as melhores pessoas; o Blender as deixa leves para o navegador |
| Scripts sem dependência além de Node, numpy, Pillow e ffmpeg | A máquina de quem começa quebra a cada instalação a mais |
| Reprovar pelo código de saída | Aviso no meio do log ninguém lê; comando vermelho, sim |
| A pessoa clica em conta e termos | Contrato é aceito por quem fica preso a ele |
| Texto em português | Nasceu para quem fala português; o Claude traduz ao responder |

## 6. Pontos de extensão

- **Capítulo novo:** um arquivo em `referencias/` e uma linha na tabela do `SKILL.md`. Um teste reprova se ninguém o cita.
- **Licença nova:** o conjunto `SOLTO` ou `FECHADO` do `assets.mjs`, com teste.
- **Etapa nova:** a tabela do `SKILL.md` e o texto dela em `ferramentas/gerar-diagramas.mjs`, que para quando o texto falta.
- **Outra engine:** a rodada serve para tudo que abre num navegador e expõe `window.__jogo`. Fora dele, valem só o `luz.py` e o método.

## 7. Limites conhecidos

- A exportação da Unreal nunca rodou no editor nesta versão; o teste usa um módulo de mentira.
- O `fotos.mjs` sem placa de vídeo dá fotos boas e tempos inúteis. Ele avisa quando isso acontece.
- WebGPU não é exercitado no CI, que não tem placa de vídeo.
- O `.pak` evita só a cópia casual.

## 8. Como os diagramas são feitos

O `ferramentas/gerar-diagramas.mjs` escreve os SVG a partir do código. Os nomes das etapas vêm da tabela do `SKILL.md`, e as contagens vêm das pastas. O `yarn conferir` compara o que está no disco com o que o código desenharia, nos dois temas e nos dois idiomas.

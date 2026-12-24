<p align="center">
  <img src="docs/assets/banner.pt.jpg" alt="criar-jogos: uma skill do Claude que constrói jogos 3D, da imagem de referência ao jogo no ar. Ao lado, uma cena do jogo Maré Zero, fotografada na própria engine." width="100%">
</p>

<p align="center">
  <a href="https://github.com/roqueribeiro/criar-jogos/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/roqueribeiro/criar-jogos/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://github.com/roqueribeiro/criar-jogos/actions/workflows/instalacao.yml"><img alt="Comandos de instalação" src="https://github.com/roqueribeiro/criar-jogos/actions/workflows/instalacao.yml/badge.svg"></a>
  <a href="https://github.com/roqueribeiro/criar-jogos/releases/latest"><img alt="Versão" src="https://img.shields.io/github/v/tag/roqueribeiro/criar-jogos?label=vers%C3%A3o&sort=semver&color=b07d0c"></a>
  <a href="LICENSE"><img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-16a34a"></a>
  <img alt="Linux, macOS e Windows" src="https://img.shields.io/badge/sistemas-Linux%20%C2%B7%20macOS%20%C2%B7%20Windows-1d5a55">
</p>

<p align="center">
  <a href="docs/pt-BR/GETTING-STARTED.md"><b>Começar</b></a> ·
  <a href="docs/pt-BR/INDEX.md">Documentação</a> ·
  <a href="docs/pt-BR/REFERENCE.md">Referência</a> ·
  <a href="README.md">English</a>
</p>

---

**criar-jogos ensina o Claude a construir um jogo 3D com alguém que talvez nunca tenha programado: primeiro as imagens de referência, depois assets de verdade, depois um trecho curto que precisa impressionar, e só então o jogo inteiro.** Cobre jogo de navegador com three.js, pessoas realistas com Unreal e MetaHuman, Blender sem abrir janela, som, licenças e publicação.

> [!NOTE]
> **Versão 1.0.** O texto da skill é em português do Brasil; o Claude lê e responde no seu idioma. O que foi testado, e onde, está em [Estado do projeto](#estado-do-projeto).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/diagramas/caminho.pt.escuro.svg">
  <img alt="As etapas: máquina, conceito, pacote, assets, marcos A, B e C, e no ar. Uma pessoa decide no conceito, nos assets e na publicação; o marco A precisa impressionar antes de seguir." src="docs/assets/diagramas/caminho.pt.claro.svg">
</picture>

## Conteúdo

- [Começar em um minuto](#começar-em-um-minuto)
- [Por que existe](#por-que-existe)
- [Como funciona](#como-funciona)
- [O que vem no projeto](#o-que-vem-no-projeto)
- [Estado do projeto](#estado-do-projeto)
- [Limites conhecidos](#limites-conhecidos)
- [Documentação](#documentação)
- [Contribuir, segurança e licença](#contribuir-segurança-e-licença)
- [Idiomas](#idiomas)

## Começar em um minuto

Com **Node 22 ou mais novo** e **Git**, em qualquer terminal:

```bash
npx github:roqueribeiro/criar-jogos
```

Ele copia 27 arquivos de texto para `~/.claude/skills/criar-jogos` e lista o que falta na sua máquina. Não instala programa nenhum. Depois abra o Claude Code e diga a sua ideia: *"quero criar um jogo de barco na chuva"*. Se a skill não entrar sozinha, digite `/criar-jogos`.

Outros caminhos:

- **Deixe o Claude fazer.** Cole no Claude Code: *"Instale a skill de https://github.com/roqueribeiro/criar-jogos e me ajude a criar o meu primeiro jogo"*.
- **claude.ai, sem terminal.** Baixe o [criar-jogos.zip](https://github.com/roqueribeiro/criar-jogos/releases/latest/download/criar-jogos.zip) e suba em Plugins, Add.
- **Como plugin.** `/plugin marketplace add roqueribeiro/criar-jogos` e depois `/plugin install criar-jogos@criar-jogos`.

Os melhores resultados vieram com Opus 5.6, esforço Extra high e ultracode ligado. Isso gasta o limite do plano bem mais rápido; o [GETTING-STARTED](docs/pt-BR/GETTING-STARTED.md#2-escolha-o-modelo) diz quando compensa.

## Por que existe

Peça um jogo e quase sempre vêm caixas de cor lisa, um personagem que patina no chão e uma demo que ninguém consegue jogar. O modelo sabe fazer melhor; o que falta é método. Esta skill escreve quatro hábitos:

- **Decidir a aparência antes do código.** Oito imagens, uma por momento do jogo, viram a régua.
- **Usar asset de verdade.** Cenário é escolhido em acervo com licença, não desenhado com cubos.
- **Comparar a cada rodada.** Mesmas câmeras, ao lado da imagem, três maiores diferenças primeiro.
- **Pronto é jogado e olhado.** Teste verde não vê árvore flutuando.

## Como funciona

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/diagramas/rodada.pt.escuro.svg">
  <img alt="A rodada: fotografar, comparar, escolher as três maiores diferenças, corrigir e anotar, e fotografar de novo." src="docs/assets/diagramas/rodada.pt.claro.svg">
</picture>

Um gerador de imagem desenha as referências e escreve a especificação. Você aprova. O Claude procura os assets, constrói o primeiro trecho jogável e entra na rodada acima até chegar perto da imagem. A conversa que fez as imagens volta como crítica. Conta, compra, termos e publicação são sempre seus: o Claude manda o link, você clica.

## O que vem no projeto

| Parte | O que é |
| --- | --- |
| [`skills/criar-jogos/SKILL.md`](skills/criar-jogos/SKILL.md) | As regras, o caminho e o ritmo de trabalho. O único arquivo que o Claude lê sempre |
| [`referencias/`](skills/criar-jogos/referencias) | Capítulos abertos quando a etapa chega: conceito, assets, Blender, pessoas, movimento, som, gráficos, qualidade, erros, direitos, publicação |
| [`modelos/`](skills/criar-jogos/modelos) | Prompts prontos, especificação, testes de aceite e diário de progresso |
| [`scripts/`](skills/criar-jogos/scripts) | Programas que buscam, convertem, registram licença, medem e reprovam |
| [`pagina/`](pagina) | A fonte da versão desta skill em página web |

## Estado do projeto

| Peça | Testada em | Como |
| --- | --- | --- |
| Instalador, registro de licença, pacote cifrado, fotos, som, luz | Linux, macOS, Windows | CI a cada envio |
| Comandos de instalação e conversão no Blender | macOS, Windows | máquina limpa, quando mudam e todo mês enquanto o repositório estiver ativo |
| Busca de assets (Sketchfab, Poly Haven, ambientCG) | Linux | ao vivo, na mesma agenda |
| Exportação da Unreal | em nenhum lugar com o editor de verdade | só a nossa parte, com um módulo de mentira |

## Limites conhecidos

- **O script da Unreal foi escrito para a 5.8 e esta versão não rodou no editor.** Teste com uma pasta pequena primeiro.
- **O Claude não ouve.** Ele mede volume, pico e emenda; uma pessoa precisa escutar.
- **Emulador de celular não é celular.** Fluidez, calor e memória pedem um aparelho de verdade.
- **O pacote cifrado não é cofre.** Ele evita a cópia casual. Leia a licença de cada asset antes de pôr na web.
- **O capítulo de direitos é informação geral, com foco no Brasil, conferida em 24 de dezembro de 2026.** Não é parecer de advogado, e lista as páginas que não abriram.
- **Nenhum asset vem aqui.** Cada pessoa baixa os seus, com a conta dela.

## Documentação

| Quero... | Leia |
| --- | --- |
| Instalar e fazer o primeiro jogo | [GETTING-STARTED](docs/pt-BR/GETTING-STARTED.md) |
| Consultar um script, opção ou formato | [REFERENCE](docs/pt-BR/REFERENCE.md) |
| Entender o desenho | [ARCHITECTURE](docs/pt-BR/ARCHITECTURE.md) |
| Consertar algo que falhou | [WHEN-IT-BREAKS](docs/pt-BR/WHEN-IT-BREAKS.md) |

O mapa completo está em [docs/pt-BR/INDEX.md](docs/pt-BR/INDEX.md).

## Contribuir, segurança e licença

Veja o [CONTRIBUTING.md](CONTRIBUTING.md) e o [SECURITY.md](SECURITY.md). Código e texto são [MIT](LICENSE). A cena do jogo Maré Zero, no banner e em `pagina/capa.jpg`, não é: pertence aos autores e está aqui só para ilustrar.

Claude, Unreal Engine, MetaHuman, Blender, ChatGPT e os outros nomes são dos seus donos. Este projeto é independente e não tem ligação com eles.

## Idiomas

A documentação está em [inglês](README.md) e em português do Brasil. A skill em si é em português.

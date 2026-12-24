# Conceito: da ideia ao pacote

O jogo é decidido em imagem e em texto antes de existir. Isso evita semanas de "não era isso". A pessoa usa o ChatGPT (ou outro gerador de imagem que ela já tenha) porque ele desenha bem e lembra da conversa; você constrói. Os prompts prontos estão em `modelos/prompts.md`.

## 1. Imagens de referência

Peça **oito imagens**, uma por momento que a pessoa vai viver no jogo. Não oito variações da mesma cena. Num jogo de bicicleta na serra, por exemplo: a descida, a ultrapassagem, o tombo, a visão de quem pedala, a pessoa de perto, o vale visto de cima, o detalhe da roda na lama e a chegada.

O que faz uma imagem servir de referência, e não só de inspiração:

- **Câmera que o jogo consegue repetir.** Altura, distância e lente ditas no prompt (por exemplo, "câmera a 1,65 m do chão, campo de visão de 70 graus").
- **Sem HUD, texto, logotipo ou marca real.** Marca que nasce na imagem acaba no jogo.
- **Mesma hora, mesmo clima, mesmo lugar** nas imagens da mesma cena.
- **Coisas possíveis.** Peça ruas com tamanho de rua. Imagem com perspectiva impossível vira discussão sem fim.
- **Os detalhes também.** Uma imagem de perto do chão, uma do material principal, uma da arma ou do volante. É de perto que o jogo parece barato.

Para lugar fechado, peça também a **planta baixa** com medidas. Para personagem ou objeto feito sob medida, a **folha de vistas**: frente, lado, costas e três quartos, fundo liso.

Aprovação é da pessoa. Quando ela disser "é isso", as imagens viram régua e ninguém troca sem ela pedir.

## 2. Ler as imagens de verdade

Abra uma por uma e escreva, para cada imagem:

| O que faz isto parecer foto | Está em qual imagem | Já temos | Falta |
| --- | --- | --- | --- |

As respostas boas são concretas: "o chão molhado devolve a luz do poste", "o canto da parede é escuro", "tem folha caída, fio, mancha e ferrugem", "a grama tem altura misturada". Resposta como "ótima iluminação" não ajuda ninguém. Essa tabela vira a lista de trabalho.

Depois crie **uma câmera fixa no jogo para cada imagem**, com o mesmo enquadramento. Toda foto de comparação sai dessas câmeras.

## 3. O pacote

O ChatGPT que fez as imagens escreve a especificação, porque ele já sabe o que desenhou. Sai um ZIP com esta forma:

```
MEU-JOGO/
  CLAUDE.md            instruções para o Claude: o que ler, em que ordem, o que é proibido
  ESPECIFICACAO.md     o jogo inteiro por escrito
  imagens/             01-corrida.png, 02-choque.png ...
  dados/               números do jogo em JSON (velocidades, armas, voltas, preços)
  dados/aceite.csv     a lista de testes que dizem se ficou pronto
```

Modelos preenchíveis: `modelos/CLAUDE.md`, `modelos/ESPECIFICACAO.md`, `modelos/aceite.csv`, `modelos/PROGRESSO.md`. Se a pessoa não quiser usar o ChatGPT para o texto, escreva você o pacote a partir das imagens e mostre para ela aprovar.

Regras do pacote:

- Os originais são só leitura. O projeto nasce numa **pasta irmã**, nunca dentro do pacote.
- Imagem de conceito nunca entra no jogo fingindo ser cenário.
- Quando duas informações brigam, vale nesta ordem: correção da pessoa, documento oficial, medição que dá para repetir, especificação, palpite, imagem.
- Cada teste do `aceite.csv` tem um estado: PASSOU, FALHOU, BLOQUEADO ou N/A, com a prova. Vazio quer dizer "ninguém testou".

## 4. Marcos

- **Marco A, o recorte.** Um pedaço pequeno na qualidade final: 30 por 30 metros de mapa, ou 40 segundos de pista. Com controle, câmera, som, um rival ou obstáculo e recomeço. Se o recorte não impressiona, o mapa inteiro também não vai: pare e conserte aqui.
- **Marco B, a partida.** Do menu ao resultado, com vitória, derrota, pausa, opções e tudo salvo.
- **Marco C, o acabamento.** Carga rápida, celular, casos estranhos (trocar de aba, perder a internet, controle desligado), créditos.

## 5. A conversa que gerou as imagens vira crítica

A cada rodada, mande para **a mesma conversa do ChatGPT** as fotos do jogo ao lado das referências, ou um vídeo curto, com o prompt de crítica de `modelos/prompts.md`. Peça nota por item (plantas, chão, luz, câmera, personagem, arma), não nota geral. Espere várias rodadas até a nota subir de verdade.

Crítica é opinião de outro modelo, não ordem. Confira cada ponto na foto antes de mexer: ele também se engana.

Nunca mande para lá asset licenciado, código fechado ou dado pessoal. Foto do jogo rodando costuma poder; se ela mostra asset com etiqueta NoAI, não mande.

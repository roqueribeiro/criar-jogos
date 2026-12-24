# Quando quebra

*Também em [inglês](../WHEN-IT-BREAKS.md).*

O que mais falha, e o que fazer. Erro de método, como árvore flutuando ou personagem que patina, está no [erros.md](../../skills/criar-jogos/referencias/erros.md).

## Instalando

| O que aparece | O que fazer |
| --- | --- |
| o `npx` reclama do `git` | instale o Git e abra outro terminal, ou use o ZIP |
| o `npx` traz uma versão velha | `npx --yes github:roqueribeiro/criar-jogos#main`; se continuar, `npm cache clean --force` |
| o Claude não usa a skill | digite `/criar-jogos`; se não aparecer, abra o Claude Code de novo |
| o programa está instalado e continua "faltando" | feche e abra o terminal: ele só lê o PATH novo quando abre |
| falta `numpy e Pillow` | rode a conferência dentro da pasta do jogo, onde está o `.venv` |

## Assets e Blender

| O que aparece | O que fazer |
| --- | --- |
| `sem registro` | registre o arquivo com `assets.mjs registrar`, ou tire-o de lá |
| `não pode ir solto` | mova para `fontes/licenciados` e feche o pacote |
| `mudou depois do registro` | se você mudou de propósito, registre de novo |
| o Blender diz sucesso e não há arquivo | ponha `--python-exit-code 1` antes do `-P` e procure `Traceback` |
| `REPROVADO: não achei` | o modelo mudou: veja o nome novo do logotipo e use no `--tira` |
| acervo `fora do ar ou mudou a API` | tente mais tarde e use a busca do site; a rodada mensal do CI nos avisa |

## Unreal e MetaHuman

| O que aparece | O que fazer |
| --- | --- |
| a primeira rodada demora muito | está compilando shader; deixe terminar |
| falta metade dos arquivos | leia o `log.txt` na pasta de saída: cada falha está lá |
| pasta com zero itens | confira o `JOGO_PASTAS` e se o MetaHuman Creator Core Data está instalado |

## Fotos e fluidez

| O que aparece | O que fazer |
| --- | --- |
| espera três minutos e para | o jogo nunca pôs `window.__jogo.pronto` em verdadeiro |
| `desenhou sem placa de vídeo` | as fotos valem, os tempos não; rode numa máquina com placa |
| duas fotos da mesma versão saem diferentes | o `camera()` tem que congelar tempo, clima e sorteio |
| os tempos mudam a cada rodada | feche outros navegadores, espere a máquina esfriar e use a mediana de três |

## Pedir ajuda

Abra uma [issue](https://github.com/roqueribeiro/criar-jogos/issues) com o comando, a saída inteira e o seu sistema. Deixe de fora chaves, arquivos licenciados e pastas pessoais.

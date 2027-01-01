# Qualidade: como saber se ficou bom

## O ciclo

```
fotografar  ->  olhar ao lado da referência  ->  medir  ->  três maiores diferenças  ->  corrigir  ->  fotografar
```

1. `node scripts/fotos.mjs http://localhost:5173 qa/rodada-07` tira uma foto por câmera e mede fluidez. O jogo precisa do gancho `window.__jogo` descrito no topo do script: faça isso no primeiro dia.
2. `.venv/bin/python scripts/luz.py imagens/01.png qa/rodada-07/chegada.png --folha=qa/rodada-07/lado-a-lado.jpg`.
3. **Abra cada foto.** Procure, nesta ordem: coisa flutuando, peça virada, parede vazando luz, textura esticada, borda do mapa, claridade errada, repetição visível, personagem duro.
4. Mostre para a pessoa e para a conversa do ChatGPT que fez a referência.
5. Escreva no `PROGRESSO.md`.

Câmera fixa congela tempo, clima e sorteio. Se duas fotos da mesma versão saem diferentes, conserte isso primeiro, ou nenhuma comparação vale.

Foto parada não mostra defeito de movimento. Para andar, água, fogo, câmera e troca de arma, grave vídeo de alguns segundos e olhe quadro a quadro.

## Jogar de verdade

- Um **piloto automático** que joga a partida inteira por comandos de teclado, do menu ao resultado, sem trapaça. Ele acha tela sem saída, botão que não faz nada, porta que não abre.
- Depois, casos chatos: trocar de aba e voltar, redimensionar, perder a internet, apertar tudo ao mesmo tempo, entrar com a partida começada, abrir duas vezes, segunda visita com arquivo antigo guardado.
- Física com sorteio fixo: rode duas vezes e compare a assinatura. Mudança só visual não pode mudar o resultado.

## Teste que presta

Toda correção vem com um teste que **reprova sem ela**. Para confirmar, desfaça a correção e veja o teste falhar. Teste que passa dos dois jeitos não testa nada.

Não enfraqueça teste para ele passar. Se o teste está errado, diga por quê.

## Quando várias frentes trabalham juntas

- Uma pasta de trabalho por frente (`git worktree`), um dono por arquivo grande.
- Fila para o que só pode um por vez: placa de vídeo, navegador de medição, porta do servidor.
- Uma frente só com o papel de juntar e fotografar o conjunto. Muita coisa boa separada briga quando se encontra.

## O aceite

`aceite.csv` começa vazio e termina preenchido. Regra: só escreva PASSOU com a prova ao lado (foto, vídeo, saída do teste, medida). O que não deu para testar é BLOQUEADO, com o motivo. Antes de dizer que acabou, conte quantos estão em cada estado e mostre esse número.

## Olho de fora

No fim de cada marco, peça para um agente que não participou jogar e criticar, recebendo só o endereço e as referências, sem a sua opinião. Quem fez não enxerga mais. Papéis, critérios e o pedido pronto estão em `juiz.md`.

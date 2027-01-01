# Um constrói, outro julga

Quem fez não enxerga mais. Por isso o trabalho tem papéis separados, em qualquer IA.

| Papel | Quem | Faz | Não faz |
| --- | --- | --- | --- |
| Construtor | o agente que mexe no jogo | muda, mede, fotografa, filma | não dá nota ao próprio trabalho |
| Juiz | outro agente, que recebe só as provas, a referência e os critérios | dá nota, lista defeitos | não edita |
| Juiz externo | uma segunda IA que enxerga imagem, na conversa que fez a referência | compara e dá nota | não recebe código, asset licenciado nem dado pessoal |
| Dono | a pessoa, jogando | aprova | |

Nota alta não é aprovação. Já vimos nota 8,7 e centenas de testes verdes num cenário que o dono reprovou em um minuto de jogo.

## Os critérios do jogo

Escreva antes de construir, em `REGUA.md`, e peça o ok da pessoa:

1. **Referências:** de 3 a 8 imagens ou vídeos. Diga o que cada um manda (luz, água, mão, lente) e qual desempata.
2. **O que faz parecer real**, em coisa que se vê: "o canto da parede é escuro", "há folha e mancha no chão". "Ótima iluminação" não serve.
3. **De 6 a 10 critérios.** Cinco valem sempre: realismo (ou fidelidade ao estilo), materiais, luz, movimento, leitura do jogo. Os outros vêm do gênero:
   - tiro e mundo aberto: chão e vegetação, objeto a 1 metro, rosto e corpo, efeitos, câmera;
   - corrida e voo: forma do veículo, material do veículo, painel, pista ou água, sensação de velocidade;
   - esporte e plataforma: pose, contato com o objeto, roupa, variedade entre fases;
   - mesa e casual: peça de perto, ambiente, clareza da jogada, conforto em partida longa.
4. **Vistas fixas**, sempre com uma geral **e** uma a 1 metro.
5. **Um número** para cada critério que aceita número.
6. **A meta.** Foto real vale 10; o grande jogo usado como referência vale 9,5.

Mantenha no mesmo arquivo a tabela de notas: rodada, data, nota por critério, o que mudou, o que trava.

## O que aprendemos dando notas

- **A nota mede o que se mostra.** Só foto de longe dá nota alta e esconde parede lisa.
- **Pergunte forma e material separados.** Juntos, um carro torto passa por ter pintura bonita.
- **Notas de perguntas diferentes não se comparam.** Mudou a pergunta, comece outra tabela.
- **A nota caiu? Desfaça**, e diga.
- **A nota parou por três rodadas? Troque a fonte** (modelo, captura, simulação), não o número. Ajuste fino rende cerca de 0,1 por rodada e para.
- **Pergunte o teto do caminho atual.** Se o modelo não passa de 8, remendar é desperdício.
- Até 7, falta luz e material. De 7 a 9, geometria. Acima de 9, desgaste no lugar certo e reflexo verdadeiro.
- Foto não julga movimento: mande vídeo. Nenhuma IA ouve: som é com gente.

## O pedido ao juiz

```
Estas são capturas do jogo rodando, nas mesmas câmeras das referências desta conversa.
Foto real = 10. O jogo de referência = 9,5.
Mudou nesta rodada: [lista]. Não foi feito: [lista].
Seja duro. Nota de 0 a 10 para cada critério: [critérios], uma para a vista geral e outra a 1 metro.
Depois:
1. os dez piores defeitos, do pior ao menor, com a imagem, o lugar e um conserto que dê para medir;
2. o que piorou desde a rodada anterior;
3. o que já está bom e não deve ser mexido;
4. as três mudanças que mais aproximam da meta, quanto vale cada uma e o teto do caminho atual;
5. se você publicaria assim. Não elogie por educação.
```

## O que reprova com qualquer nota

Planta ou objeto no ar, luz vazando no canto, pano pregado na parede sem suporte, peça virada, parede de caixa lisa, repetição em fileira, corpo atravessando corpo, pé escorregando, peça que aparece de repente, marca real, texto cortado, e nível gráfico baixo que tira informação do jogo.

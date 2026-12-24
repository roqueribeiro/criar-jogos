# Gráficos e desempenho

Escrito para three.js (WebGPU com queda para WebGL2). As ideias valem para qualquer engine.

## A ordem que dá mais resultado

Não comece por efeito. Nesta ordem, cada item vale mais que o seguinte:

1. **Escala e proporção certas.** Porta, degrau, altura do olho, largura da rua.
2. **Luz com direção.** Um sol ou uma fonte principal clara, luz do céu mais fraca, canto escuro. Sombra que ancora cada objeto no chão.
3. **Luz rebatida.** Assada no Blender em lugar fechado (`blender.md`); quanto céu cada ponto enxerga, em lugar aberto.
4. **Material com claridade real** (tabela em `assets.md`) e rugosidade variada: mancha, dedo, poeira, água.
5. **Quantidade de coisa pequena.** Folha, papel, fio, parafuso, mancha, rachadura. Cenário limpo é cenário falso.
6. **Reflexo** no que está molhado, polido ou de vidro.
7. **Cor final** (exposição, curva, contraste) comparada com a referência em número.
8. Só então: brilho nas fontes de luz, profundidade de campo, borrão de movimento, tudo discreto.

## Receitas

- **Grama:** tufos, não fios soltos; três distâncias (folha de verdade até 9 m, simplificada até 26 m, tapete até 58 m); pé escuro e ponta clara; altura misturada, um terço deitada; curva onde alguém pisa. Pouca saturação: grama de jogo amador é verde demais.
- **Árvore:** a raiz toca o chão em toda a volta, medida em vários pontos em torno do tronco. Árvore flutuando nunca pode acontecer.
- **Água:** cor pela profundidade, margem com espuma presa na linha, reflexo do que está em volta, e **escura onde o lugar é escuro**, como embaixo de ponte. Num mesmo quadro, um rio de verdade vai do quase preto ao claro.
- **Chuva:** o que convence é o chão. Poça com borda, reflexo borrado, gota batendo, pano e pele mais escuros.
- **Noite:** baixe a luz na origem (lua e céu), não na exposição, para poste e lanterna continuarem fortes. Dê controle de claridade nas opções.
- **Fumaça, fogo, sangue e poeira** recebem a luz do lugar. Efeito com brilho próprio acende no escuro e estraga a cena.
- **Bordas do mapa:** fechadas com morro, mata, prédio ou neblina. Ninguém pode ver o fim do mundo.

## three.js: o que já machucou

- Número de luzes constante. Apague com `intensity = 0`; ligar e desligar com `visible` recompila todos os materiais.
- Compile antes: `renderer.compileAsync` e alguns quadros desenhados de verdade antes do menu, com todos os materiais e efeitos na frente da câmera. Senão o jogo trava no primeiro tiro.
- Quem custa caro é o **número de objetos por passada**, não o de triângulos. Junte o que não se mexe por quarteirão, use instâncias no que repete. A passada de sombra do sol costuma ser a maior.
- Alvo de chamadas de desenho: até 500 no computador, menos de 150 no celular.
- Placa de vídeo comum: no máximo 16 texturas por material. Junte sombra de contato, rugosidade e metal numa só (canais R, G e B).
- Em TSL, `pow` de número negativo dá pixel preto; textura lida dentro de `If` ou laço precisa de `.level(n)`; objeto transparente dos dois lados é desenhado duas vezes.
- Duas superfícies no mesmo lugar piscam. Separe alguns milímetros.
- WebGPU exige endereço seguro: `https` ou `localhost`. Num endereço da rede local por `http`, o navegador cai para WebGL2. Então **o jogo tem que ser bonito nos dois**, e você testa os dois.
- Texturas pesadas: KTX2 (UASTC para cor e relevo de perto, ETC1S para o resto) ocupa de um quarto a um oitavo da memória de vídeo de um WebP.

## Orçamento

Escreva os tetos no começo e faça o teste reprovar quando passar. Pontos de partida:

| Medida | Computador | Celular |
| --- | --- | --- |
| quadro, p95 | 16,7 ms com WebGPU, 20 ms com WebGL2 | 33 ms |
| chamadas de desenho | 500 | 150 |
| triângulos por quadro | 3 a 7 milhões | 0,7 milhão |
| baixar até poder jogar | 30 a 95 MB | 10 a 30 MB |
| memória de vídeo | anote a sua e não deixe subir | 300 MB |

Guarde em `tetos.json` (`{"p95": 16.7, "desenhos": 500}`) e rode `fotos.mjs --tetos=tetos.json`. O teto só desce. Se subiu, alguém precisa explicar.

## Medir sem se enganar

- Máquina parada, um navegador, nada mais usando a placa. Três rodadas e a mediana.
- Olhe p95 e o pior quadro, não a média.
- Navegador sem tela pode desenhar sem placa de vídeo: o `fotos.mjs` avisa quando isso acontece. Aí o tempo não vale nada.
- Meça a primeira visita, com tudo por baixar e compilar, e a segunda.
- Mude uma coisa por vez.

## Celular

- O perfil leve é o padrão no celular, escolhido por toque e tamanho de tela, com opção de mudar.
- 720 linhas, sem grama densa, sombra simples, texturas próprias menores, resolução que baixa sozinha quando esquenta.
- Nunca baixe o pacote pesado para depois ignorar.
- Botões grandes, longe das bordas, tela que não rola nem dá zoom, som que volta depois de trocar de aba.
- Emulador serve para layout. **Fluidez, calor e memória só num aparelho de verdade.** Sem isso, escreva "não testado em celular".

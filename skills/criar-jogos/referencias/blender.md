# Blender sem janela

O Blender faz por script quase tudo que um artista técnico faria: converter, medir, reduzir, juntar, assar luz, prender em esqueleto e fotografar. Rodar sem janela deixa cada passo repetível.

```bash
blender -b --factory-startup --python-exit-code 1 -P scripts/blender_glb.py -- fontes/barco.fbx public/modelos/barco.glb --maior=6.5 --tris=25000 --textura=2048 --tira=logo --fotos=qa/barco
```

No Mac o programa fica em `/Applications/Blender.app/Contents/MacOS/Blender`; no Windows, em `C:\Program Files\Blender Foundation\Blender 5.3\blender.exe`.

**`--python-exit-code 1` é obrigatório e vem antes do `-P`.** Sem ele, o Blender termina dizendo que deu certo mesmo quando o script quebrou no meio. Guarde a saída num arquivo e procure por `Traceback` e `Error` assim mesmo.

Depois de cada conversão, **abra as fotos**. Número de triângulo certo com modelo do avesso acontece toda semana.

## Convenções

- Metros. No Blender, Z para cima e frente em -Y; o GLB sai com Y para cima sozinho.
- Um arquivo por família de objeto, com os nomes que o jogo procura. O jogo falha alto quando um nome não existe.
- Teto de triângulos por importância: herói de perto 25 a 45 mil, veículo jogável 40 a 80 mil, objeto de cenário 500 a 5 mil, repetido centenas de vezes menos de 500. São pontos de partida, confirme medindo.
- Três níveis de distância para o que se repete ou é pesado (perto, meio, longe).
- Peça que repete (cadeira, árvore, poste) é um modelo só, desenhado com instâncias.

## Reduzir sem estragar

Reduza primeiro o que ninguém vê: embaixo, dentro, atrás. Proteja a silhueta. Depois passe o detalhe da malha cheia para textura (relevo, cor e sombra de contato) e use a malha leve. Personagem com roupa: apague a pele escondida embaixo do pano; economiza e evita a pele furando a camisa.

## Luz assada (o que mais aproxima de foto em lugar fechado)

Luz de verdade rebate na parede e tinge o canto. Calcular isso por quadro é caro; calcular uma vez, no Blender, é barato para sempre:

1. Junte os objetos em poucos grupos (arquitetura, móveis, exterior). Um atlas de textura por grupo.
2. Crie um segundo mapa de textura só para a luz (`smart_project` com 62 graus, depois `average_islands_scale` e `pack_islands` com folga).
3. Asse com Cycles, tipo difuso, só luz direta e indireta, **sem a cor do material**, com 5 a 7 rebatidas e limite de brilho para não aparecer pontinho. Esconda os vidros.
4. Se o sol se mexe ou faz sombra em personagem, asse só o céu e a luz rebatida, e deixe a luz direta do sol com o jogo.
5. Densidade que funcionou: 50 pontos de luz por metro na arquitetura, 100 a 128 perto de janela e móvel. Rascunho com um quarto disso para iterar.
6. Tire o ruído com o OpenImageDenoise e guarde em 16 bits.
7. Personagem e objeto que anda não têm luz assada: espalhe **sondas** (pontos que guardam a luz de seis direções) e faça eles lerem a mais próxima. Sem isso o personagem parece colado por cima da cena.

Erros comuns: malha com as faces viradas assa preto; parede fina deixa a luz vazar; dois objetos dividindo o mesmo mapa se sujam.

## Modelar do zero

Só quando não existe asset (o veículo principal, a construção que dá nome ao jogo). Trabalhe pela folha de vistas aprovada, com medidas reais, chanfro em toda quina e textura escaneada do Poly Haven no lugar de cor lisa. Quina viva e cor lisa são a cara do 3D amador. Se em duas rodadas de foto não chegou perto da referência, volte para a busca de asset.

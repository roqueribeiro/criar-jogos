# Menus, opções e níveis gráficos

## Menus

- **O jogo é o fundo do menu**: cena viva e nítida, painel de um lado, mundo do outro.
- **Um botão forte.** Com progresso, Continuar, dizendo para onde vai. Sem progresso, Jogar.
- **Uma tela por vez**, e toda tela tem saída à vista.
- Telas de um jogo inteiro: carga com progresso de verdade e nova tentativa, início, escolha de mapa ou fase, como jogar, opções, pausa, resultado, créditos.
- **Novidade aparece dentro da escolha** (o mapa novo com selo), não na página inicial.
- A identidade vem do material do jogo: placar de madeira, painel de carro, relógio. Fonte enfeitada costuma quebrar outros idiomas.
- Antes de programar, mostre de três a nove opções numeradas **sobre uma imagem do próprio jogo**. Elas devem diferir na estrutura, não só na cor.
- Resultado diz o que foi cumprido, o que faltou e o próximo passo. Só o botão recomeça; tecla solta não.

## Como dividir as opções

Vídeo · Gráficos · Imagem · Câmera e lente · Som · Controles · Jogo · Acessibilidade · Idioma · Créditos. Jogo pequeno junta em Imagem, Som, Jogo, Controles e Créditos.

Cada linha tem nome, valor, uma frase com o que muda e **o que pesa**, e volta própria ao padrão. Mais:

- a opção tem de mudar a imagem ou o jogo; um teste confere;
- indisponível aparece **desligada com o motivo**, não some;
- ao arrastar, o painel sai da frente para a pessoa ver o efeito;
- o que só vale ao reabrir avisa e oferece o botão.

## Painel durante o jogo

Só o que muda a decisão de agora. Nada cobre personagem, mira ou alvo. No máximo dois avisos juntos. Número sempre com nome. Peça inativa perde cor, não opacidade. O painel fica na resolução cheia mesmo quando a cena baixa.

## Medidas que reprovam

Contraste menor que 4,5:1, alvo de toque menor que 44 px, texto cortado ou sobreposto em qualquer idioma. Confira em 320, 375, 768, 1024 e 1440 de largura; no celular, em 393×659, 375×553, 360×640, 844×390 e 667×375.

## Níveis gráficos

| Nível | O que costuma ligar |
| --- | --- |
| Automático | escolhe um dos outros e diz qual |
| Mínimo | sem efeitos, sombra simples ou nenhuma |
| Baixo e Médio | bordas lisas, sombra 1024 a 2048, algum brilho |
| Alto | sombra 2048, oclusão, reflexo, texturas cheias |
| Ultra | sombra 4096, raios de sol, vegetação e partículas no teto |
| Cinematográfico | o que só placa de ponta aguenta; só no computador e só por escolha |

- **Nível baixo nunca tira informação de jogo.** Se a fumaça esconde no Ultra, esconde no Mínimo.
- **Desempenho e gosto são separados.** Trocar de nível não mexe em brilho, cor, câmera nem acessibilidade.
- Mexeu num item, o nível vira Personalizado. O ajuste fica naquele aparelho.
- O automático cai depois de dois ou três segundos ruins e sobe só depois de quinze bons. Lembra o degrau que falhou.
- Antes de cair, pergunte se o limite é a placa. Se for o processador, baixar a resolução só borra. No computador, a resolução é a última a cair.
- **Nada troca de repente.** Árvore, carro e pessoa que mudam de modelo pela distância se dissolvem, com pontilhado fixo.
- O nível mais alto só guarda o que se percebe **jogando**. Meça, compare lado a lado e tire o que ninguém vê.

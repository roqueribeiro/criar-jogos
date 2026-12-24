# Prompts prontos

Troque o que está entre colchetes. Os quatro primeiros são para o ChatGPT; os dois últimos, para o Claude.

## 1. Fechar a ideia

> Quero criar um jogo: [sua ideia em uma ou duas frases]. Proponha o conceito completo em uma página: gênero, câmera, o que a pessoa faz nos primeiros 30 segundos, o que faz voltar amanhã, onde e quando se passa, duração de uma partida, aparelho principal e o que deixa ele diferente dos parecidos. Pergunte no máximo três coisas, só as que mudam o jogo, com a sua sugestão em cada uma. Não use marcas, personagens nem lugares protegidos de outros jogos.

## 2. As oito imagens

> Agora gere as imagens de referência do jogo, uma por vez, em paisagem, na maior resolução que puder. Elas vão ser a régua de qualidade de quem vai construir, então precisam parecer uma captura do jogo pronto rodando, e não um pôster.
>
> Vale para todas: mesma hora do dia ([fim de tarde]), mesmo clima ([depois da chuva]), mesmo lugar, luz realista, materiais gastos pelo uso, sujeira e detalhe no chão. Sem HUD, sem texto, sem logotipo, sem marca d'água, sem marca real. Câmera possível num jogo: [câmera a 1,65 m do chão, campo de visão de 70 graus].
>
> 1. a visão normal de quem está jogando; 2. o momento de maior ação; 3. o lugar visto de longe; 4. a visão de perto do personagem ou veículo; 5. as mãos, a arma ou o painel, bem de perto; 6. um interior ou canto escuro; 7. o chão e a parede a um metro de distância; 8. a mesma cena da primeira imagem com outra luz ([noite]).
>
> Antes de cada imagem, escreva em duas linhas a posição da câmera e de onde vem a luz. Espere eu aprovar para seguir.

Para um lugar fechado, acrescente: *"Faça também a planta baixa vista de cima, com medidas em metros, portas, janelas, escadas e a posição da câmera de cada imagem."*

Para um personagem ou objeto sob medida: *"Faça a folha de vistas: frente, lado direito, costas e três quartos, em pé, braços um pouco afastados do corpo, fundo cinza liso, luz neutra, sem sombra no chão, mesma escala nas quatro."*

## 3. O pacote para o Claude

> As imagens estão aprovadas. Monte um pacote para o Claude construir o jogo e me entregue em um ZIP:
>
> - `ESPECIFICACAO.md`: visão geral; regras da partida; controles em teclado, controle e toque; câmera com altura, distância e campo de visão; cada tela e menu; o mapa com medidas em metros; personagens e veículos; física com números; clima e luz; sons, um por um; o que cada imagem mostra e o que não pode faltar dela; orçamento de desempenho; o que fica de fora.
> - `dados/`: todos os números do jogo em JSON, com a unidade no nome do campo.
> - `dados/aceite.csv`: de 40 a 60 testes com as colunas id, area, marco, teste, como_provar, estado, prova. Teste é algo que se faz e se vê, como "segurar o acelerador por 10 s chega a 90 km/h". Deixe estado e prova vazios.
> - `CLAUDE.md`: ordem de leitura, os marcos A (um trecho curto jogável na qualidade final), B (a partida inteira) e C (acabamento), e as proibições.
> - `imagens/`: as imagens aprovadas, numeradas.
>
> Marque como hipótese tudo o que for estimativa sua. Não invente dado real de carro, arma ou lugar: se não tiver fonte, diga que é ajuste de jogo.

## 4. A crítica de cada rodada

> Estas são fotos reais do jogo rodando, ao lado das imagens que você gerou para as mesmas câmeras. Seja duro. Dê nota de 0 a 10 para cada item: composição, luz, cor, chão, plantas ou construção, personagem, objeto em primeiro plano, efeito, e leitura do jogo. Depois diga as três diferenças que mais afastam o jogo da referência, na ordem, e para cada uma o que mudar em termos que dá para medir (cor, tamanho, quantidade, posição, brilho). Diga também o que já está bom e não deve ser mexido. Não elogie por educação.

## 5. Começar a construção, no Claude

> Use a skill criar-jogos. Leia por inteiro o CLAUDE.md e o ESPECIFICACAO.md deste pacote e abra cada imagem, uma por uma. Quero que você construa esse jogo neste computador, com o máximo de realismo que ele aguentar. Comece já pela implementação, não fique só no plano. Use as imagens como régua de qualidade e não aceite solução visual inferior como definitiva. Faça primeiro o trecho jogável do marco A e depois siga pelos marcos B e C. Rode o jogo no navegador, jogue, tire fotos reais, compare com as referências, corrija as maiores diferenças e mantenha o aceite.csv em dia. Trabalhe com autonomia e me dê um endereço para eu acompanhar pelo celular. Não compre nada e não publique sem eu pedir. No fim quero o jogo rodando, o código, como executar, as licenças e a lista honesta do que faltou.

## 6. Pedir mais depois

> Compare as fotos de agora com as referências e me mostre lado a lado. Escolha as três maiores diferenças, corrija e repita, até eu mandar parar ou até a diferença ser pequena. Não mexa no que já está bom. A cada rodada, anote no PROGRESSO.md o que mudou e a prova.

> O movimento está ruim. Ache um vídeo real ou um jogo de referência com esse mesmo movimento, meça e ponha lado a lado com o nosso antes de mexer.

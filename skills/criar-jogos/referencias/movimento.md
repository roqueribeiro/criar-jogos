# Movimento

É onde o jogo mais se entrega. Boneco bonito andando duro fica pior que boneco simples andando bem.

## Regra

Movimento vem de captura ou de medição de vídeo. Quando a pessoa reclamar que "está feio", ache a referência, meça, ponha lado a lado e só então mexa. Tentar de novo no olho gasta a paciência dela.

## De onde vem

- **MoCap Online**: pacotes de jogo com transições, armas, zumbi. Pagos, com alguns grátis. A licença padrão tem teto de receita (US$ 1 milhão) e de usuários (1 milhão) e pede autorização para uso em aplicação de IA.
- **Mixamo**: grande e grátis. Bom para começar; faltam transições.
- **Rokoko**: 263 clipes grátis com uso comercial, mas o site não traz um texto de licença; trate como fechado.
- **100STYLE**, de Ian Mason: 100 jeitos de andar, em BVH, CC BY 4.0 com crédito. https://www.ianxmason.com/100style/
- Conjuntos de pesquisa costumam ser só para uso não comercial. Leia antes.

## Pôr no personagem

1. Um esqueleto só para o jogo inteiro. Personagem novo se adapta a ele, não o contrário.
2. Transfira por **rotação no mundo**, osso por osso, partindo da mesma pose. Copiar rotação local entre esqueletos diferentes torce ombro e punho.
3. Clipes de andar ficam **no lugar**; quem move o corpo é o código. Guarde no arquivo a velocidade real de cada clipe.
4. **Cadência é velocidade dividida pela passada.** É isso que impede o pé de patinar.
5. Misture andar, trotar e correr pela velocidade, com os pés em fase.
6. Pé de apoio travado no chão, com solta clara quando a perna vai para a frente. Trava que não solta faz a perna esticar.
7. Pés no chão inclinado por IK de dois ossos, com o quadril descendo junto. Sola a 5 mm do chão.
8. Transição de 150 a 250 ms; parada e virada com clipe próprio.
9. Tire dos arquivos os canais que não se mexem: menos peso, mesma animação.

## Medir

Num trecho reto a velocidade constante, com o jogo rodando:

- **escorregão do pé de apoio**, em cm por segundo. Perto de 4 já parece firme; acima de 20 o olho pega;
- **recuo do pé sobre avanço do corpo**: 1 é perfeito, de 0,72 a 1,28 passa;
- **sola enterrada ou flutuando**, em mm;
- **joelho**: não pode inverter nem travar reto no apoio.

Filme de lado, na altura do joelho, antes e depois, e olhe quadro a quadro.

## Primeira pessoa

A câmera é o corpo. O que medimos em jogos de tiro conhecidos, correndo: ciclo de 0,56 s, deslocamento lateral perto de 1,1% da altura da tela, tranco vertical de 0,3 a 0,5%, rolagem de 1,1 a 1,2 grau, com a rolagem atrasada em relação ao passo. Balanço lateral sem tranco parece barco; tranco sem rolagem parece martelo.

- O som do passo e o tranco saem do mesmo relógio.
- Câmera e mira são coisas separadas: o balanço não pode tirar o tiro do lugar.
- Dê opção de reduzir ou desligar o balanço. Muita gente enjoa.
- Olhar para baixo precisa mostrar um corpo, não um buraco.

## Veículo, câmera e peso

Direção responde rápido em baixa velocidade e pouco em alta. A câmera de fora atrasa um pouco e nunca atravessa parede. Peso aparece na suspensão, na inclinação e no tempo entre o comando e a resposta. Física roda em passo fixo, separada do desenho, para dar o mesmo resultado em qualquer computador.

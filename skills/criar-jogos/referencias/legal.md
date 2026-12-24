# Direitos, licenças e lei

Conferido em 24/12/2026, com foco no Brasil. **Isto é informação geral, não é parecer de advogado.** Jogo que vai ganhar dinheiro de verdade merece uma hora com um. Releia a licença na página oficial no dia de publicar: elas mudam.

## Em uma tela

1. Todo arquivo do jogo tem origem e licença anotadas.
2. Licenciado vai no pacote fechado e em repositório privado. Nunca em repositório público, modelo de projeto ou kit para outra pessoa.
3. Sem marca, personagem, música, rosto ou nome de ninguém sem autorização escrita.
4. Sem caixa de recompensa paga em jogo que menor pode acessar.
5. Colete o mínimo de dados. Sem conta e sem chat livre, o risco cai muito.
6. Créditos na tela para CC BY.

## Ferramentas e assets

| O quê | Pode | Não pode ou exige |
| --- | --- | --- |
| **Unreal Engine 5.9** | usar de graça no começo. Jogo que leva a engine junto paga 5% do que passar de US$ 1 milhão de receita na vida do produto | licença por pessoa ("seat") acima de US$ 10 milhões por ano, para trabalho sem royalty. Versão anterior segue o contrato dela, que tinha outros limites. https://www.unrealengine.com/eula/unreal |
| **MetaHuman** | usar em qualquer engine, sem royalty fora da Unreal, segundo a página oficial | essa página ainda não acompanhou o contrato de 10/12/2026, que nem cita MetaHuman. Projeto comercial grande: peça confirmação. https://www.metahuman.com/license |
| **Fab Standard** | jogo pago ou grátis, em qualquer engine | impedir que o jogador extraia o arquivo; nada de revenda nem repositório público. Licença Professional para quem passou de US$ 100 mil em 12 meses. https://www.fab.com/eula |
| **Sonniss GDC** | jogo comercial, sem crédito | entregar os sons soltos, pôr em kit ou SDK, treinar IA. https://sonniss.com/gdc-bundle-license/ |
| **CC0** | tudo | nada, mas anote a origem |
| **CC BY** | tudo, inclusive vender | nome do autor, link, licença e o que você mudou, visíveis no jogo. Não trancar só para impedir o uso que a licença dá |
| **NC, ND, SA** | não use | |
| **Mixamo** | jogos, segundo a Adobe | não entregue os arquivos crus. Não conseguimos abrir a página oficial na conferência; leia antes: https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html |
| **MoCap Online** | jogo com até US$ 1 milhão e 1 milhão de usuários na licença padrão | distribuir só de forma que não dê para extrair; pedir autorização para aplicação de IA. https://mocaponline.com/pages/standard-license |
| **Fontes OFL** | jogo e site | levar o texto da licença junto |

**Pôr no navegador não é proibido, mas é a parte mais delicada.** Nenhuma dessas licenças define uma técnica mínima. O pacote cifrado é a nossa leitura do que é razoável, não uma garantia.

## O que foi feito com IA

- Os termos da OpenAI, da Anthropic e do Google deixam o resultado com você. Isso é contrato, **não cria direito autoral**: no Brasil, autor é pessoa física (Lei 9.610, art. 11), e nos Estados Unidos o órgão oficial diz que material só de IA não tem proteção.
- Por isso o método usa imagem gerada como **referência**, e a arte final vem de asset e de trabalho em cima. Imagem de IA dentro do jogo pode ser publicada, mas talvez você não consiga impedir alguém de copiar.
- Não peça "no estilo de" um jogo, estúdio ou artista reconhecível, nem personagem que já existe.
- Guarde prompts, rascunhos e versões. Servem de prova do que é seu.
- **Steam** pede que você declare conteúdo de IA que vai dentro do jogo. Ferramenta de produtividade, como assistente de código, não é o foco da pergunta. Na dúvida, declare.
- Item com etiqueta **NoAI** não entra em gerador nem em treino.

## Inspirar-se sem copiar

Regra e mecânica de jogo são livres (Lei 9.610, art. 8º). Nome, logotipo, personagem, mapa, música, texto e arte dos outros, não. Mudar 30% não livra ninguém. Teste simples: mostre uma foto para alguém; se a pessoa disser o nome de outro jogo achando que é ele, mude.

- **Marca real** em carro, arma, placa, uniforme e loja: invente a sua. Modelo com licença livre no Sketchfab não dá direito sobre a marca que aparece nele.
- **Pessoa real**: autorização escrita, mesmo de amigo, para rosto, voz ou nome (Código Civil, art. 20).
- **Lugar real**: fachada e monumento na rua podem ser representados (Lei 9.610, art. 48). Interior e logotipo, não conte com isso.
- **Vídeo de outro jogo** como referência: olhe e meça, não copie quadro, som nem arquivo.

## Brasil: publicar

- **Marco Legal dos Games** (Lei 14.852/2024, regulamentada pelo Decreto 13.138/2026): não precisa de autorização do Estado para criar e explorar jogo. Aposta fica fora dessa lei e tem regra própria.
- **ECA Digital** (Lei 15.211/2025, em vigor desde 17/03/2026): vale para jogo que menor provavelmente acessa, mesmo grátis e no navegador.
  - Caixa de recompensa paga é proibida nesses jogos. Baú grátis, sem moeda comprada, não entra na definição, na nossa leitura.
  - Interação entre jogadores vem limitada por padrão, com canal de denúncia e opção de desligar.
  - Nem todo jogo precisa verificar idade. Onde a verificação é obrigatória, "tenho 18 anos" não serve.
  - Há multa por usuário cadastrado, mesmo sem faturamento.
- **Classificação indicativa** (Portaria MJSP 1.048/2025): vale para jogo grátis também. O questionário grátis do IARC só existe dentro das lojas participantes, como Google Play e Epic. Para jogo no próprio site não achamos orientação oficial clara; procure o sistema ClassInd do Ministério da Justiça.
- **LGPD**: apelido, IP e voz contam como dado pessoal. Tenha uma página curta de privacidade: o que guarda, por quê, por quanto tempo, como apagar. Dado de criança pede consentimento do responsável.
- **INPI**: registrar o nome do jogo como marca custa R$ 880 por classe, ou R$ 440 com desconto para pessoa física, MEI e empresa pequena. Pesquise o nome antes de divulgar. O código é protegido sem registro; o registro opcional custa R$ 210.

## Créditos no jogo

Tela de créditos com um item por autor: *"Barco de pesca", de Fulana, sketchfab.com/..., CC BY 4.0, malha reduzida e textura alterada.* `node scripts/assets.mjs escrever` gera o `ASSETS.md` e o `creditos.json` que essa tela lê.

## Compartilhar com outras pessoas

O método, os scripts e os prompts podem ir para todo mundo. **Os assets, não.** Cada pessoa baixa os seus, com a conta dela, aceitando os termos ela mesma.

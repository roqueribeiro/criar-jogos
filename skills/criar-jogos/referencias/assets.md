# Assets: onde achar, como baixar, como trazer

Um jogo realista é, na maior parte, asset bom escolhido com cuidado e iluminado direito. Código não salva modelo ruim.

## Ordem de busca

1. **O que a pessoa já tem.** Procure na pasta do projeto, na biblioteca do Fab dela e no que já comprou.
2. **Fab, filtro Free** (https://www.fab.com). A biblioteca inteira do Megascans voltou a ser grátis em 05/11/2026: rocha, chão, planta, casca de árvore, concreto. A cada duas semanas a Epic solta pacotes pagos de graça por tempo limitado: vale resgatar mesmo sem precisar agora.
3. **Sketchfab com download**, só CC0 e CC BY.
4. **Poly Haven e ambientCG**, tudo CC0: textura, céu (HDRI), plantas, objetos. Baixa sem conta.
5. **Compra**, só como proposta: link, preço e por que nada grátis serve. A pessoa decide.

`node scripts/buscar.mjs "wooden fishing boat"` cobre os itens 3 e 4 de uma vez e dá o link do 2. Busque em inglês e com sinônimos.

## Lista curta

Para cada item, anote três candidatos: link, autor, licença, triângulos, textura, tamanho e onde entra. Escolha pelo realismo **e** por combinar com o que já está no jogo. Dez assets do mesmo autor ficam melhores que dez obras-primas de estilos diferentes. Abra a imagem do modelo antes de pedir para baixar: nome bonito engana.

Mande a lista para a pessoa assim: *"Baixe estes quatro, no formato glTF ou FBX, e salve em fontes/. São grátis com a sua conta."*

## Fontes, uma por uma

| Fonte | Bom para | Licença | Solto no site? | Como baixar |
| --- | --- | --- | --- | --- |
| Fab (Megascans, pacotes) | natureza, prédio, kit de peças, arma, veículo | Fab Standard; alguns CC BY | não, só em pacote fechado | conta Epic, pela Unreal ou pelo site |
| MetaHuman | pessoas | licença própria da Epic | não, só em pacote fechado | dentro da Unreal |
| Sketchfab | objeto único, barco, carro, prédio | por modelo: use CC0 e CC BY | sim, com crédito no CC BY | conta grátis, botão Download, glTF |
| Poly Haven | céu, textura, planta, móvel | CC0 | sim | direto, API `api.polyhaven.com/files/<id>` |
| ambientCG | textura de superfície | CC0 | sim | direto, API v3 |
| Kenney | jogo estilizado, interface, efeito | CC0 | sim | direto |
| Quaternius | estilizado, bicho, personagem | quase tudo CC0; dois pacotes QAL | CC0 sim; QAL não | direto |
| Mixamo | animação, esqueleto automático | termos da Adobe | não deixe solto | conta Adobe pessoal |
| MoCap Online | animação de jogo, de estúdio | padrão da loja, com teto de receita e usuários | não | compra; há pacotes grátis |
| Sonniss GDC | efeito sonoro profissional | própria, sem crédito | não | direto, arquivos enormes |
| Renderpeople | gente escaneada | própria | não | alguns grátis |
| Google Fonts | letra | OFL na maioria | sim, com o texto da licença | direto |

**Fora:** qualquer coisa NC (não comercial), ND (sem derivados), SA (contamina o resto), "editorial", modelo extraído de outro jogo, e conjuntos de captura de pesquisa com CC BY-NC, como os da Bandai Namco. Modelo de carro, arma ou prédio famoso no Sketchfab pode ter licença livre do autor e ainda assim carregar a marca de terceiro: veja `legal.md`.

**Etiqueta NoAI** (Fab e Sketchfab): não entregue esse arquivo a gerador de imagem, 3D ou vídeo. Na dúvida, escolha outro.

O Poly Haven pede que programas se identifiquem com nome próprio no User-Agent: troque o do script pelo nome do jogo.

## Trazer para o jogo

1. Guarde o arquivo original em `fontes/`, fora do git, e não mexa nele.
2. Converta por script, nunca à mão, para dar para refazer: `blender_glb.py` (veja `blender.md`).
3. **Escala em metros**, base no chão, frente sempre para o mesmo lado. Uma porta tem 2,10 m; um degrau, 17 cm. Escala errada é o defeito que mais entrega jogo amador.
4. **Tire a marca de terceiro** (logotipo, placa, nome) com `--tira=`. O script reprova se não achar, para ninguém descobrir a marca depois de publicado.
5. **Relevo (normal map): meça o lado.** Existem dois padrões, OpenGL e DirectX, com o verde invertido. Trocado, tijolo vira buraco. Quando houver mapa de altura, compare os dois em vez de confiar no nome do arquivo. three.js usa OpenGL.
6. **Confira a claridade real da textura.** Muito material de jogo é escuro demais e vira mancha preta na sombra. Referência de quanto a coisa devolve de luz (média linear): folha 4 a 8%, pedra com musgo 8 a 12%, tronco morto 10%, concreto 15 a 30%. Fora disso, corrija a textura antes de culpar a luz.
7. Textura em WebP, 2048 no que fica perto, 1024 ou 512 no resto. Peso final por item no registro.
8. Registre: `node scripts/assets.mjs registrar public/modelos/barco.glb --titulo=... --autor=... --licenca=CC-BY-4.0 --origem=https://... --mudancas="malha reduzida" --fonte=fontes/barco.zip`.
9. Fotografe de perto e de longe, de dia e de noite, dentro do jogo. Procure peça virada, coisa flutuando, parede sem costas, textura esticada.

Rode `node scripts/assets.mjs verificar` no teste do projeto: arquivo sem origem reprova.

## Asset fechado: o que vai dentro do `.pak`

Fab Standard, MetaHuman, Sonniss, Mixamo, mocap comprado e gente escaneada permitem usar no jogo e proíbem entregar o arquivo. Num site, tudo o que está na pasta pública qualquer um baixa. Então:

```bash
node scripts/assets.mjs registrar fontes/licenciados/gente/ana.glb --titulo="Ana" --autor="Epic Games" --licenca=MetaHuman --origem=https://www.metahuman.com
node scripts/pacote.mjs chave .segredo/pacote.key
node scripts/pacote.mjs fechar fontes/licenciados public/pacote/licenciados.pak .segredo/pacote.key
node scripts/assets.mjs registrar public/pacote/licenciados.pak --titulo="Pacote" --autor="vários" --licenca=Pacote-Fechado --origem=fontes/licenciados
```

O que é licenciado mora em `fontes/licenciados`, e cada arquivo ali também é registrado: o `verificar` confere essa pasta, porque dentro do `.pak` ele não consegue olhar. Ponha `.segredo/` e `fontes/` no `.gitignore`.

O jogo baixa o `.pak`, abre com `crypto.subtle` (AES-GCM; o formato está comentado no script) e carrega da memória. A chave viaja com o jogo, então isto impede a cópia casual e **não é cofre** contra quem estuda o código. Fab e MoCap Online pedem que você impeça a extração e não dizem que técnica basta: leia a licença do item e, na dúvida, pergunte ao vendedor ou use outro. O repositório com esses assets é sempre **privado**.

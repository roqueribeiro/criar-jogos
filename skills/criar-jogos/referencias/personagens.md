# Personagens: Unreal, MetaHuman e os outros caminhos

## Qual caminho

| O jogo pede | Caminho | Trabalho |
| --- | --- | --- |
| Gente realista vista de perto | MetaHuman na Unreal, acabamento no Blender | dias na primeira pessoa, minutos nas seguintes |
| Gente realista de longe, ou prazo curto | modelo CC BY do Sketchfab, ou gente escaneada, com esqueleto do Mixamo | horas |
| Estilizado, desenho animado | folha de vistas do ChatGPT, malha por IA local, acabamento no Blender | um a dois dias |
| Protótipo | personagem do Mixamo ou do Quaternius | minutos |

## MetaHuman: o que é de cada um

**A pessoa faz** (conta e contrato são dela):

1. Baixa o Epic Games Launcher, entra com a conta e abre Unreal Engine, aba Library, botão **+**, escolhe a versão e clica em Install. O caminho abaixo foi feito na 5.8; a atual é a 5.9.
2. Antes de confirmar, em **Options**, marca **MetaHuman Creator Core Data**. Se já instalou: na versão instalada, seta ao lado de Launch, Options, marca e Apply.
3. Cria um projeto vazio. Em Edit, Plugins, liga **MetaHuman Creator**, **Python Editor Script Plugin** e **Editor Scripting Utilities** e reinicia.
4. Se quiser um rosto próprio, abre o MetaHuman Creator dentro da Unreal, mistura os rostos, escolhe pele e cabelo. Precisa de internet: o esqueleto automático e a textura são feitos nos servidores da Epic.

**Você faz**, sem abrir janela:

```bash
JOGO_SAIDA=/caminho/fontes/metahuman JOGO_PASTAS=MetaHumanCharacter/Optional/Grooms/GroomAssets \
UnrealEditor-Cmd "/caminho/Projeto.uproject" -ExecutePythonScript="/caminho/scripts/unreal_exporta.py" \
  -unattended -nosplash -nopause -stdout -RenderOffscreen > ue.log
```

O executável fica dentro da pasta da versão: `Engine/Binaries/Win64/UnrealEditor-Cmd.exe` no Windows; no Mac, `Engine/Binaries/Mac/UnrealEditor-Cmd` ou `UnrealEditor.app/Contents/MacOS/UnrealEditor`. Feche o editor antes: dois processos no mesmo projeto brigam. A primeira abertura demora muito, compilando shader.

Onde está cada coisa no conteúdo do MetaHuman (UE 5.8; confira na sua versão listando a pasta):

- `/MetaHumanCharacter/Optional/Grooms/GroomAssets/{Hair,Beards,Mustaches,Eyebrows}`: cabelo e pelo. Para jogo, use as malhas com `CardsMesh` no nome (LOD 0 a 3) e a textura `CardsAtlas_Attribute`: vermelho é o recorte do fio, verde a variação, azul da raiz à ponta.
- `/MetaHumanCharacter/Optional/BodyTextures` e `/MetaHumanCharacter/Textures`: pele, cílio, maquiagem.
- `/MetaHumanCharacter/Optional/Clothing`: roupa padrão e corpos de origem.

Quando o exportador de FBX quebra numa malha (acontece com roupa), duplique o asset, troque o material por um simples e exporte a cópia. Se ainda assim quebrar, leia vértices e triângulos pela GeometryScript e grave em JSON.

O editor também aceita comando ao vivo: a Unreal 5.9 já vem com o **Unreal MCP**. Ligue também o plugin **All Toolsets**, reinicie, rode `ModelContextProtocol.GenerateClientConfig ClaudeCode` na linha de comando do editor e abra o Claude Code na pasta do projeto. O plugin de skills da Epic: `/plugin install unreal-engine-skills-for-claude-code@claude-plugins-official`. É experimental e sem senha: não abra essa porta para a rede. Salve o projeto antes de mudança grande, porque nem tudo dá para desfazer.

## Do MetaHuman ao personagem de jogo (Blender)

Um MetaHuman cru tem centenas de ossos e malha pesada demais para navegador. O caminho que deu certo:

1. **Converter** cabeça e corpo guardando a ordem dos vértices. Todos os rostos e corpos têm a mesma ordem, e é isso que permite misturar.
2. **Misturar 2 ou 3 rostos** numa receita por pessoa (pesos, tom de pele, cabelo, roupa). Rosto pronto do acervo é reconhecível.
3. **Pôr na pose do mocap** girando cada osso até a direção da captura, sem esticar ninguém. O corpo mantém as próprias proporções.
4. **Passar os pesos** para o esqueleto do jogo, com mapa de nomes (`upperarm_l` vira `LeftArm`, `calf_l` vira `LeftLeg`...). Cerca de 70 ossos bastam, com mandíbula e olhos se a boca abre.
5. **Cabelo em cartões** ajustado ao novo crânio. Se a normal do fio aponta para o chão, o cabelo vira touca clara: corrija a normal, não a luz.
6. **Roupa** com espessura, dobra e costura, ajustada ao corpo e simulada por alguns quadros. Teto: 5 mil triângulos na parte de cima, 4 mil na de baixo. Apague a pele que o pano cobre.
7. **Assar** tudo num atlas de 2048: cor, relevo, sombra de contato. Dois materiais por pessoa: corpo e cabelo.
8. **Fotografar** rosto, perfil, busto, corpo, costas, pés e olhos com a luz do jogo antes de pôr na cena.

Alvo realista: 27 a 30 mil triângulos, cerca de 75 ossos, dois materiais, perto de 4 MB por personagem. Faça a receita inteira por script: refazer uma pessoa do zero leva de 1 a 5 minutos, então dá para corrigir sem medo.

### Por que a pessoa parece boneco

- **Pele morta na sombra:** falta luz rebatida. Leia a luz do lugar (sondas) e deixe a sombra da pele um pouco avermelhada.
- **Olho opaco:** falta reflexo na córnea e sombra da pálpebra.
- **Ombro caído ou erguido:** corrija a clavícula no clipe (perto de 8 graus), não na malha.
- **Mão entrando na coxa:** abra o antebraço alguns graus a partir do cotovelo.
- **Todo mundo igual:** varie altura, postura e jeito de andar, não só a roupa.
- **Mão que não segura:** volante e arma precisam de alvo para cada dedo.

## Mixamo, o atalho

Mande a malha em pose T, deixe o Mixamo prender o esqueleto, baixe o personagem uma vez **com** pele e as animações **sem** pele, a 30 quadros, com "In Place" nas de andar. Conta Adobe pessoal; conta de empresa ou escola não entra.

## Estilizado: da folha de vistas ao modelo

1. Folha de vistas no ChatGPT (frente, lado, costas, três quartos), sem personagem de terceiro.
2. Malha a partir das vistas com um modelo de IA rodando na própria máquina. O **TRELLIS**, da Microsoft, tem código e modelo com licença MIT, mas usa bibliotecas da NVIDIA com licença própria: leia a delas antes de uso comercial. O **Hunyuan3D 2**, da Tencent, dá bom resultado com várias vistas, mas a licença **não vale na União Europeia, no Reino Unido e na Coreia do Sul**, nem para usar nem para distribuir o que ele gerou, e exige autorização acima de 1 milhão de usuários por mês. Se o jogo vai para o mundo todo, isso pesa.
3. A malha sai pesada e torta. No Blender: reduzir para perto de 20 mil triângulos, refazer o mapa de textura, projetar as vistas pintadas, pôr esqueleto.
4. Rosto que mexe (olho, boca) é peça separada desde o começo.

Nunca envie malha do MetaHuman, do Fab ou de gente escaneada para gerador de fora.

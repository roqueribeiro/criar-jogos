# Som

Metade da sensação de realismo. Som sintetizado por código soa a brinquedo: use gravação.

## De onde vem

**Sonniss GameAudioGDC**: mais de 200 GB de som profissional, grátis, com uso comercial e sem crédito. Cobre quase tudo o que um jogo precisa.

- Página oficial: https://sonniss.com/gameaudiogdc/ (2015 a 2024) e https://gdc.sonniss.com/ (2026). Não houve pacote em 2025.
- Cada ano tem de 9 a 48 GB em ZIPs, e há torrent oficial. A pessoa baixa pelo navegador, porque o site barra programa. **Comece por um ano só**, o de 2024 (cerca de 24 GB), e baixe outro se faltar som.
- Cada pacote traz uma planilha com a lista dos arquivos. Procure nela antes de extrair: `engine`, `rain interior`, `footstep gravel`, `whoosh`. Extraia só o que vai usar.
- Licença: https://sonniss.com/gdc-bundle-license/ (versão 2.0, desde 27/08/2026). Proíbe entregar os sons como sons, inclusive dentro de modelo de projeto, pacote ou SDK, e proíbe treinar IA com eles. No site do jogo, vão dentro do `.pak`; no Git, só em repositório privado.

Outras fontes boas: **Kenney** (CC0, interface e impacto), **OpenGameArt** (licença por arquivo), **BigSoundBank** (licença própria, que o site descreve como parecida com CC0), **Freesound** (filtre por CC0; pede conta, e a API só é grátis para uso não comercial). Fique longe dos acervos não comerciais, como o da BBC. ZapSplat grátis exige crédito e só dá MP3.

**Música:** CC0 no OpenGameArt, ou gerada numa ferramenta com plano que dê uso comercial. Guarde o comprovante do plano na data.

## Preparar

Monte a tabela `sons.json` e rode `.venv/bin/python scripts/sons.py sons.json`. Ele corta, emenda, nivela e mede.

| Tipo | Exemplo | Formato | Alvo |
| --- | --- | --- | --- |
| cama | mar, chuva, cidade | estéreo, .m4a | -23 LUFS |
| laço | motor, vento, gerador | mono, .flac | -18 LUFS, sem estalo na volta |
| avulso | passo, tiro, batida | mono, .m4a | pico em -3 dBFS |

- Pico real nunca acima de -1,5 dBTP: acima disso estoura no celular.
- Volume por ganho fixo. Compressor deixa tudo com a mesma cara.
- Som que toca muito (passo, tiro) precisa de **4 a 8 variações**, com sorteio sem repetir a última e afinação variando uns 3%.
- `.m4a` toca em iPhone, Android e computador. Repetição sem emenda pede `.flac` ou `.wav`, porque o `.m4a` põe um silêncio curto na ponta. A cama sai em `.m4a` por causa do peso: no jogo, toque duas cópias, com a segunda entrando 1 segundo antes de a primeira acabar.
- Fuja de gravação já estourada: o script avisa.

## No jogo

- O navegador só libera som depois de um toque. Prenda o começo ao botão Jogar e trate a volta da aba.
- Tudo decodificado **antes** da primeira partida. Som criado na hora do primeiro tiro trava o jogo.
- Som no lugar: quem está à direita toca à direita, some com a distância e abafa atrás da parede.
- O som é do ambiente. Chuva por dentro do carro é outra gravação, não a mesma mais baixa.
- **Motor**: três ou quatro laços em rotações diferentes, misturados pela rotação. Um laço só, acelerado, vira mosquito.
- Mistura: o que a pessoa precisa ouvir para jogar vem primeiro. Volume geral, efeitos e música nas opções.
- Limite de vozes ao mesmo tempo (umas 32 no computador, 16 no celular), cortando a mais fraca.

## Você não ouve

Você mede volume, pico e emenda, e não sabe se o som é bom. Diga isso. Faça uma página simples com os sons finais, um botão para cada, sem mostrar qual é o candidato A ou B, e peça para a pessoa escolher de ouvido.

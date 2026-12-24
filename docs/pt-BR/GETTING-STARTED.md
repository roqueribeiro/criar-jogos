# Começar

*Também em [inglês](../GETTING-STARTED.md).*

Do zero ao primeiro trecho jogável. Você não precisa saber programar.

## 1. Instale a skill

Com Node 22 ou mais novo e Git:

```bash
npx github:roqueribeiro/criar-jogos
```

No fim ele mostra o que a sua máquina tem e o que falta. Rode de novo para atualizar; se você mudou algum arquivo, a pasta antiga fica guardada em `~/.claude/criar-jogos-copias`.

Sem terminal? Baixe o [criar-jogos.zip](https://github.com/roqueribeiro/criar-jogos/releases/latest/download/criar-jogos.zip), ligue a execução de código no claude.ai em Settings, Capabilities, e suba o ZIP em Plugins, Add. No navegador o Claude planeja e escreve, mas construir e testar um jogo pede o Claude Code no seu computador.

## 2. Escolha o modelo

```text
/model opus
/effort xhigh
/effort ultracode
```

É a combinação que deu os melhores resultados: menos rodadas até ficar bom e várias frentes andando juntas. Gasta o limite do plano bem mais rápido. Desligue o ultracode em ajuste pequeno, como a cor de uma luz. No plano Pro, antes ligue "Dynamic workflows" em `/config`. O Claude Code não entra no plano grátis.

## 3. Instale o que o jogo pede

| O jogo | Você precisa de | Disco livre |
| --- | --- | --- |
| No navegador | Node, yarn, Git, Python, ffmpeg, Blender | 30 GB |
| No navegador, com pessoas realistas | o de cima mais Epic Games Launcher e Unreal com MetaHuman | 150 GB |
| Feito na Unreal | o de cima mais Visual Studio ou Xcode | 200 GB |

Os espaços em disco são margem de segurança, não número oficial. O Claude mostra os comandos e pergunta antes de instalar. Os mesmos comandos estão no [instalacao.md](../../skills/criar-jogos/referencias/instalacao.md), e o CI os roda em Mac e Windows limpos.

## 4. Diga a ideia e aprove as imagens

Diga uma frase. O Claude propõe gênero, câmera e lugar, faz no máximo três perguntas e entrega os prompts para um gerador de imagem. Você recebe **oito imagens**, uma por momento do jogo, e aprova uma por uma. A mesma conversa escreve depois a especificação e os testes de aceite.

## 5. Baixe os assets

O Claude manda uma lista curta: três candidatos por item, com licença, peso e link. Você baixa com a sua conta e aceita os termos. Ele nunca digita senha.

## 6. Exija um trecho perfeito

O marco A é pequeno: 30 metros de mapa ou 40 segundos de pista, já jogável, na qualidade final. Ponha ao lado da imagem. Se não impressiona, fique aqui; o mapa inteiro também não impressionaria.

## 7. O jogo inteiro, e a publicação

O marco B vai do menu ao resultado. O marco C é carga, celular e créditos. Publique só quando decidir, depois de uma partida num celular de verdade e no endereço público.

Se algo falhar no caminho, veja o [WHEN-IT-BREAKS](WHEN-IT-BREAKS.md).

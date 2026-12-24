# Publicar e multiplayer

Só publique quando a pessoa pedir. Publicar é ação dela.

## Antes de subir

- `aceite.csv` contado, `assets.mjs verificar` aprovado, nenhum segredo no código (`git grep -nE "(api|secret|token|senha).{0,20}="`).
- Versão de produção testada numa pasta limpa, não a de desenvolvimento.
- Créditos, privacidade, opções de som, claridade, movimento e controles.
- Ícone, imagem de capa feita **com a cena do jogo**, título e descrição para quando o link for compartilhado.
- Celular de verdade testado, ou aviso de que o jogo pede computador.

## Onde

- **Jogo de navegador sem servidor**: qualquer hospedagem de arquivos (Cloudflare Pages, Netlify, Vercel, itch.io). Confira o limite de tamanho por arquivo antes de escolher: pacote de 100 MB não passa em todas. Ligue compressão e guarda longa para arquivos com impressão digital no nome; o `index.html` nunca fica guardado.
- **Com servidor**: um contêiner Docker numa máquina que aceite WebSocket, atrás de https. Uma rota `/health` que responde a versão no ar.
- **Loja**: Steam cobra US$ 100 por jogo. App que só embrulha o site costuma ser recusado pela Apple.

Depois de subir, abra o endereço público num navegador limpo e jogue uma partida. Se o erro só aparece lá, quase sempre é arquivo antigo guardado, endereço errado ou tipo de arquivo recusado.

## Multiplayer

- **O servidor manda.** Movimento, dano, munição, sorteio e resultado são decididos nele. O cliente prevê e desenha. Sem isso, todo mundo trapaceia.
- Colyseus para salas e estado, Rapier para física nos dois lados com a mesma versão.
- Regras do jogo num pacote comum, usado por cliente e servidor. Mudou uma mensagem, mudam os dois juntos.
- Previsão do próprio jogador, interpolação dos outros com uns 100 ms de atraso, correção suave.
- Tiro: o servidor volta no tempo o que o atirador via, com limite.
- Bots que usam as mesmas regras: o jogo funciona vazio e você testa sozinho.
- Teste com atraso, perda de pacote e gente entrando no meio. Teste com vários clientes de verdade abertos.
- Antes de trocar a versão no ar, veja se há sala aberta. Guarde a versão anterior para voltar.
- Nome de jogador: tamanho, filtro e denúncia. Chat livre só se o jogo precisar muito: traz obrigação legal.

## Divulgar

Vídeo de 30 segundos, 1920 por 1080, com imagem gravada do próprio jogo. Remotion monta por código. Cena feita com IA leva aviso de que não é o jogo.

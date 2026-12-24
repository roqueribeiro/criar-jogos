# Erros que custam dias

Leia antes de começar. São os mais comuns neste tipo de projeto.

| Erro | O que fazer |
| --- | --- |
| Demo linda numa página à parte, impossível de jogar | Construir dentro do jogo desde o primeiro dia, com planta, colisão e câmera de jogador |
| Veículo modelado por código | Buscar asset. Modelar só com folha de vistas e medida real |
| Animação de arma e corrida inventada no olho | Achar vídeo ou captura, medir, comparar lado a lado |
| Árvores flutuando em ladeira | Medir o chão em volta de todo o tronco, e um teste que reprova |
| Rio brilhando embaixo da ponte, sangue aceso à noite | Efeito lê a luz do lugar. Nada tem brilho próprio sem motivo |
| Câmera do menu atravessando parede, borda do mapa à vista | Caminho de câmera com colisão; borda fechada |
| Parede piscando | Duas faces no mesmo plano: afastar ou apagar uma |
| Jogo travando no primeiro tiro | Compilar e decodificar tudo antes de liberar o menu |
| Lento em tudo depois de acender uma luz | Número de luzes mudou e recompilou tudo |
| "Está pronto" com a primeira visita quebrada | Testar com o navegador limpo, no endereço final |
| Medida boa demais | Placa ocupada, navegador sem GPU ou máquina quente. Repetir parado |
| Blender diz sucesso e não gera nada | `--python-exit-code 1` e procurar `Traceback` no log |
| Tijolo afundado | Relevo no padrão DirectX: inverter o verde |
| Tudo escuro e chapado na sombra | Textura escura demais, não falta de lâmpada |
| Logotipo de terceiro escondido num modelo baixado | `--tira=` no importador e olhar o modelo de todos os lados |
| Asset licenciado solto na pasta pública | Pacote fechado, e teste que reprova arquivo solto |
| Celular aprovado no emulador e travando na mão | Só vale no aparelho |
| Dois agentes mexendo no mesmo arquivo | Um dono por arquivo, pastas separadas |
| Disco cheio no meio do trabalho | Cada frente apaga o que criou; conferir espaço antes de baixar pacote grande |
| Rodada de "melhorias" que piora o que estava bom | Pedir ao crítico o que **não** mexer; comparar com a rodada anterior |

## Sinais de que é hora de parar e avisar

- Três rodadas sem a foto chegar mais perto da referência: o problema é o asset ou o conceito, não o ajuste.
- A pessoa repetiu a mesma reclamação: você não entendeu. Peça um print com um círculo, ou um vídeo de exemplo.
- O recorte do marco A não impressiona: não faça o mapa inteiro.

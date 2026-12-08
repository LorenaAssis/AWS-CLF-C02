# Classes de armazenamento do Amazon S3

> Domínio 3 · Tarefa 3.6 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 20 questões do banco
> Busca: Glacier, Intelligent-Tiering, Standard-IA, One Zone-IA, Glacier Instant Retrieval, Glacier Flexible Retrieval, Glacier Deep Archive, Express One Zone, classe de armazenamento

## Em uma frase
As classes do S3 são "degraus" de armazenamento: quanto menos você acessa o dado, mais barato fica **guardar** e mais lento ou caro fica **buscar**.

## Explicando como se fosse para um amigo
Imagine sua casa. As roupas de todo dia ficam no guarda-roupa do quarto (acesso rápido, espaço caro). As de inverno ficam na caixa do armário (um pouco mais trabalho). As de festa de 15 anos atrás ficam no sótão (quase de graça, mas leva tempo para achar). O S3 funciona igual: você escolhe onde cada objeto mora conforme a frequência de uso.

O problema que resolve: não pagar preço de "dado quente" por dado que ninguém abre. Se você não escolhe, o objeto vai para o **S3 Standard**.

## Como funciona
Do mais quente/caro para o mais frio/barato:

| Classe | Acesso | Zonas (AZs) | Duração mínima | Quando usar |
|---|---|---|---|---|
| **S3 Standard** | Milissegundos | 3 ou mais | nenhuma | Uso **frequente**, padrão |
| **S3 Intelligent-Tiering** | Milissegundos (camadas frequentes) | 3 ou mais | nenhuma | Padrão de acesso **desconhecido ou que muda**; move sozinho, com pequena taxa de monitoramento |
| **S3 Standard-IA** (Infrequent Access) | Milissegundos | 3 ou mais | 30 dias | Acesso **infrequente**, mas que precisa abrir na hora |
| **S3 One Zone-IA** | Milissegundos | **1 só** | 30 dias | Infrequente e **recriável** (cópia secundária) |
| **S3 Glacier Instant Retrieval** | **Milissegundos** | 3 ou mais | 90 dias | Arquivo raro (ex.: 1x por trimestre) que, quando pedido, abre na hora |
| **S3 Glacier Flexible Retrieval** | **Minutos a horas** | 3 ou mais | 90 dias | Arquivamento, aceita esperar |
| **S3 Glacier Deep Archive** | **Horas** (cerca de 12 h ou mais) | 3 ou mais | 180 dias | Arquivamento de anos, a **mais barata** |
| **S3 Express One Zone** | Latência de **um dígito de ms**, a mais rápida | **1 só** | nenhuma | Aplicações que precisam de desempenho extremo (ex.: machine learning, análise intensiva) |

Observações:
- **IA = Infrequent Access**, não inteligência artificial. ⚠️
- Classes IA e Glacier cobram **taxa por recuperação** e têm **duração mínima de armazenamento** (apagar antes ainda cobra o mínimo).
- **One Zone** (IA e Express): se a AZ for perdida, o dado se perde. Só para o que dá para recriar.
- A Express One Zone fica fora da lógica "quente para frio": é sobre **velocidade**, não economia.

## Como escolher (macete)
1. Usa o tempo todo? **Standard**.
2. Não sabe como vai ser o acesso? **Intelligent-Tiering**.
3. Raro, mas imediato, várias AZs? **Standard-IA**. Raro, imediato e recriável? **One Zone-IA**.
4. Arquivo raro com acesso imediato? **Glacier Instant Retrieval**.
5. Arquivo que aceita esperar minutos/horas? **Glacier Flexible Retrieval**. Anos e o mais barato possível? **Deep Archive**.
6. Latência mínima, ML/análise? **Express One Zone**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "padrões de acesso desconhecidos ou que mudam", "sem gerenciar a movimentação" | Intelligent-Tiering |
| "raramente acessados, milissegundos, várias AZs" | Standard-IA |
| "raramente acessados, podem ser regenerados/recriados", "uma única AZ" | One Zone-IA |
| "arquivar por muitos anos", "aceita esperar horas", "menor custo" | Glacier Deep Archive |
| "arquivo, mas recuperação imediata" | Glacier Instant Retrieval |
| "auditores acessam 2 vezes por ano" | Glacier (arquivamento) |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Intelligent-Tiering x **Lifecycle** | Intelligent-Tiering move pelo **uso real**, sozinho. Lifecycle move por **idade/regras que você escreve** (tópico 03). |
| Standard-IA x One Zone-IA | Várias AZs x uma AZ (mais barata, recriável). |
| Glacier Instant x Flexible | Milissegundos x minutos a horas. |

## Preço e custo
Cobra-se por GB/mês (cai da Standard para a Deep Archive), mais **recuperação** nas classes frias, mais **requisições**. A Intelligent-Tiering cobra uma pequena taxa por objeto monitorado, mas não cobra recuperação. Sem valores em dólar aqui (variam por Região).

## O que o professor falou
- 🎓 **Aula 4**: "não tem como falar de S3 sem classe de armazenamento". Sem escolher, vai para **Standard**. Ordem: **esquerda (quente, cara) para direita (fria, barata)**; quanto mais à direita, mais barato, com ciclo mínimo e acesso mais lento (use a tabela de classes desta aula para a ordem exata). Intelligent-Tiering "paga um pouco a mais" para mover sozinho; à mão por regras de ciclo de vida não paga esse extra. **IA não é inteligência artificial.** Glacier Flexible e Deep Archive: minutos a horas, a Deep é a mais barata. Express One Zone fica fora da lógica de camadas.
- 🎓 **Aula 4**, pegadinha: para "acesso desconhecido" ele inclinou para Standard-IA, dizendo que a questão estava mal formulada. O padrão da prova AWS e do banco é **Intelligent-Tiering**.
- 🎓 **Aula 1**: Glacier é o "armazenamento frio", palavra-chave **arquivamento**; tem criptografia.

## Como a prova cobra
- Raro + milissegundos + várias AZs → **Standard-IA**. Distrator: One Zone-IA (uma AZ só).
- Raro + recriável + uma AZ + milissegundos → **One Zone-IA** (aparece em 2 simulados do banco).
- Conformidade por muitos anos, aceita esperar horas, menor custo → **Glacier Deep Archive**. Distrator: Instant Retrieval (mais cara).
- Acesso desconhecido ou que muda → **Intelligent-Tiering** (aparece em 2 simulados).

## Para explicar em voz alta (30 a 60 segundos)
"As classes do S3 são degraus de preço. Quanto menos eu abro o arquivo, mais barato é guardar, mas mais lento ou caro é buscar de volta. Standard é o uso diário. Se não sei como vai ser o acesso, o Intelligent-Tiering decide sozinho. Para acesso raro uso Standard-IA, ou One Zone-IA se o dado puder ser recriado. Para arquivar por anos uso o Glacier, e a Deep Archive é a mais barata e a mais lenta."

## Teste-se
**P:** Qual classe para acesso desconhecido ou imprevisível?
**R:** S3 Intelligent-Tiering.

**P:** Qual a diferença entre Standard-IA e One Zone-IA?
**R:** A One Zone-IA guarda em uma só AZ (mais barata, só para dado recriável).

**P:** Qual a classe mais barata, para arquivar por anos?
**R:** S3 Glacier Deep Archive.

**P:** Glacier Instant Retrieval serve para quê?
**R:** Arquivo raro que, quando pedido, precisa abrir em milissegundos.

**P:** Em S3 Standard-IA, "IA" significa o quê?
**R:** Infrequent Access (acesso infrequente), não inteligência artificial.

# AWS Compute Optimizer

> Domínio 3 · Apêndice A (gerenciamento e governança), com uso em Domínio 4 (custos) · Prioridade: ⭐⭐ (cai bastante) · Aparece em 9 questões do banco
> Busca: Compute Optimizer, rightsizing, redimensionamento, recomendação de instância, superdimensionada

## Em uma frase
O AWS Compute Optimizer analisa o **uso real** dos seus recursos e **recomenda o tamanho ideal** (rightsizing) para economizar sem perder desempenho.

## Explicando como se fosse para um amigo
É como o **personal de roupas**: você comprou tamanho GG, mas usa M. Ele olha como você usa e diz "pode trocar por um menor, ninguém vai notar". Do mesmo jeito, ele olha sua instância EC2 que nunca passa de 15% de CPU e sugere uma menor e mais barata. Se a instância estiver apertada, sugere uma maior.

Problema que resolve: ninguém sabe de cabeça o tamanho certo de cada servidor, então muita gente paga por máquina maior do que precisa.

## Como funciona
- Usa **métricas de uso** (CPU, memória, rede, disco) vindas do **CloudWatch** e aplica **machine learning**.
- Analisa: **instâncias EC2**, grupos do **Auto Scaling**, volumes **EBS**, funções **Lambda** e outros recursos de computação (a lista cresce; a documentação atual inclui também Aurora e RDS, NAT gateways, DynamoDB, ElastiCache, MemoryDB, DocumentDB, WorkSpaces e SageMaker).
- Classifica cada recurso: **subdimensionado**, **superdimensionado** ou **otimizado**, e mostra o ganho esperado.
- **Só recomenda:** não muda nada sozinho. Quem decide e executa é você.
- Ligado a **Domínio 4**: é uma ferramenta para **otimizar custos**.
- Para ver memória, é preciso ter o **agente do CloudWatch** coletando essa métrica `(conferir: não achei confirmação na doc oficial)`.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "recomendar tamanhos ideais para EC2, EBS e Lambda" | Compute Optimizer |
| "recomendações de redimensionamento (rightsizing) sem custo adicional" | Compute Optimizer |
| "instâncias que nunca passam de 15% de CPU" | Compute Optimizer |
| "usar menos recurso para a mesma carga" | Compute Optimizer (redimensionamento) |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Cost Explorer | Mostra **o que você gastou**. Também tem recomendações de rightsizing, mas a análise detalhada por métrica é do Compute Optimizer. |
| Trusted Advisor | Verifica a **conta** em várias áreas (custo, segurança, limites). Compute Optimizer foca em **dimensionamento**. Veja também: Domínio 2 (Trusted Advisor). |
| AWS Budgets | **Alerta** sobre limite de custo. Não dimensiona nada. |
| Auto Scaling | **Ajusta a quantidade** de instâncias conforme a demanda. Compute Optimizer ajusta o **tamanho/tipo**. |
| CloudWatch | **Coleta** as métricas; o Compute Optimizer as interpreta. |

## Preço e custo
**Sem custo adicional** na versão básica. Há recurso avançado pago (métricas de infraestrutura estendidas, que ampliam o histórico para até 3 meses). Os valores são só recomendações; a economia vem de aplicá-las.

## Segurança e responsabilidade compartilhada
O serviço lê **métricas** (não dados da aplicação). Você controla o acesso a ele (IAM) e é responsável por **validar e aplicar** a recomendação, testando o desempenho depois da troca.

## Como a prova cobra
- "Qual serviço analisa métricas de utilização e recomenda tamanhos ideais para EC2, EBS e Lambda?" → **Compute Optimizer**. O banco lista como distratores Artifact (conformidade) e Health Dashboard (eventos).
- "Qual conceito de nuvem é demonstrado ao usar o Compute Optimizer?" → **Redimensionamento (rightsizing)**.
- "Recomendações de redimensionamento para EC2 **sem custo adicional**" → no banco a resposta marcada é **Cost Explorer** (que também tem recomendações de rightsizing). Well-Architected Tool, CloudWatch e S3 analytics eram os outros distratores. ⚠️ Se as duas ferramentas aparecerem juntas, leia o que o enunciado pede.
- Pegadinha: ⚠️ Pergunta de "reduzir custos sem mudar a aplicação" com instância ociosa: a ação é **reduzir o tamanho**, não comprar Reserved.

## Para explicar em voz alta (30 a 60 segundos)
"O Compute Optimizer olha o uso real dos meus recursos, como EC2, EBS e Lambda, e diz se estão grandes demais, pequenos demais ou no ponto. Com isso eu faço rightsizing: troco para um tamanho menor e pago menos, sem perder desempenho. Ele só recomenda, quem muda sou eu. Não confundo com Budgets, que só avisa do gasto, e com Auto Scaling, que mexe na quantidade."

## Teste-se
**P:** Qual serviço recomenda o tamanho ideal para instâncias EC2?
**R:** AWS Compute Optimizer.

**P:** Que conceito ele demonstra?
**R:** Redimensionamento (rightsizing).

**P:** Ele aplica a mudança sozinho?
**R:** Não, só recomenda.

**P:** Qual a diferença entre Compute Optimizer e Auto Scaling?
**R:** Compute Optimizer sugere o tamanho; Auto Scaling ajusta a quantidade de instâncias.

**P:** Em que fonte de dados ele se baseia?
**R:** Métricas de uso, vindas do Amazon CloudWatch.

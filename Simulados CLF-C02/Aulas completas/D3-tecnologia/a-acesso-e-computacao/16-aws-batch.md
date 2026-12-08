# AWS Batch

> Domínio 3 · Tarefa 3.3 · Prioridade: ⭐⭐ (cai bastante) · Aparece em ~10 questões do banco
> Busca: AWS Batch, processamento em lote, batch, jobs, trabalhos de computação, simulações

## Em uma frase
O AWS Batch **executa trabalhos em lote** (centenas de milhares de jobs) e **provisiona e escala a computação necessária** automaticamente.

## Explicando como se fosse para um amigo
Imagine uma **lavanderia industrial**. Você entrega 10 mil peças de roupa; ninguém lava uma de cada vez à mão. A lavanderia monta uma fila, liga o número certo de máquinas, divide o trabalho e desliga tudo ao terminar. O Batch é essa lavanderia para computação: você entrega os **jobs** (tarefas) e ele decide quantas máquinas ligar, em que ordem, e desliga depois.

O problema que resolve: tarefas pesadas e repetitivas (simulações científicas, renderização, transformação de dados, análises noturnas) exigem escolher e gerenciar servidores. No Batch você só descreve o trabalho; o serviço cuida da fila, da capacidade e do agendamento.

## Como funciona
- **Job**: a unidade de trabalho (um script ou contêiner que roda e termina).
- **Job definition**: descreve como o job roda (imagem do contêiner, vCPU, memória).
- **Job queue** (fila): onde os jobs esperam, com prioridade.
- **Compute environment** (ambiente de computação): a capacidade que executa, que pode ser **EC2**, **EC2 Spot** ou **AWS Fargate**. O Batch **cria e remove** instâncias conforme o volume da fila.
- **Agendamento** automático: decide **quando e onde** cada job roda, com base nos recursos pedidos.
- Funciona com **contêineres** por baixo (rodando sobre o ECS ou o EKS, com capacidade em EC2, Fargate ou Spot).
- Combina bem com **Spot** para reduzir custo, porque jobs em lote costumam tolerar interrupção e recomeçar.
- Não é "tempo real": é para trabalho **assíncrono** e **demorado**.
- Veja também: 08-modelos-de-compra-ec2 (Spot) e 12-computacao-sem-servidor.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "processamento em lote", "tarefas em lote" | AWS Batch |
| "centenas de milhares de trabalhos de computação", "planejar, agendar e executar" | AWS Batch |
| "simulações", "transformações de dados" + o serviço gerencia o provisionamento | AWS Batch |
| "milhares de simulações simultâneas" | AWS Batch (com Spot, se tolera falha) |
| "tarefa de poucos minutos disparada por evento" | Lambda, não Batch |
| "um único processo de 5 horas por semana" | EC2 (ou Batch, se o enunciado falar em jobs em lote) |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Batch x Lambda | Lambda: curta (até 15 min), por evento. Batch: **longos e em massa**, sem limite de 15 min |
| Batch x Step Functions | Step Functions **orquestra o fluxo** entre serviços; Batch **executa** a computação em lote |
| Batch x EC2 | No EC2 **você** gerencia as máquinas. O Batch **provisiona e agenda** para você |
| Batch x SQS | SQS é fila de **mensagens**; Batch é **execução** de jobs |
| Batch x Auto Scaling | Auto Scaling ajusta instâncias por demanda de tráfego; Batch **enfileira e roda trabalhos** |
| Batch x Lightsail / Outposts | Aparecem como distratores: não executam lotes |

## Preço e custo
**Não há cobrança pelo AWS Batch em si.** Você paga pelos **recursos usados** (instâncias EC2, Spot ou Fargate) enquanto os jobs rodam. Com **Spot**, o custo pode cair bastante.

## Segurança e responsabilidade compartilhada
A AWS opera o serviço de agendamento. O cliente define as **roles do IAM** dos jobs, a imagem do contêiner, a rede (VPC) e protege os dados que os jobs leem e gravam.

## O que o professor falou
Não foi citado nas aulas 1, 2 e 4. (Na Aula 4 ele usou "processamento em lote" como exemplo de carga que combina com **Spot**: veja 08-modelos-de-compra-ec2.)

## Como a prova cobra
- Grandes volumes de tarefas em lote, o serviço gerencia o provisionamento → **AWS Batch** (distratores: Lightsail, Outposts, CloudFront).
- Planejar, agendar e executar **centenas de milhares de trabalhos de computação** → **AWS Batch** (distratores: Step Functions, Service Catalog, SQS).
- Distrator frequente do Batch em **WorkSpaces** (desktops) e em perguntas de SDK.
- Pegadinha: ⚠️ uma questão do banco com **simulações sem estado e tolerantes a falha** no Batch tem gabarito **Sob Demanda**, mas o padrão da prova é **Spot** (o gabarito do banco parece errado: para carga sem estado e tolerante a falhas a resposta tecnicamente correta é Spot). Esse gabarito já foi corrigido no seu banco de questões.

## Para explicar em voz alta (30 a 60 segundos)
"O AWS Batch é para rodar muitos trabalhos pesados em lote, como simulações e transformações de dados. Eu descrevo os jobs, ponho numa fila, e o Batch escolhe quantas máquinas ligar, agenda tudo e desliga no fim. Ele pode usar EC2, Spot ou Fargate. O Batch em si não custa nada, eu pago só a computação usada. Não é para tarefa curta por evento, que é o Lambda."

## Teste-se
**P:** Para que serve o AWS Batch?
**R:** Executar grandes volumes de jobs em lote, provisionando a computação automaticamente.

**P:** Em que capacidade o Batch pode rodar?
**R:** EC2, EC2 Spot ou Fargate.

**P:** Quanto custa o Batch?
**R:** Nada pelo serviço; paga-se pelos recursos usados.

**P:** Qual a diferença entre Batch e Lambda?
**R:** Batch lida com trabalhos longos e em massa; Lambda com execuções curtas por evento (até 15 min).

**P:** Qual modelo de compra combina bem com Batch para reduzir custo?
**R:** Spot, se os jobs toleram interrupção.

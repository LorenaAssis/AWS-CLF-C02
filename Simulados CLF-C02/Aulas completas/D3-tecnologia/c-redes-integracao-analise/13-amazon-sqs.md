# Amazon SQS (Simple Queue Service): filas

> Domínio 3 · Tarefa 3.8 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 18 questões do banco
> Busca: SQS, Simple Queue Service, fila, queue, FIFO, desacoplar, mensageria

## Em uma frase
O Amazon SQS é uma **fila de mensagens totalmente gerenciada** que guarda as mensagens enviadas por um componente até que outro componente esteja pronto para processá-las, desacoplando os dois.

## Explicando como se fosse para um amigo
Pense na **fila do caixa** de um restaurante. O garçom (produtor) deixa os pedidos num painel, e o cozinheiro (consumidor) pega um de cada vez, no ritmo dele. Se chegam 100 pedidos de uma vez, ninguém se perde: eles esperam no painel. Se o cozinheiro sair por 5 minutos, os pedidos continuam lá. O garçom não precisa esperar a cozinha para atender o próximo cliente.

O SQS é esse painel. Resolve o problema de **picos de carga** e de **componentes lentos ou fora do ar**, sem perder pedidos. Exemplo clássico da prova: o serviço de pagamento fica lento, mas **nenhum pedido pode ser perdido**.

## Como funciona
- **Modelo pull (puxar):** o consumidor **busca** as mensagens na fila. O SQS não empurra.
- **Produtor e consumidor** trabalham de forma **independente** e podem escalar separadamente.
- **Dois tipos de fila:**
  - **Standard:** vazão praticamente ilimitada; entrega **pelo menos uma vez** (pode duplicar); ordem **aproximada**.
  - **FIFO** (First In, First Out): mantém a **ordem exata** e evita duplicatas; vazão menor.
- **Retenção:** as mensagens ficam guardadas por padrão **4 dias**, configurável de **1 minuto a 14 dias**.
- **Tamanho da mensagem:** hoje **1 MiB** (1.048.576 bytes; a AWS ampliou o limite de 256 KB). A prova clássica ainda pode citar 256 KB. Acima disso, usa-se o Extended Client Library com o S3.
- **Visibility timeout:** depois que um consumidor pega a mensagem, ela fica "invisível" por um tempo; se não for apagada, volta para a fila.
- **Dead-letter queue (DLQ):** fila para onde vão as mensagens que **falharam várias vezes**, para análise.
- Totalmente **gerenciado** e **serverless**: sem servidor para cuidar, escala sozinho.
- Integra com Lambda, EC2, SNS e outros. Criptografia em repouso e em trânsito.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "fila de mensagens", "desacoplar componentes" | SQS |
| "nenhum pedido pode ser perdido se o processamento ficar lento" | SQS |
| "processar mensagens na ordem FIFO" | SQS FIFO |
| "armazenar e receber mensagens entre componentes" | SQS |
| "microsserviços desacoplados que escalam independentemente" | SQS |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Amazon SNS | SNS **empurra** para vários assinantes na hora (pub/sub); SQS **guarda** até alguém buscar |
| Amazon EventBridge | Roteia **eventos** por regras; não é fila para processar depois |
| AWS Step Functions | **Orquestra** etapas em ordem; não guarda mensagens |
| Amazon Kinesis Data Streams | Fluxo de dados **em tempo real** com vários leitores; SQS é uma tarefa por mensagem |
| Amazon MQ | Fila/tópico compatível com protocolos tradicionais (JMS, AMQP) para **migrar** sistemas antigos |

Veja também: SQS x SNS x EventBridge x Step Functions.

## Preço e custo
- **Por requisição**, por milhão de requisições, com camada gratuita mensal.
- Mensagens maiores contam como mais de uma requisição (a cobrança é por blocos de 64 KB; uma mensagem de 1 MiB conta como 16 requisições).
- Filas FIFO custam um pouco mais que as Standard.
- Não paga por fila ociosa.

## Segurança e responsabilidade compartilhada
- **AWS:** infraestrutura, durabilidade e disponibilidade.
- **Cliente:** quem pode enviar e receber (IAM e políticas da fila), criptografia (SSE) e tratamento das mensagens com falha.

## Como a prova cobra
- "Filas de mensagens totalmente gerenciadas para desacoplar os componentes" → **SQS**. ⚠️ Distratores: SNS, Step Functions, EventBridge.
- "Para desacoplar dois microsserviços de e-commerce sem perder pedido quando o pagamento fica lento" → **SQS**.
- "Enviar, armazenar e receber mensagens entre componentes e processar na ordem FIFO" → **SQS**. Distratores: Kinesis Data Streams, SNS, Step Functions.
- "Quais serviços dão uma arquitetura pouco acoplada? (duas)" → **SQS e Step Functions**.
- "Aplicações de e-commerce precisam enviar mensagens entre si" → **SQS** (o distrator é Kinesis Data Streams).

## Para explicar em voz alta (30 a 60 segundos)
"O SQS é uma fila gerenciada. Um componente deixa mensagens lá, e o outro pega quando consegue, no ritmo dele. Se um lado ficar lento ou cair, nada se perde, porque as mensagens esperam na fila. Isso desacopla as partes da aplicação. A fila Standard tem altíssima vazão; a FIFO garante a ordem. É diferente do SNS, que empurra a mensagem para vários assinantes na hora."

## Teste-se
**P:** O SQS usa modelo push ou pull?
**R:** Pull: o consumidor busca as mensagens.

**P:** Qual tipo de fila garante a ordem?
**R:** FIFO.

**P:** Quanto tempo uma mensagem fica na fila por padrão?
**R:** 4 dias (configurável de 1 minuto a 14 dias).

**P:** Para que serve a dead-letter queue?
**R:** Guardar mensagens que falharam repetidamente, para investigar.

**P:** Qual serviço entrega a mesma mensagem a vários assinantes imediatamente?
**R:** O SNS, não o SQS.

# Amazon Kinesis (Data Streams, Data Firehose) e Amazon MSK

> Domínio 3 · Tarefa 3.7 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 7 questões do banco (Kinesis 7; Kafka 2; MSK e Firehose 0 por esses nomes)
> Busca: Kinesis, Data Streams, Data Firehose, MSK, Kafka, tempo real, streaming

## Em uma frase
O **Amazon Kinesis** coleta e processa **fluxos contínuos de dados em tempo real** (cliques, sensores, logs); o **Amazon MSK** é o **Apache Kafka** gerenciado para o mesmo tipo de streaming.

## Explicando como se fosse para um amigo
Pense num **rio de dados**: cliques de milhões de usuários, leituras de sensores, logs de aplicações, caindo sem parar. Você não quer esperar acumular um lago (armazenar tudo para analisar depois); quer **medir e agir enquanto a água passa**. O Kinesis é a **estrutura de calhas e comportas** que capta esse rio e entrega os dados a quem precisa processar, no mesmo instante. Detectar uma fraude de cartão no momento da compra é um bom exemplo.

## Como funciona
**Família Amazon Kinesis**
- **Kinesis Data Streams:** captura e armazena o fluxo por um período (de 24 horas a até 365 dias; retenção acima de 24 horas tem cobrança adicional) para **vários consumidores** lerem em **tempo real**. Você escolhe a capacidade (shards) ou usa o modo sob demanda.
- **Amazon Data Firehose** (antes **Kinesis Data Firehose**): **entrega os dados automaticamente** a destinos como **S3, Redshift, OpenSearch Service** e Splunk, com **mínima configuração**, em quase tempo real. Totalmente gerenciado, sem shards.
- **Amazon Managed Service for Apache Flink** (antes **Kinesis Data Analytics**): analisa o fluxo com SQL/Flink em tempo real.
- **Kinesis Video Streams:** fluxos de **vídeo** de câmeras e dispositivos.

**Amazon MSK (Managed Streaming for Apache Kafka)**
- **Apache Kafka** gerenciado: ideal para quem **já usa Kafka** e quer migrar sem reescrever. Há também o modo **MSK Serverless** (ainda oferecido, com cobrança por cluster-hora, partição e GB).

**Casos típicos:** cliques de sites, telemetria de IoT, logs, trilhas de aplicações, análises em tempo real.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "tempo real", "streaming", "fluxo contínuo" | Kinesis |
| "cliques de usuários em um site" em tempo real | Kinesis Data Streams |
| "entregar o fluxo ao S3/Redshift automaticamente" | Data Firehose |
| "telemetria", "sensores" em volume | Kinesis |
| "Apache Kafka gerenciado" | Amazon MSK |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Amazon SQS | Fila com **uma tarefa por mensagem**; o Kinesis é **fluxo** para análise contínua com vários leitores |
| Amazon Athena | Consulta dados **parados** no S3 |
| Amazon Redshift | Data warehouse; consulta dados já carregados |
| Amazon QuickSight | Visualização |
| AWS IoT Core | **Conecta** e gerencia dispositivos; o Kinesis analisa o fluxo |
| Amazon SNS | Notificações a assinantes, sem retenção/análise de fluxo |
| Amazon MQ | Mensageria tradicional (ActiveMQ/RabbitMQ) |

## Preço e custo
- **Data Streams:** por **hora de shard** (ou por capacidade sob demanda) e por **volume de dados** inserido/lido.
- **Data Firehose:** por **GB de dados** ingeridos (e conversões).
- **MSK:** por **hora do broker** e armazenamento.
- Sem custo de entrada do banco quando você não usa.

## Segurança e responsabilidade compartilhada
- **AWS:** infraestrutura e escala.
- **Cliente:** permissões do IAM, criptografia (KMS) dos fluxos e controle de quem produz e consome.

## Como a prova cobra
- "Ingerir e processar em **tempo real** grandes volumes de **cliques** de usuários em um site" → **Kinesis**. ⚠️ Distratores: Athena, QuickSight, Redshift.
- "Executar Spark e Hadoop" → **EMR**; Kinesis é distrator. Veja Amazon EMR.
- "Aplicativos de e-commerce precisam enviar mensagens entre si" → **SQS**; **Kinesis Data Streams é distrator**.
- "Serviços sem servidor (duas)": **Fargate e S3**. O **MSK**, EC2 e EMR são distratores. ⚠️ O MSK padrão **não é serverless** (há um modo serverless separado).

## Para explicar em voz alta (30 a 60 segundos)
"O Kinesis é para dados que chegam sem parar, como cliques e sensores, e que preciso processar na hora. O Data Streams capta o fluxo para vários consumidores lerem; o Firehose entrega esse fluxo direto no S3 ou no Redshift sem eu programar; e o Flink analisa em tempo real. Se minha empresa já usa Kafka, o MSK é o Kafka gerenciado pela AWS."

## Teste-se
**P:** Palavra-chave para pensar em Kinesis?
**R:** Tempo real e streaming.

**P:** Qual a diferença entre Data Streams e Data Firehose?
**R:** O Data Streams guarda o fluxo para consumidores processarem; o Firehose entrega o fluxo a destinos como S3 e Redshift automaticamente.

**P:** O que é o MSK?
**R:** O Apache Kafka gerenciado pela AWS.

**P:** Qual o novo nome do Kinesis Data Firehose?
**R:** Amazon Data Firehose.

**P:** Kinesis ou SQS para mensagens entre dois aplicativos?
**R:** SQS.

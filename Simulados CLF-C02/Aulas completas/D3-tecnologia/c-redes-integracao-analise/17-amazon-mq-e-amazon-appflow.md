# Amazon MQ e Amazon AppFlow

> Domínio 3 · Tarefa 3.8 · Prioridade: ⭐ (eventual) · Aparece em 2 questões do banco (Amazon MQ 2; AppFlow 2)
> Busca: Amazon MQ, ActiveMQ, RabbitMQ, mensageria, AppFlow, Salesforce, SaaS

## Em uma frase
O **Amazon MQ** é um serviço de mensageria gerenciado, compatível com **Apache ActiveMQ e RabbitMQ**, para migrar sistemas antigos sem reescrevê-los; o **Amazon AppFlow** transfere dados entre aplicações **SaaS** (como Salesforce) e a AWS, sem código.

## Explicando como se fosse para um amigo
**Amazon MQ:** imagine que sua empresa tem há 15 anos um sistema que "fala" um dialeto antigo de mensageria (JMS, AMQP). Se você mudasse para o SQS, teria que reescrever o sistema para falar o novo idioma. O Amazon MQ é um **tradutor que fala o dialeto antigo**: você muda o sistema de lugar, para a nuvem, sem mexer no código.

**Amazon AppFlow:** é uma **esteira** entre os seus aplicativos de negócio (Salesforce, SAP, Slack, ServiceNow, Zendesk) e a AWS (S3, Redshift). Você configura de onde para onde os dados andam, com poucos cliques, sem programar integração.

## Como funciona
**Amazon MQ**
- **Gerenciado:** a AWS instala, atualiza e faz backup do broker (servidor de mensagens).
- Engines: **Apache ActiveMQ** e **RabbitMQ**.
- Protocolos padrão de mercado: **JMS, AMQP, MQTT, OpenWire, STOMP** e outros. Por isso é indicado quando você **precisa manter compatibilidade** com aplicações existentes.
- Alta disponibilidade com implantação em **várias AZs**.
- Para aplicações **novas**, a AWS recomenda **SQS e SNS** (mais simples, escala automática).

**Amazon AppFlow**
- Serviço **totalmente gerenciado** de integração de dados **sem código**.
- **Conectores** para muitos aplicativos SaaS e serviços AWS (a lista completa fica na página de integrações do AppFlow).
- Fluxos **sob demanda, agendados ou disparados por evento**.
- Pode **transformar**, filtrar e validar os dados no caminho.
- Dados **criptografados** em trânsito, e opcionalmente por rede privada (PrivateLink), quando o aplicativo SaaS suporta; a criptografia usa chave gerenciada pela AWS ou chave própria do KMS.
- Destinos comuns: S3, Redshift, e a própria SaaS (alguns fluxos são bidirecionais).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "integrar sistemas **legados** com serviços na nuvem", "arquitetura híbrida de mensageria" | Amazon MQ |
| "ActiveMQ", "RabbitMQ", "JMS", "AMQP" | Amazon MQ |
| "migrar sem reescrever" a mensageria | Amazon MQ |
| "integrar APIs do **Salesforce** com aplicativos de negócio de forma mais rápida" | Amazon AppFlow |
| "transferir dados de **SaaS** para o S3 sem código" | Amazon AppFlow |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Amazon SQS / SNS | Mensageria **nativa** da AWS (aplicações novas); o MQ é para **compatibilidade** |
| Amazon MSK | Apache **Kafka** gerenciado (streaming), não ActiveMQ/RabbitMQ |
| Amazon EventBridge | Roteia eventos (inclusive de SaaS) por regras; o AppFlow **copia dados** entre apps |
| AWS DMS | Migra **bancos de dados** |
| AWS Glue | **ETL** de dados para análise, com código/jobs |
| Amazon API Gateway | Publica **suas** APIs |

## Preço e custo
- **Amazon MQ:** por **hora** do broker (conforme o tamanho da instância), mais armazenamento e transferência de dados.
- **Amazon AppFlow:** por **execução de fluxo** e por volume de dados processados.

## Segurança e responsabilidade compartilhada
- **AWS:** operação e patches do broker (MQ) e do serviço (AppFlow).
- **Cliente:** acesso (IAM, redes), credenciais dos aplicativos SaaS, criptografia e quais dados mover.

## Como a prova cobra
- "Manter arquitetura híbrida, integrando sistemas desacoplados legados a serviços desacoplados na AWS. Qual mensageria?" → **Amazon MQ**. ⚠️ Distratores: SQS, SNS, Kafka.
- "Integrar APIs de um software Salesforce com aplicativos de negócio da forma mais rápida" → **Amazon AppFlow**. Distratores: EventBridge, DMS, SNS.
- ⚠️ O MQ e o AppFlow aparecem como **distratores** em questões de outros temas (texto em fala é Amazon Polly; entrega contínua é CodeDeploy). Se o enunciado não fala em legado nem SaaS, descarte-os.

## Para explicar em voz alta (30 a 60 segundos)
"O Amazon MQ é a mensageria gerenciada para quem já tem sistemas usando ActiveMQ ou RabbitMQ: migra para a nuvem sem reescrever. Para sistemas novos, uso SQS e SNS. Já o AppFlow é a ponte sem código entre aplicações SaaS, como o Salesforce, e a AWS: configuro de onde para onde os dados vão, e ele move, transforma e agenda."

## Teste-se
**P:** Quando o Amazon MQ é melhor que o SQS?
**R:** Quando você precisa manter compatibilidade com um sistema legado que usa protocolos como JMS ou AMQP.

**P:** Quais brokers o Amazon MQ suporta?
**R:** Apache ActiveMQ e RabbitMQ.

**P:** O que o AppFlow faz?
**R:** Transfere dados entre aplicações SaaS e serviços AWS, sem código.

**P:** Qual a ligação entre MQ e Kafka?
**R:** Nenhuma direta. Kafka gerenciado é o Amazon MSK.

**P:** Para uma aplicação nova, o que a AWS recomenda em vez do MQ?
**R:** SQS e SNS.

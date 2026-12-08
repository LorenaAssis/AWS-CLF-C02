# Computação sem servidor (serverless): o que é e quais serviços são serverless

> Domínio 3 · Tarefa 3.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em ~47 questões do banco que citam serverless, sem servidor ou Lambda
> Busca: serverless, sem servidor, Lambda, Fargate, Aurora Serverless, Step Functions, API Gateway, SQS, SNS, DynamoDB

## Em uma frase
Serverless significa **usar o serviço sem provisionar, configurar nem administrar servidores**: a AWS cuida da infraestrutura, escala sozinha e você paga pelo uso.

## Explicando como se fosse para um amigo
"Sem servidor" não quer dizer que **não existe** servidor: existe, mas **não é problema seu**. É a diferença entre **cozinhar em casa** (você compra o fogão, faz a manutenção, pensa no gás) e **pedir por delivery** (você só escolhe o prato e paga pelo que pediu). O fogão continua existindo, só não é seu.

O problema que resolve: com servidores você precisa decidir o tamanho, aplicar patches, escalar e pagar por capacidade ociosa. No modelo serverless você foca no **código ou nos dados** e a AWS cuida do resto.

## Como funciona
**As 4 características que a prova cobra:**
1. **Sem gerenciar servidores** (nada de provisionar, aplicar patches no SO).
2. **Escala automática**, inclusive até zero.
3. **Paga pelo que usa** (por requisição, tempo ou volume), sem pagar ocioso.
4. **Alta disponibilidade embutida** (vários data centers).

**Serviços serverless por categoria:**
| Categoria | Serviços |
|---|---|
| Computação | **AWS Lambda**, **AWS Fargate** (contêineres) |
| Armazenamento | **Amazon S3**, Amazon EFS (elástico, sem provisionar) |
| Banco de dados | **Amazon DynamoDB**, **Aurora Serverless**, Amazon Redshift Serverless |
| Integração | **Amazon SQS** (filas), **Amazon SNS** (notificações), **Amazon EventBridge**, **AWS Step Functions** (orquestração) |
| API | **Amazon API Gateway** |
| Análise | **Amazon Athena** (consultas em S3), AWS Glue, Kinesis Data Firehose |
| Outros | Amazon Cognito (login), AWS App Runner |

**Não são serverless** (você gerencia algo): **EC2**, **Amazon EKS** (com nós EC2), **AWS Outposts**, RDS tradicional (instância que você dimensiona), Lightsail, Beanstalk (cria EC2 por baixo).

- Observação: Lightsail e Beanstalk simplificam, mas **não** são serverless.
- Veja também: 11-aws-lambda, 13-conteineres (Fargate).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "sem provisionar nem gerenciar servidores", "serverless" | Lambda (código) ou Fargate (contêineres) |
| "orquestrar fluxo de vários passos serverless" | AWS Step Functions |
| "criar APIs que acionam funções" | API Gateway + Lambda |
| "fila para desacoplar" / "notificação" | SQS / SNS |
| "banco NoSQL sem servidor" | DynamoDB |
| "banco relacional com escala automática e pagamento por uso" | Aurora Serverless |
| "consultar dados no S3 sem infraestrutura" | Athena |
| "projetar visualmente aplicativos sem servidor" | AWS Application Composer |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Serverless x gerenciado | **Gerenciado** (RDS): a AWS cuida do software, mas você escolhe o tamanho da instância. **Serverless**: nem a instância você define |
| Lambda x Fargate | Ambos serverless. Lambda = funções; Fargate = contêineres rodando continuamente |
| Fargate x EKS | Fargate é a **capacidade** sem servidor. EKS é o **orquestrador Kubernetes** (pode rodar sobre Fargate ou EC2) |
| Serverless x PaaS (Beanstalk) | Beanstalk cria EC2 e você pode ver as instâncias. Serverless não expõe servidor algum |
| Redshift x Redshift Serverless | Só a versão **Serverless** dispensa gerenciar a infraestrutura do data warehouse |

## Preço e custo
Modelo **pague pelo uso**: Lambda por requisição e duração, S3 por armazenamento e requisições, DynamoDB sob demanda por leitura e gravação, SQS por mensagens, Fargate por vCPU e memória por tempo. Sem capacidade ociosa para pagar. Em carga **constante e muito alta**, servidores dedicados podem sair mais baratos (depende do caso).

## Segurança e responsabilidade compartilhada
Quanto mais serverless, **mais a AWS assume**: hardware, SO, runtime, patches e escalabilidade. O **cliente** continua responsável por **código, permissões IAM, dados, criptografia e configuração de acesso**. Nunca "tudo é da AWS".

## O que o professor falou
🎓 **Aula 1:** definiu **Lambda** como "computação sem servidor: executa código sem administrar servidores". Também citou **Fargate** entre os que "podem cair". Ligou o conceito ao pilar **Eficiência de performance**: "usar **arquitetura serverless**" é princípio de design.

## Como a prova cobra
- Quais serviços **não têm servidor**? (escolha dois) → **Lambda e Fargate** (EC2, Outposts e EKS são distratores).
- Data warehouse **sem gerenciar infraestrutura** → **Amazon Redshift Serverless** (distratores: RDS, Aurora, Lambda).
- Quais deixam o cliente sem gerenciar o provisionamento detalhado? → **Lambda e Beanstalk**.
- No Well-Architected, **"usar tecnologias serverless"** é princípio de **Eficiência de performance** (não de Segurança).
- Pegadinha: ⚠️ "Refactor, redesenhando a aplicação como serverless" **move** a aplicação para a AWS; não confunda com retire e retain.

## Para explicar em voz alta (30 a 60 segundos)
"Serverless é usar um serviço sem cuidar de servidor: a AWS provisiona, aplica patch e escala, e eu pago pelo que uso. Servidor existe, só não é problema meu. Os principais: Lambda para código, Fargate para contêineres, S3 e DynamoDB para dados, SQS e SNS para mensagens, API Gateway para APIs, Step Functions para orquestrar e Aurora Serverless para banco. EC2 não é serverless, porque eu preciso gerenciar a instância. O que continua meu é o código, as permissões e os dados."

## Teste-se
**P:** Serverless significa que não há servidor?
**R:** Não, há servidor, mas a AWS o gerencia; o cliente não provisiona nem administra.

**P:** Cite dois serviços de computação serverless.
**R:** AWS Lambda e AWS Fargate.

**P:** EC2 é serverless?
**R:** Não, o cliente gerencia a instância e o sistema operacional.

**P:** O que o cliente ainda é responsável por em serverless?
**R:** Código, permissões IAM, dados e configuração de acesso.

**P:** Qual serviço orquestra vários passos serverless em um fluxo?
**R:** AWS Step Functions.

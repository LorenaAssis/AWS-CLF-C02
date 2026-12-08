# Amazon EMR

> Domínio 3 · Tarefa 3.7 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 5 questões do banco
> Busca: EMR, Elastic MapReduce, Hadoop, Spark, big data, cluster

## Em uma frase
O Amazon EMR é um serviço gerenciado para executar **frameworks de big data**, como **Apache Spark e Hadoop**, em clusters que processam volumes enormes de dados.

## Explicando como se fosse para um amigo
Imagine que você precisa contar os grãos de arroz de mil sacos. Sozinho, levaria meses. Então contrata **100 ajudantes**, cada um conta um pedaço, e você soma. Esses frameworks (Hadoop, Spark) fazem isso com dados: dividem o trabalho entre muitos computadores. O problema é **montar e administrar essa equipe de computadores**, com instalação e configuração complexas. O EMR faz isso por você: **sobe o cluster, instala os frameworks, escala e desliga**, e você só manda o trabalho.

O nome vem de **Elastic MapReduce** (o modelo de dividir e juntar os resultados).

## Como funciona
- **Cluster gerenciado** de instâncias EC2 com os frameworks já instalados: **Apache Spark, Hadoop, Hive, Presto, HBase, Flink** e outros.
- **Três formas de uso:**
  - **EMR em instâncias EC2** (cluster clássico, mais controle).
  - **EMR on EKS** (roda em Kubernetes).
  - **EMR Serverless** (sem gerenciar cluster).
- **Dados no S3:** o armazenamento costuma ficar no **Amazon S3**, separado da computação; o cluster pode ser **temporário**: sobe, processa e é desligado, pagando só pelo tempo de uso.
- **Elástico:** aumenta e diminui o número de nós, e pode usar **instâncias Spot** para reduzir custo.
- **Casos de uso:** processamento de grandes volumes (ETL pesado), análise de logs, machine learning em escala, análise genômica, indexação.
- **Mais controle e mais administração** que o Glue ou o Athena.
- Integra com o Glue Data Catalog, S3, DynamoDB e outros.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "Apache Spark", "Hadoop", "big data" | EMR |
| "processar grandes volumes de dados com frameworks open source" | EMR |
| "cluster", "Hive", "Presto", "HBase" | EMR |
| "processamento em escala de petabytes" com controle do ambiente | EMR |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| AWS Glue | ETL **serverless**, sem cluster; EMR dá **controle** do cluster e dos frameworks |
| Amazon Athena | Consulta SQL pontual no S3, serverless |
| Amazon Redshift | **Data warehouse** SQL |
| Amazon Kinesis | **Fluxo** em tempo real |
| Amazon SageMaker | **Machine learning** (preparar, treinar, implantar modelos) |
| Amazon OpenSearch Service | Busca e análise de logs |
| AWS Batch | Trabalhos em lote de computação genérica |

Veja também: Como escolher o serviço de análise de dados.

## Preço e custo
- Paga-se **pelas instâncias EC2** do cluster (por segundo, mínimo de 1 minuto) **mais uma taxa do EMR** por instância (cobrança por segundo, com mínimo de 1 minuto).
- **Armazenamento** (S3/EBS) à parte.
- Economize com **clusters transitórios**, **Spot** e **Savings Plans**.
- No EMR Serverless, paga-se pelos recursos usados durante o trabalho.

## Segurança e responsabilidade compartilhada
- **AWS:** provisionamento e a infraestrutura gerenciada.
- **Cliente:** o que roda no cluster, as permissões (IAM), a criptografia, a rede (VPC), e o ajuste dos frameworks. É parecido com EC2 em termos de responsabilidade, com mais gestão do cliente que serviços serverless.

## Como a prova cobra
- "Executar frameworks como **Apache Spark e Hadoop** para processar grandes volumes de dados" → **EMR**. ⚠️ Distratores: Kinesis, OpenSearch, QuickSight.
- "Cientista de dados prepara, treina e implanta modelos de ML" → **SageMaker**; EMR é distrator.
- "Servidor de arquivos Windows gerenciado" → FSx; "banco PostgreSQL OLTP" → RDS. EMR aparece como distrator nos dois.
- "Serviços **sem servidor** (duas)": o **EMR (clássico) não é**; o Fargate e o S3 são.

## Para explicar em voz alta (30 a 60 segundos)
"O EMR é a forma gerenciada de rodar Spark, Hadoop e outros frameworks de big data na AWS. Em vez de montar eu mesma um cluster de máquinas, o EMR sobe, configura e escala tudo. Os dados costumam ficar no S3, e o cluster pode ser desligado depois do trabalho para eu pagar só pelo uso. Se eu quiser algo mais simples e sem servidor, uso Glue ou Athena."

## Teste-se
**P:** Quais frameworks o EMR roda?
**R:** Apache Spark, Hadoop, Hive, Presto, HBase, entre outros.

**P:** O que o nome EMR significa?
**R:** Elastic MapReduce.

**P:** Onde ficam os dados normalmente?
**R:** No Amazon S3, separado do cluster.

**P:** Como economizar com o EMR?
**R:** Clusters temporários, instâncias Spot e Savings Plans.

**P:** EMR ou Glue para ETL sem gerenciar servidor?
**R:** Glue.

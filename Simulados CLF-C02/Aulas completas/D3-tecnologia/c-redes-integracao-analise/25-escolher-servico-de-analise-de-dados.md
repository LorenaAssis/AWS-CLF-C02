# Como escolher o serviço de análise de dados: Athena x Redshift x EMR x Glue x Kinesis x QuickSight

> Domínio 3 · Tarefa 3.7 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 30 questões do banco (termo Redshift; Athena em 16, QuickSight em 15)
> Busca: Athena, Redshift, EMR, Glue, Kinesis, QuickSight, OpenSearch, análise de dados, data warehouse

## Em uma frase
Análise de dados é uma **linha de montagem**: **coletar** (Kinesis), **preparar** (Glue), **guardar** (S3, Redshift), **consultar** (Athena, Redshift), **processar** em escala (EMR) e **mostrar** (QuickSight); a questão pergunta em qual etapa você está.

## Explicando como se fosse para um amigo
Pense em uma **cozinha de restaurante**:
- **Kinesis:** a **esteira de entrada** que recebe os ingredientes enquanto chegam.
- **Glue:** o **ajudante que limpa e organiza** os ingredientes.
- **S3 / Redshift:** a **despensa** (o S3 é o depósito amplo e barato; o Redshift é a despensa organizada para consultas rápidas e pesadas).
- **Athena:** o **cozinheiro rápido** que prepara um prato pontual direto da despensa, sem montar estrutura.
- **EMR:** a **cozinha industrial** com muitos fogões (Spark e Hadoop) para volumes gigantes.
- **QuickSight:** o **cardápio bonito** (o painel) que mostra o resultado para o cliente.
- **OpenSearch:** a busca no livro de **registros** (logs).

## Como funciona (resumo de cada um)
- **Athena:** SQL direto no S3, serverless, paga por TB escaneado. Veja Amazon Athena.
- **Amazon Redshift:** **data warehouse** na nuvem, em colunas, para análises complexas e frequentes de grandes volumes (da ordem de petabytes); precisa **carregar** os dados. Tem versão serverless.
- **Amazon EMR:** clusters Spark/Hadoop. Veja Amazon EMR.
- **AWS Glue:** ETL e catálogo, serverless. Veja AWS Glue e AWS Lake Formation.
- **Amazon Kinesis:** fluxos em tempo real. Veja Amazon Kinesis e Amazon MSK.
- **Amazon QuickSight:** BI e painéis. Veja Amazon QuickSight.
- **Amazon OpenSearch Service:** busca e logs. Veja Amazon OpenSearch Service.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "SQL direto no S3", "sem servidor", "consulta ocasional" | **Athena** |
| "data warehouse", "análises complexas", "consultas frequentes e pesadas", "petabytes" | **Redshift** |
| "Spark", "Hadoop", "big data" com cluster | **EMR** |
| "ETL", "catálogo de dados", "descobrir esquema" | **Glue** |
| "tempo real", "streaming", "cliques, sensores" | **Kinesis** |
| "dashboard", "BI", "relatório interativo" | **QuickSight** |
| "busca de texto", "análise de logs" | **OpenSearch** |
| "preparar, treinar e implantar modelos de ML" | SageMaker (não é análise) |

## Não confunda com (matriz de decisão)
| Serviço | Papel | Servidor? | Cobra por |
|---|---|---|---|
| Athena | Consultar dados no S3 | Serverless | TB escaneado |
| Redshift | Armazenar e consultar (warehouse) | Cluster (ou serverless) | Hora de nó (ou capacidade) |
| EMR | Processar em larga escala | Cluster (ou serverless) | Instâncias por segundo |
| Glue | Preparar (ETL) e catalogar | Serverless | Tempo de execução (DPU) |
| Kinesis | Coletar fluxo em tempo real | Gerenciado | Shard-hora / GB |
| QuickSight | Visualizar | Serverless | Por usuário / sessão |

**Duelos clássicos:**
- **Athena x Redshift:** consulta **ocasional** em 5 TB no S3 = Athena. Consulta **constante** e complexa = Redshift.
- **Glue x EMR:** ETL sem gerenciar nada = Glue. Controle do cluster e dos frameworks = EMR.
- **Athena x QuickSight:** consultar = Athena. Mostrar em painéis = QuickSight.
- **Kinesis x SQS:** análise de fluxo contínuo = Kinesis. Fila de tarefas entre componentes = SQS.

## Preço e custo
Cada serviço tem modelo próprio (veja a tabela acima). Regra geral para a prova: **serverless e sob demanda** (Athena, Glue, QuickSight) para uso **esporádico**; **cluster ou warehouse** (Redshift, EMR) quando o volume e a frequência justificam capacidade dedicada.

## Segurança e responsabilidade compartilhada
Em todos: a AWS cuida da infraestrutura; o cliente cuida de **permissões (IAM, Lake Formation), criptografia (KMS) e do que fica acessível**. Quanto mais controle o serviço dá (EMR, Redshift em cluster), maior a parcela do cliente.

## O que o professor falou
🎓 **Aula 1:** Athena e Glue entre os serviços que "podem cair" (o Glue "já caiu"); Redshift entre os bancos que "podem cair" (data warehouse). Os demais não foram tratados.

## Como a prova cobra
- "5 TB no S3, consultas ocasionais" → **Athena** (distratores: Redshift, Kinesis, RDS).
- "Cliques em tempo real" → **Kinesis** (Athena, QuickSight, Redshift).
- "Spark e Hadoop" → **EMR** (Kinesis, OpenSearch, QuickSight).
- "Painéis de BI" → **QuickSight**. "ETL" → **Glue**. "SQL no S3 sem servidor" → **Athena**.
- ⚠️ A pegadinha comum é "análise" levando ao **Redshift** por reflexo; palavras como **ocasional, sem servidor, direto no S3** apontam para o **Athena**.

## Para explicar em voz alta (30 a 60 segundos)
"Penso em análise de dados como uma linha de montagem. O Kinesis capta o que chega em tempo real, o Glue limpa e cataloga, os dados ficam no S3 ou no Redshift, o Athena consulta pontualmente no S3, o EMR processa volumes enormes com Spark e Hadoop, e o QuickSight mostra tudo em painéis. Para decidir, olho a palavra-chave do enunciado: tempo real, ETL, SQL no S3, warehouse, cluster ou dashboard."

## Teste-se
**P:** Consultas ocasionais em dados no S3, sem servidor. Qual serviço?
**R:** Athena.

**P:** Data warehouse para consultas complexas e constantes?
**R:** Redshift.

**P:** Spark e Hadoop?
**R:** EMR.

**P:** Qual serviço faz ETL e mantém o catálogo?
**R:** Glue.

**P:** Qual mostra painéis de BI?
**R:** QuickSight.

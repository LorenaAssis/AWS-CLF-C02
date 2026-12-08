# Como escolher o banco de dados: árvore de decisão com todos os serviços

> Domínio 3 · Tarefa 3.4 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 55 questões do banco
> Busca: banco de dados, RDS, Aurora, DynamoDB, ElastiCache, Redshift, Neptune, DocumentDB, Timestream, Keyspaces, QLDB, MemoryDB

## Em uma frase
Escolher o banco é descobrir **o formato do dado e como ele será acessado**: cada palavra-chave do enunciado aponta para um serviço.

## Explicando como se fosse para um amigo
É como escolher onde guardar coisas em casa: **estante com divisórias** (relacional), **gavetas etiquetadas** (chave-valor), **pasta de documentos** (documento), **mural de fotos com fios ligando as pessoas** (grafo), **agenda por data** (série temporal), **a mesa de trabalho** (cache em memória) e **o arquivo do escritório de contabilidade** (data warehouse). Antes de comprar o móvel, pergunte: o que vou guardar e como vou procurar depois?

## Como funciona: a árvore de decisão
Siga as perguntas em ordem:

1. **Os dados têm relações e preciso de SQL e transações?**
   - Sim, quero o motor **MySQL/PostgreSQL com o máximo de desempenho** e alta disponibilidade → **Amazon Aurora**.
   - Sim, motor padrão (SQL Server, Oracle, MariaDB, MySQL, PostgreSQL) → **Amazon RDS**.
2. **Preciso de velocidade constante por chave em qualquer escala, sem servidor?** → **Amazon DynamoDB** (+ **DAX** para microssegundos; tabelas globais para multi-Região).
3. **É só para acelerar leituras repetidas na RAM?** → **Amazon ElastiCache** (Redis ou Memcached). Banco em memória durável compatível com Redis → **MemoryDB**.
4. **É para analisar grandes volumes de histórico (BI, petabytes)?** → **Amazon Redshift** (data warehouse). Consultar direto no S3 → **Athena**.
5. **O importante são as relações (amigos, fraude, recomendação)?** → **Amazon Neptune** (grafo).
6. **São documentos JSON e a aplicação usa MongoDB?** → **Amazon DocumentDB**.
7. **A aplicação usa Cassandra?** → **Amazon Keyspaces**.
8. **Dados com carimbo de tempo (IoT, telemetria, métricas)?** → **Amazon Timestream**.
9. **Registro imutável e verificável?** → **Amazon QLDB** (encerrado em 31/07/2025).
10. **Vou migrar de um banco existente?** → **AWS DMS** (dados) e **SCT** (esquema).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "relacional gerenciado, MySQL/PostgreSQL, alta disponibilidade, cresce sozinho" | Aurora |
| "relacional, **R de relacional**, SQL Server/Oracle gerenciado, failover Multi-AZ" | RDS |
| "NoSQL, chave-valor, milissegundos em qualquer escala" | DynamoDB |
| "cache em memória, Redis, microssegundos, aliviar o banco" | ElastiCache |
| "data warehouse, petabytes, consultas analíticas" | Redshift |
| "grafo, relacionamentos, fraude, rede social" | Neptune |
| "MongoDB, documentos" | DocumentDB |
| "Cassandra" | Keyspaces |
| "série temporal, trilhões de eventos" | Timestream |
| "migrar banco com mínimo de inatividade" | DMS |
| "converter esquema para outro motor" | SCT |

## Não confunda com (as pegadinhas que mais caem)
| Par | Diferença que decide |
|---|---|
| **RDS** x **Aurora** | Motores comuns x o relacional da AWS, mais rápido, 6 cópias em 3 AZs. |
| **RDS** x **Redshift** | Transações do dia a dia x análise do histórico. |
| **DynamoDB** x **Aurora** | NoSQL x relacional. |
| **ElastiCache** x **DAX** x **CloudFront** | Cache de qualquer banco x só do DynamoDB x conteúdo na borda. |
| **Neptune** x **DocumentDB** | Relações x documentos. |
| **Multi-AZ** x **Réplica de leitura** | Disponibilidade x leitura. |
| **DMS** x **DataSync** | Banco x arquivos. |
| **Banco no EC2** x **gerenciado** | Controle e trabalho x conveniência. |

## Preço e custo
- **RDS e Aurora**: horas da instância (ou capacidade serverless no Aurora), armazenamento, backup e I/O.
- **DynamoDB**: por requisição (sob demanda) ou capacidade provisionada.
- **ElastiCache**: horas dos nós. **Redshift**: horas dos nós ou capacidade serverless.
- Instâncias **Reservadas** valem para RDS, ElastiCache e Redshift quando o uso é constante.
- Menor custo de operação: serviço **gerenciado/serverless**.

## Segurança e responsabilidade compartilhada
Em todos os gerenciados: **AWS** = infraestrutura, SO e patches do motor (conforme o serviço). **Cliente** = IAM e permissões, grupos de segurança, criptografia, modelagem e consultas. Veja tópico 21.

## O que o professor falou
- 🎓 **Aula 1**: categorias de alta probabilidade: **RDS** (relacional, gerenciado), **DynamoDB** (NoSQL chave-valor) e **Aurora** (relacional AWS, MySQL e PostgreSQL, "5x", "cai muito"). Outros bancos (**Redshift**, **DocumentDB**, **Timestream**) "podem cair", mas o foco é nos core. Serviços de migração (DMS, DataSync) "já caíram".

## Como a prova cobra
- Relacional compatível com MySQL/PostgreSQL → **Aurora**; NoSQL → **DynamoDB**; cache → **ElastiCache**; warehouse → **Redshift**; grafo → **Neptune**; MongoDB → **DocumentDB**; série temporal → **Timestream**.
- Cada questão traz 3 distratores de outras categorias: leia a **pista de formato** (relações, documento, chave, tempo, memória, análise).
- Distrator típico: Redshift ou ElastiCache como opções "bonitas" em perguntas de banco transacional.
- Site simples com servidor, banco e IP estático a custo previsível → **Lightsail** (não é nenhum desses).

## Para explicar em voz alta (30 a 60 segundos)
"Eu escolho o banco pela forma do dado. Se é relacional, com SQL e transações, uso RDS, ou Aurora quando quero o relacional da AWS, mais rápido. Se é chave-valor com escala enorme, DynamoDB. Se quero acelerar leituras, ElastiCache. Para análise de histórico em petabytes, Redshift. Para relações, como fraude, Neptune. Para MongoDB, DocumentDB. Para dados por tempo, Timestream. E se vou migrar, DMS para os dados e SCT para converter o esquema."

## Teste-se
**P:** Relacional compatível com MySQL e PostgreSQL, com alto desempenho?
**R:** Amazon Aurora.

**P:** NoSQL chave-valor, serverless, milissegundos?
**R:** Amazon DynamoDB.

**P:** Data warehouse em petabytes?
**R:** Amazon Redshift.

**P:** Fraude por relacionamentos entre pessoas e transações?
**R:** Amazon Neptune.

**P:** Cache em memória em microssegundos?
**R:** Amazon ElastiCache.

# Amazon Redshift

> Domínio 3 · Tarefa 3.4 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 30 questões do banco
> Busca: Amazon Redshift, Redshift Serverless, data warehouse, petabytes, análise, colunar, OLAP, Spectrum

## Em uma frase
O Amazon Redshift é o **data warehouse** gerenciado da AWS: um banco colunar feito para **análises complexas (SQL) sobre grandes volumes de dados históricos**, até petabytes.

## Explicando como se fosse para um amigo
O RDS é o **caixa do supermercado**: atende uma venda por vez, rápido, o dia todo. O Redshift é o **departamento de inteligência** que, no fim do ano, olha as vendas de dez anos de todas as lojas e responde "qual produto vendeu mais em qual região no inverno?". Perguntas enormes, que varrem muita informação, mas poucas por vez.

O problema que resolve: **analisar enormes volumes de dados** sem derrubar o banco transacional do dia a dia e sem montar um data warehouse físico caríssimo.

## Como funciona
- **Data warehouse** para **OLAP** (análise), não para OLTP (transações do dia a dia).
- Armazenamento **colunar** + processamento **massivamente paralelo (MPP)**: leem só as colunas necessárias e dividem o trabalho em vários nós. Resultado: consultas muito rápidas em dados enormes.
- Usa **SQL padrão**, integra com ferramentas de BI (**Amazon QuickSight**, Tableau).
- Escala até **petabytes**. Compressão automática.
- **Redshift Spectrum**: consulta dados direto no **S3** (data lake) sem carregá-los no cluster.
- **Redshift Serverless**: sem gerenciar cluster; paga pelo uso. Opção para "analisar sem gerenciar a infraestrutura".
- Cluster tradicional: **nó líder** + **nós de computação**. Backups automáticos no S3 e snapshots.
- Carga de dados vem de S3, DynamoDB, RDS/Aurora, Kinesis.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "**data warehouse**" | Amazon Redshift |
| "**petabytes** de dados estruturados, consultas analíticas complexas" | Amazon Redshift |
| "análise de histórico", "BI", "relatórios sobre grandes volumes" | Amazon Redshift |
| "analisar dados **sem gerenciar** a infraestrutura do data warehouse" | **Redshift Serverless** |
| "consultar dados no S3 sem carregar" | Redshift Spectrum (ou Athena) |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| **Amazon RDS / Aurora** | **Transações** do dia a dia (OLTP). Redshift: análise (OLAP). ⚠️ |
| **Amazon Athena** | Consulta **direto no S3**, serverless, pague por consulta, sem warehouse. |
| **Amazon EMR** | Big data com Hadoop/Spark; Redshift é warehouse SQL. |
| **Amazon QuickSight** | Faz os **gráficos e painéis**; Redshift guarda e processa os dados. |
| **Amazon DynamoDB** | Acesso por chave a itens; não é para análise pesada. |

## Preço e custo
- **Cluster**: paga-se por **hora dos nós** (tipo e quantidade); **Reserved Nodes** dão desconto de 1 ou 3 anos. Armazenamento gerenciado (RA3) cobrado separadamente.
- **Serverless**: paga-se pela **capacidade de computação usada** (RPUs por segundo) enquanto consulta.
- Mais: Spectrum (por TB escaneado no S3), snapshots além do limite e transferência de dados.

## Segurança e responsabilidade compartilhada
- **AWS**: hardware, infraestrutura, patches, backups automáticos, alta disponibilidade do serviço.
- **Cliente**: usuários e permissões, VPC e grupos de segurança, **criptografia (KMS)**, modelagem das tabelas, tamanho do cluster e qualidade dos dados.

## O que o professor falou
- 🎓 **Aula 1**: citou o **Redshift** como "data warehouse em escala de **petabytes**". Disse que, ao lado de DocumentDB e Timestream, **pode cair**, mas o foco é nos bancos core (RDS, DynamoDB, Aurora).

## Como a prova cobra
- Operar data warehouse em escala de petabytes **sem gerenciar hardware** → **Redshift** (distratores: ElastiCache, DocumentDB, Neptune).
- Consultas analíticas complexas em petabytes de dados estruturados → **Redshift**.
- Analisar dados **sem gerenciar a infraestrutura** do data warehouse → **Redshift Serverless**.
- Distrator comum: marcar **Redshift** quando o enunciado é de aplicação transacional; Redshift aparece como alternativa errada em várias questões de Aurora, DynamoDB e Neptune.

## Para explicar em voz alta (30 a 60 segundos)
"O Redshift é o data warehouse da AWS. Enquanto o RDS cuida das transações do dia a dia, o Redshift analisa o histórico: consultas SQL pesadas sobre petabytes de dados. Ele guarda em colunas e distribui o trabalho em muitos nós, por isso é rápido. Posso consultar também dados no S3 com o Spectrum e usar a versão serverless para não gerenciar cluster. Para os gráficos, uso o QuickSight por cima."

## Teste-se
**P:** Para que serve o Redshift?
**R:** Data warehouse: análises SQL complexas sobre grandes volumes de dados.

**P:** Redshift é para transações do dia a dia?
**R:** Não, isso é RDS/Aurora. Redshift é para análise (OLAP).

**P:** Qual a versão que dispensa gerenciar o cluster?
**R:** Amazon Redshift Serverless.

**P:** Como o Redshift consulta dados que estão no S3 sem carregá-los?
**R:** Com o Redshift Spectrum.

**P:** Redshift x Athena?
**R:** Redshift é um data warehouse com armazenamento próprio; Athena consulta direto no S3, sem infraestrutura.

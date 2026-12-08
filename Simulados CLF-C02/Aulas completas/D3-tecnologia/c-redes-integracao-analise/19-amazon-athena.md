# Amazon Athena

> Domínio 3 · Tarefa 3.7 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 16 questões do banco
> Busca: Athena, consulta SQL no S3, serverless, consulta pontual, data lake

## Em uma frase
O Amazon Athena é um serviço **serverless** de consultas que permite usar **SQL padrão** diretamente sobre arquivos guardados no **Amazon S3**, sem carregar os dados em outro lugar.

## Explicando como se fosse para um amigo
Imagine um **armário gigante** (o S3) cheio de planilhas, arquivos CSV e JSON. Normalmente, para fazer uma pergunta ("quanto vendemos em março?"), você teria de montar um banco de dados, importar tudo e só depois consultar. O Athena é um **bibliotecário que lê as planilhas direto na prateleira** e responde à sua pergunta em SQL, sem mover nada. Você não monta servidor nenhum e **paga só pelas consultas que faz**.

Resolve o problema de analisar dados que já estão no S3 de forma **rápida, pontual e barata**.

## Como funciona
- **Serverless:** não há servidor, cluster ou banco para administrar.
- **Linguagem:** **SQL padrão** (o motor SQL é baseado em Trino, antes Presto).
- **Onde ficam os dados:** no **S3**; o Athena apenas lê. Formatos: CSV, JSON, **Parquet**, **ORC**, logs (CloudTrail, ALB, VPC Flow Logs, S3) e outros.
- **Esquema:** você define tabelas apontando para o S3; o **AWS Glue Data Catalog** (o "catálogo") guarda os esquemas, e os crawlers do Glue podem descobri-los.
- **Desempenho e custo:** usar **formatos colunares** (Parquet/ORC), **compactação** e **particionamento** reduz muito a quantidade de dados lidos, e portanto o custo.
- **Integrações:** QuickSight (painéis), Glue, Lake Formation (permissões), IAM, e consultas federadas a outras fontes.
- **Ideal para:** análise **ad hoc** (pontual), logs, exploração de data lakes.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "consultar arquivos CSV/dados no S3 com SQL" | Athena |
| "sem gerenciar servidores", "serverless" + consulta | Athena |
| "**ocasionalmente** realizar consultas" em 5 TB no S3 | Athena |
| "consulta pontual", "ad hoc" | Athena |
| "analisar logs no S3" | Athena |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Amazon Redshift | **Data warehouse** com carga de dados, para consultas frequentes e pesadas; Athena lê direto no S3 |
| Amazon QuickSight | Cria **painéis** de BI; o Athena consulta |
| AWS Glue | **ETL** e catálogo de dados; o Athena consulta |
| Amazon EMR | Clusters Spark/Hadoop com mais controle |
| Amazon RDS | Banco de dados relacional transacional (OLTP), não analisa arquivos no S3 |
| Amazon Kinesis | Fluxo **em tempo real**, não consulta arquivos parados |
| Amazon OpenSearch Service | Busca e análise de logs com índices |

Veja também: Como escolher o serviço de análise de dados.

## Preço e custo
- **Paga por consulta:** pelo volume de dados **escaneados** (por TB). Sem custo se não consultar.
- **Dica clássica:** converter para **Parquet**, compactar e particionar para escanear menos e pagar menos.
- Consultas com falha não são cobradas (não achei confirmação na página de preços; conferir). S3 e Glue têm cobranças próprias.

## Segurança e responsabilidade compartilhada
- **AWS:** infraestrutura do serviço.
- **Cliente:** permissões (IAM, Lake Formation), criptografia dos dados no S3 e dos resultados, e o que fica acessível.

## O que o professor falou
🎓 **Aula 1:** Athena está na lista dos serviços que "podem cair" ("o famoso Athena", "famoso Glue"), além dos core. Não explicou o funcionamento.

## Como a prova cobra
- "Consultar diretamente arquivos CSV no S3 com SQL, sem gerenciar servidores" → **Athena**. ⚠️ Distratores: QuickSight (painéis), Polly, Rekognition.
- "5 TB no S3 e consultas **ocasionais**" → **Athena**. Distratores: Redshift, Kinesis, RDS. O Redshift só compensa se as consultas forem constantes.
- "Criar painéis interativos de BI" → **QuickSight**, e **não** Athena.
- ⚠️ Distrator recorrente: Athena como opção em questões de **migração de banco (DMS)** e de **Storage Gateway**: ele só consulta dados no S3.

## Para explicar em voz alta (30 a 60 segundos)
"O Athena me deixa escrever SQL em cima de arquivos que já estão no S3, sem montar servidor nem carregar os dados em outro lugar. Eu pago só pelos dados que a consulta escaneia, então ele é ótimo para análises pontuais. Para pagar menos, uso formatos como Parquet e particiono os dados. Se eu precisar de painéis, conecto o QuickSight; se precisar de um warehouse para consultas pesadas e constantes, aí é o Redshift."

## Teste-se
**P:** Onde ficam os dados que o Athena consulta?
**R:** No Amazon S3.

**P:** Precisa gerenciar servidores?
**R:** Não, é serverless.

**P:** Como é cobrado?
**R:** Pelo volume de dados escaneados em cada consulta.

**P:** Como reduzir o custo?
**R:** Usando formatos colunares (Parquet/ORC), compactação e particionamento.

**P:** Athena ou QuickSight para montar dashboards?
**R:** QuickSight.

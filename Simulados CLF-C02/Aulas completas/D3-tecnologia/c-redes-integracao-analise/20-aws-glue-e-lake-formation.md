# AWS Glue e AWS Lake Formation

> Domínio 3 · Tarefa 3.7 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 8 questões do banco (Glue 8; Lake Formation 2)
> Busca: Glue, ETL, Data Catalog, crawler, Lake Formation, data lake

## Em uma frase
O **AWS Glue** é o serviço serverless de **ETL** (extrair, transformar e carregar) e de **catálogo de dados**; o **AWS Lake Formation** monta e **protege** um **data lake** com permissões centralizadas.

## Explicando como se fosse para um amigo
Imagine uma cozinha industrial. Os ingredientes chegam de vários fornecedores, em embalagens diferentes (planilhas, bancos, logs). Antes de cozinhar (analisar), alguém precisa **separar, limpar e padronizar**. Isso é o **Glue**: ele pega os dados brutos, **organiza** e os coloca prontos para uso. Ele também mantém um **caderno de receitas e etiquetas** (o Data Catalog) dizendo "o que existe, onde está e como é". O **Lake Formation** é o **gerente do estoque**: monta o grande depósito (o data lake no S3) e controla **quem pode abrir cada prateleira**.

## Como funciona
**AWS Glue**
- **ETL serverless:** jobs (em Spark ou Python) que extraem de uma origem, transformam e carregam em um destino. Há também o **Glue Studio** (visual) e o **DataBrew** (preparação sem código).
- **Glue Data Catalog:** repositório central de **metadados** (esquemas e tabelas). É usado pelo **Athena**, Redshift Spectrum e EMR.
- **Crawlers:** varrem os dados (ex.: no S3), **descobrem o esquema** e preenchem o catálogo.
- **Fontes e destinos:** S3, RDS, Redshift, DynamoDB e bancos JDBC.
- **Serverless:** você não gerencia servidores.

**AWS Lake Formation**
- Facilita **criar um data lake** (normalmente no S3) em dias, não meses.
- Permissões **centralizadas e detalhadas** (até tabela, coluna e linha), em vez de políticas separadas por serviço.
- Usa o **Glue Data Catalog** por baixo e integra com Athena, Redshift e EMR.
- Ajuda a **ingerir, limpar, catalogar e proteger** os dados.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "ETL", "extrair, transformar e carregar" | AWS Glue |
| "catálogo de dados", "descobrir o esquema" | AWS Glue (Data Catalog, crawler) |
| "descobrir, transformar e visualizar dados" (duas) | Glue (preparar) + QuickSight (visualizar) |
| "criar um data lake" com controle de acesso centralizado | Lake Formation |
| "permissões por tabela e coluna no data lake" | Lake Formation |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Amazon Athena | **Consulta** com SQL; o Glue **prepara** os dados e mantém o catálogo |
| Amazon EMR | Cluster Spark/Hadoop com **mais controle** e administração; Glue é serverless |
| AWS DMS / DataSync | Migram dados entre locais; Glue **transforma** |
| Amazon QuickSight | Mostra painéis |
| Amazon Redshift | Armazena e consulta (warehouse) |
| IAM Access Analyzer | Identifica recursos compartilhados externamente (o Lake Formation já foi distrator aqui) |
| AWS Application Migration Service | Migra servidores (rehost); o Glue já foi distrator |

## Preço e custo
- **Glue:** cobra por **hora de uso** de capacidade (DPU, unidade de processamento) por segundo de execução de **jobs** e crawlers, e pelo catálogo acima da camada gratuita.
- **Lake Formation:** **sem cobrança extra**; paga-se pelos serviços que ele usa (S3, Glue, Athena etc.).

## Segurança e responsabilidade compartilhada
- **AWS:** infraestrutura dos serviços.
- **Cliente:** permissões (IAM e Lake Formation), criptografia dos dados e quem acessa o quê.

## O que o professor falou
🎓 **Aula 1:** destacou que o **Glue "já caiu"** na prova dele e que **Athena e Glue** estão entre os serviços que "podem cair". Não detalhou o funcionamento. O Lake Formation não foi citado.

## Como a prova cobra
- "Serviço gerenciado usado **especificamente para ETL**" → **AWS Glue**. ⚠️ Distratores: Snowball Edge, Athena, S3.
- "Plataforma central de dados: descobrir, transformar e visualizar (duas)" → **Glue e QuickSight**.
- "Criar painéis interativos de BI" → QuickSight. O Glue é distrator ("Glue faz ETL e catálogo").
- ⚠️ O Lake Formation aparece só como **distrator** em questões de Access Analyzer e DataSync. Se não há data lake no enunciado, descarte.

## Para explicar em voz alta (30 a 60 segundos)
"O Glue é o serviço que prepara os dados: ele extrai de várias fontes, transforma e carrega no destino, tudo sem servidor. E mantém um catálogo que diz onde estão os dados e qual o formato, que o Athena também usa. O Lake Formation entra para montar o data lake e controlar, de forma central, quem acessa cada tabela ou coluna."

## Teste-se
**P:** O que significa ETL?
**R:** Extrair, transformar e carregar dados.

**P:** Para que serve o Glue Data Catalog?
**R:** Guardar os metadados (esquemas e tabelas) usados por Athena, EMR e outros.

**P:** O que faz um crawler?
**R:** Varre os dados, descobre o esquema e preenche o catálogo.

**P:** Qual a função do Lake Formation?
**R:** Criar e proteger um data lake com permissões centralizadas.

**P:** Glue ou Athena para executar SQL no S3?
**R:** Athena.

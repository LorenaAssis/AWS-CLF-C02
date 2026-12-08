# Amazon OpenSearch Service

> Domínio 3 · Tarefa 3.7 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 3 questões do banco
> Busca: OpenSearch, Elasticsearch, busca, análise de logs, Kibana

## Em uma frase
O Amazon OpenSearch Service (antigo **Amazon Elasticsearch Service**) é um serviço gerenciado para **buscar, analisar e visualizar** grandes volumes de dados, especialmente **logs e dados de texto**, quase em tempo real.

## Explicando como se fosse para um amigo
Pense no **índice remissivo de um livro enorme**: em vez de ler 5 mil páginas para achar onde se fala de "erro 500", você olha o índice e vai direto à página. O OpenSearch cria esse tipo de índice para os seus dados: você digita uma palavra ou filtro, e ele devolve **o que combina em milissegundos**. Também gera **gráficos** sobre o que encontrou.

Resolve dois problemas comuns: a **busca** dentro de um site ou aplicativo (como a caixa de pesquisa de uma loja) e a **análise de logs** de milhares de servidores para achar rapidamente problemas e ameaças.

## Como funciona
- É baseado no **OpenSearch**, projeto **open source** derivado do Elasticsearch.
- **Domínio:** o cluster gerenciado, com nós de dados, que você dimensiona; a AWS cuida de instalação, patches, backups e **alta disponibilidade em várias AZs**.
- Há também o **OpenSearch Serverless**, sem gerenciar clusters.
- **OpenSearch Dashboards** (antes Kibana): painéis para visualizar os resultados.
- **Entrada de dados:** de aplicações, do **Data Firehose**, do CloudWatch Logs, do S3 e outros.
- **Casos de uso:**
  - **Análise de logs** e monitoramento (observabilidade).
  - **Busca** de sites e aplicativos (texto completo).
  - Análise de segurança (SIEM) e análise de cliques em tempo real.
- Suporta consultas por texto, filtros, agregações e busca por similaridade.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "busca de texto", "pesquisar" em grande volume de dados | OpenSearch Service |
| "analisar e visualizar logs" quase em tempo real | OpenSearch Service |
| "Elasticsearch", "Kibana" | OpenSearch Service |
| "análise de logs" com painéis | OpenSearch Service |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Amazon Kendra | Busca **inteligente** em documentos corporativos com **perguntas em linguagem natural**; o OpenSearch é busca técnica e de logs |
| Amazon Athena | Consulta SQL em arquivos no S3, pontual |
| Amazon CloudWatch Logs | Guarda e monitora logs; o OpenSearch faz busca e análise **profunda** |
| Amazon QuickSight | BI para o negócio |
| Amazon EMR | Processa big data em lote com Spark/Hadoop |
| IAM Access Analyzer | Encontra recursos compartilhados externamente (o OpenSearch já foi distrator nessa questão) |
| Amazon RDS | Banco relacional (distrator em migração de SQL) |

Veja também: Como escolher o serviço de análise de dados.

## Preço e custo
- **Pay as you go:** por **hora de instância** do domínio, **armazenamento** (EBS/UltraWarm) e transferência de dados.
- **Serverless:** por capacidade consumida (OCUs, unidades de capacidade do OpenSearch).
- Instâncias reservadas reduzem o custo para uso contínuo.

## Segurança e responsabilidade compartilhada
- **AWS:** infraestrutura, patches e disponibilidade.
- **Cliente:** quem acessa (IAM, políticas), **criptografia**, rede (VPC), e o conteúdo e estrutura dos índices.

## Como a prova cobra
- "Executar Spark e Hadoop" → **EMR**. ⚠️ O OpenSearch ("busca e análise de logs") aparece como distrator.
- "Identificar recursos compartilhados externamente" → **IAM Access Analyzer**; OpenSearch é distrator.
- "Migrar bancos SQL para reduzir custo de servidores" → **RDS**; OpenSearch é distrator.
- Nenhuma questão do banco pede o OpenSearch como resposta certa. O Guia de Estudos o associa a "busca de texto e análise de logs" (e **Kendra**: pergunta em linguagem natural).

## Para explicar em voz alta (30 a 60 segundos)
"O OpenSearch Service é um serviço gerenciado de busca e análise. Funciona como um índice remissivo gigante: ele indexa meus dados, principalmente logs e textos, e me deixa buscar em milissegundos e montar painéis. É usado para a caixa de pesquisa de um site e para investigar logs de muitos servidores. Antes se chamava Elasticsearch Service. Para perguntas em linguagem natural sobre documentos, o serviço é outro: o Kendra."

## Teste-se
**P:** Qual era o nome antigo do OpenSearch Service?
**R:** Amazon Elasticsearch Service.

**P:** Para que serve em logs?
**R:** Buscar e analisar logs em quase tempo real, com painéis (OpenSearch Dashboards).

**P:** Quais os dois usos principais?
**R:** Busca em aplicações e análise de logs.

**P:** OpenSearch ou Kendra para perguntas em linguagem natural?
**R:** Kendra.

**P:** Como é cobrado?
**R:** Por hora de instância, armazenamento e transferência.

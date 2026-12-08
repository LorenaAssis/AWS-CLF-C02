# Amazon QuickSight

> Domínio 3 · Tarefa 3.7 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 15 questões do banco
> Busca: QuickSight, BI, business intelligence, painel, dashboard, visualização, SPICE

## Em uma frase
O Amazon QuickSight é o serviço de **BI (Business Intelligence)** da AWS: cria **painéis (dashboards) e visualizações interativas** a partir dos seus dados e os compartilha com a equipe.

## Explicando como se fosse para um amigo
Imagine o **painel do carro**: em vez de ler números brutos do motor, você olha o velocímetro, o nível de combustível e as luzes de alerta, e entende tudo em um segundo. O QuickSight faz isso com os dados da empresa: transforma milhares de linhas em **gráficos, mapas e indicadores** que o gerente comum entende e explora com cliques, sem saber SQL.

Resolve o problema de **mostrar** os dados para quem toma decisão. Ele não guarda nem processa os dados pesados: se conecta às fontes (Athena, Redshift, RDS, S3 e outras) e as apresenta.

## Como funciona
- **Serverless** e **escala automaticamente** para milhares de usuários, sem servidor para gerenciar.
- **Fontes de dados:** S3, **Athena**, **Redshift**, RDS, Aurora, planilhas, aplicações SaaS (Salesforce) e fontes locais.
- **SPICE:** mecanismo **em memória** do QuickSight, que acelera as consultas dos painéis; cada Author inclui 10 GB, e o excedente custa cerca de US$ 0,38 por GB por mês.
- **Painéis interativos:** filtros, detalhamento (drill-down), atualização automática e **compartilhamento** por link ou e-mail.
- **Insights com machine learning:** detecção de anomalias, previsões e narrativas automáticas. Pergunta em **linguagem natural** (Amazon Q in QuickSight, antes chamado QuickSight Q; a AWS vem renomeando o produto: hoje a documentação fala em Amazon Quick Suite, com o Quick Sight como o componente de BI, e há relato de um novo nome "AWS Quick Sight" desde nov/2026, não achei esse anúncio em página oficial. A prova ainda usa QuickSight).
- **Incorporação (embedding):** coloque os painéis dentro dos seus próprios sites e aplicativos.
- Pode ser acessado por navegador e aplicativo móvel.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "painéis interativos de BI" | QuickSight |
| "dashboard", "visualização de dados" para o negócio | QuickSight |
| "compartilhar relatórios com a equipe de negócios" | QuickSight |
| "descobrir, transformar e **visualizar** dados" | Glue (preparar) + QuickSight (visualizar) |
| "BI" | QuickSight |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Amazon Athena | **Consulta** SQL; o QuickSight **mostra** os resultados |
| AWS Glue | **ETL e catálogo**; prepara os dados |
| Amazon Redshift | **Armazena** e consulta (warehouse); QuickSight é a camada visual |
| Amazon CloudWatch | **Painel técnico** de métricas e logs da infraestrutura; QuickSight é painel de **negócio** |
| Amazon SageMaker | Constrói modelos de **machine learning** |
| Amazon OpenSearch Service | Busca e análise de logs (com seus painéis próprios) |

Veja também: Como escolher o serviço de análise de dados.

## Preço e custo
- Modelo por **usuário**: assinatura mensal por **autor** (quem cria painéis) e por **leitor** (quem só vê).
- Para leitores, há também a opção de **cobrança por sessão** (pay-per-session), que compensa para acesso esporádico (sessão de 30 minutos; planos de capacidade, ex.: 500 sessões por US$ 250 por mês).
- Capacidade do SPICE em GB tem cobrança adicional além da cota incluída.
- Sem servidores para pagar.

## Segurança e responsabilidade compartilhada
- **AWS:** infraestrutura do serviço.
- **Cliente:** gerenciar usuários e permissões, **segurança em nível de linha/coluna** dos dados e as conexões às fontes (IAM, VPC). O cliente decide quem vê qual painel.

## Como a prova cobra
- "Criar painéis interativos de BI e compartilhar com a equipe de negócios" → **QuickSight**. ⚠️ Distratores: Athena (só consulta), Glue (ETL), SageMaker (ML).
- "Descobrir, transformar e visualizar dados da plataforma central (duas)" → **Glue e QuickSight**.
- "Ingerir cliques em tempo real" → Kinesis; QuickSight é distrator ("só mostra painéis").
- "Cache em memória para reduzir leituras no banco" → **ElastiCache**; QuickSight aparece como distrator.
- Em "consultar CSV no S3 com SQL sem servidores", o QuickSight é opção errada.

## Para explicar em voz alta (30 a 60 segundos)
"O QuickSight é o serviço de BI da AWS. Ele se conecta às minhas fontes, como Athena, Redshift ou S3, e transforma os dados em painéis interativos que qualquer pessoa da empresa consegue explorar. É serverless, escala sozinho e cobra por usuário. Ele não guarda nem consulta o dado pesado: só mostra. Para consultar uso o Athena; para preparar, o Glue."

## Teste-se
**P:** Qual a função do QuickSight?
**R:** Criar painéis e visualizações de BI e compartilhá-los.

**P:** Ele guarda os dados?
**R:** Não, conecta-se às fontes; o SPICE só acelera os painéis.

**P:** O que é SPICE?
**R:** O mecanismo em memória do QuickSight que acelera consultas aos painéis.

**P:** Como é cobrado?
**R:** Por usuário (autor e leitor), com opção de cobrança por sessão para leitores.

**P:** QuickSight ou CloudWatch para um painel de vendas?
**R:** QuickSight. O CloudWatch mostra métricas técnicas de infraestrutura.

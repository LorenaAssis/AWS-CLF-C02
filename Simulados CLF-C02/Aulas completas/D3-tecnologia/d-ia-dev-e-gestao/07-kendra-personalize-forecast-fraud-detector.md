# Amazon Kendra, Amazon Personalize, Amazon Forecast e Amazon Fraud Detector

> Domínio 3 · Tarefa 3.7 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 3 questões (Kendra), 1 (Personalize) e 0 (Forecast e Fraud Detector, só em explicações) do banco
> Busca: Kendra, Personalize, Forecast, Fraud Detector, busca inteligente, recomendação, previsão, fraude

## Em uma frase
Quatro serviços de IA prontos para **buscar** (Kendra), **recomendar** (Personalize), **prever** (Forecast) e **detectar fraude** (Fraud Detector).

## Explicando como se fosse para um amigo
- **Kendra** é o **bibliotecário esperto**: você pergunta "qual a política de férias?" e ele acha a resposta dentro de PDFs, intranet e wikis, em vez de listar mil links.
- **Personalize** é o **vendedor que conhece o cliente**: "quem comprou isso também gostou daquilo".
- **Forecast** é o **meteorologista dos negócios**: olha o histórico de vendas e diz quanto você vai vender no mês que vem.
- **Fraud Detector** é o **segurança do caixa**: percebe padrões suspeitos em compras e cadastros.

## Como funciona
- **Amazon Kendra:** **busca inteligente corporativa** baseada em ML. Entende **perguntas em linguagem natural** e retorna respostas de documentos em vários repositórios (S3, SharePoint, bancos etc.).
- **Amazon Personalize:** gera **recomendações personalizadas** (produtos, filmes, conteúdo) com a mesma tecnologia de recomendação da Amazon.com `(conferir: não achei essa frase na página do produto)`. Você envia dados de interação dos clientes.
- **Amazon Forecast:** **previsão de séries temporais** (demanda, estoque, tráfego). ⚠️ A AWS parou de aceitar novos clientes em 2024 e indica o SageMaker Canvas (fechou para novos clientes em 29/07/2024).
- **Amazon Fraud Detector:** identifica **fraude online** (pagamentos, criação de contas) com ML. ⚠️ Também fechou para novos clientes em 07/11/2025; a AWS indica SageMaker AI, AutoGluon e AWS WAF Fraud Control.
- **Nome:** o professor citou a saída do Kendra do catálogo, mas a transcrição está confusa. De fato, a página oficial do Kendra traz aviso de que ele não aceita mais novos clientes. Para a prova, continue associando Kendra a "busca inteligente".

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "perguntas em linguagem natural em documentos corporativos" | Kendra |
| "busca inteligente", "repositórios diversos" | Kendra |
| "recomendações de produtos com base nos dados dos clientes" | Personalize |
| "prever demanda", "previsão de séries temporais" | Forecast |
| "detectar atividades fraudulentas online" | Fraud Detector |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Kendra x Lex | Kendra **busca respostas** em documentos. Lex **conversa** (chatbot por intenção). |
| Kendra x OpenSearch | OpenSearch faz busca técnica e análise de logs. Kendra entende **linguagem natural** em documentos. |
| Kendra x Amazon Q Business | Q é assistente generativo; Kendra é busca. O Q Business também está fechado para novos clientes e a AWS indica o AWS Quick como sucessor. |
| Personalize x Forecast | Personalize sugere **o que** mostrar a cada cliente. Forecast prevê **quanto** (demanda). |
| Fraud Detector x GuardDuty | GuardDuty detecta **ameaças** na conta AWS. Fraud Detector olha **fraude do negócio** (pagamentos). |
| Cost Explorer "forecast" | O Cost Explorer prevê **custos**, não demanda de negócio. |

## Preço e custo
Todos **por uso**: Kendra cobra por **índice** e consultas (edições com valor mínimo por hora `(conferir: não verifiquei)`), Personalize por dados processados e recomendações, Forecast por previsões e treino, Fraud Detector por avaliações. Sem custo inicial.

## Segurança e responsabilidade compartilhada
A AWS cuida da plataforma de ML. Você cuida dos **dados** usados, do **controle de acesso** (no Kendra, quem pode ver cada documento) e da conformidade (dados pessoais, LGPD).

## O que o professor falou
- 🎓 **Aula 1:** listou o **Kendra** entre os serviços que "podem cair" na prova (junto com Cloud9, WorkSpaces e AppStream 2.0). A transcrição desse trecho está confusa; de fato o Kendra está fechado para novos clientes.

## Como a prova cobra
- "Funcionários fazem perguntas em linguagem natural e encontram respostas em documentos espalhados por vários repositórios" → **Kendra**. Distratores: Lex (chatbot), Polly, Translate. ⚠️ Lex confunde por "conversar".
- "Recomendações de produtos com base nos dados dos clientes" → **Personalize**.
- "Integrar PLN em painéis de BI, perguntar e ver gráficos" → **QuickSight Q**, não Kendra.
- Forecast e Fraud Detector: só aparecem como alternativas; reconheça pelo verbo "prever" e "fraude".

## Para explicar em voz alta (30 a 60 segundos)
"Quatro ajudantes de IA prontos. Kendra é o buscador inteligente: eu pergunto em português e ele acha a resposta nos documentos da empresa. Personalize recomenda produtos a cada cliente. Forecast prevê demanda a partir do histórico. Fraud Detector aponta tentativas de fraude. Truque: Kendra busca, Lex conversa, Personalize recomenda, Forecast prevê."

## Teste-se
**P:** Qual serviço responde perguntas em linguagem natural sobre documentos corporativos?
**R:** Amazon Kendra.

**P:** Qual serviço recomenda produtos aos clientes?
**R:** Amazon Personalize.

**P:** Qual serviço prevê demanda com séries temporais?
**R:** Amazon Forecast (fechado para novos clientes desde 29/07/2024).

**P:** Qual a diferença entre Kendra e Lex?
**R:** Kendra busca em documentos; Lex conduz conversa de chatbot.

**P:** Qual serviço detecta fraude online com ML?
**R:** Amazon Fraud Detector.

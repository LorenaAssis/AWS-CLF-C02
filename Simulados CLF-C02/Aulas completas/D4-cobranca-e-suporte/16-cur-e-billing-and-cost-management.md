# AWS Cost and Usage Report (CUR) e AWS Billing and Cost Management (console de cobrança)

> Domínio 4 · Tarefa 4.2 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 13 questões do banco (CUR) e cerca de 10 (cobrança)
> Busca: AWS Cost and Usage Report, CUR, Relatórios de custo e uso, Billing and Cost Management, console de cobrança, fatura, Data Exports

## Em uma frase
O CUR é o relatório de custo e uso **mais detalhado** da AWS, entregue no S3; o Billing and Cost Management é o console onde você vê faturas, pagamentos, créditos e acessa as ferramentas de custo.

## Explicando como se fosse para um amigo
O CUR é a **fatura do cartão de crédito aberta linha por linha**: dia, hora, produto, "loja", valor. O Cost Explorer é o gráfico-resumo; o CUR é a planilha completa. Já o **Billing and Cost Management** é o **internet banking** da conta AWS: ali você vê a fatura, paga, confere créditos e abre as ferramentas.

## Como funciona
**AWS Cost and Usage Report (CUR)**
- O **conjunto de dados mais completo** de custo e uso da conta, com detalhe por serviço, recurso, tag, hora ou dia.
- É **entregue em um bucket do Amazon S3**, em CSV ou Parquet, atualizado ao longo do dia.
- Feito para análise em ferramentas como **Amazon Athena**, **Amazon Redshift** e **Amazon QuickSight** (painéis).
- Inclui as **tags de alocação de custos** ativadas e as categorias de custo.
- Evolução: **Data Exports** (CUR 2.0) é a forma mais nova e recomendada de exportar esses dados (o CUR 2.0 é uma das tabelas do Data Exports; há também FOCUS, recomendações do Cost Optimization Hub e emissões de carbono). A prova atual ainda cobra o nome "Cost and Usage Report".

**AWS Billing and Cost Management (console de cobrança)**
- Painel central para **faturas**, **pagamentos**, **créditos** e **Free Tier**.
- Aqui ficam **Cost Explorer**, **Budgets**, **CUR**, **tags de alocação de custos**, **Cost Anomaly Detection**, **Savings Plans** e preferências.
- Acesso de usuários IAM às informações de cobrança precisa ser **ativado pelo usuário-raiz** (uma das poucas tarefas só dele).
- **Atendimento de dúvidas de conta e cobrança** vale até no plano Basic.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "relatório **mais detalhado** possível de uso e custos" | Cost and Usage Report |
| "entregue em um bucket do S3, analisar no Athena" | Cost and Usage Report |
| "painéis do QuickSight com dados de faturamento" | Cost and Usage Report |
| "fatura detalhada, como a do cartão" | CUR (analogia do professor) |
| "ver a fatura, pagar, créditos, Free Tier" | Billing and Cost Management |
| "dúvida de conta e cobrança" | Suporte Basic / console de cobrança |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| CUR x Cost Explorer | CUR é dado bruto e completo no S3; Explorer é visão resumida em gráficos |
| CUR x Budgets | CUR é relatório; Budgets é alerta |
| Billing console x Cost Explorer | O console é a "casa"; o Explorer é uma das ferramentas dentro dele |
| CUR x Pricing Calculator | CUR mostra o gasto real; Calculator estima o futuro |

## Preço e custo
- **Gerar o CUR é gratuito**; paga-se o **armazenamento no S3** e as consultas (Athena, QuickSight, etc.).
- O console de Billing and Cost Management e as ferramentas básicas não têm custo extra.
- Para custo baixo na análise, use Parquet e particionamento (visão de especialista, eventual).

## O que o professor falou
🎓 **Aula 4:** analogia: CUR é a **fatura do cartão de crédito** (dia, hora, produto, loja, valor), **mais detalhado** do que o Cost Explorer. Não houve aprofundamento sobre o console de cobrança.

## Como a prova cobra
- **Relatório mais detalhado possível, entregue no S3, para o Athena** → AWS Cost and Usage Reports (Simulado 4). Distratores: Cost Explorer, Budgets.
- **Painéis semanais do QuickSight com dados de faturamento** → Cost and Usage Report (3º Simulado).
- **Quem ativa o acesso de usuários IAM a cobrança** → usuário-raiz (Simulado 1).
- ⚠️ Pegadinha: Pricing Calculator como "estimativa" quando a pergunta pede "relatório detalhado".

## Para explicar em voz alta (30 a 60 segundos)
"O Cost and Usage Report é a fatura mais detalhada da AWS, tipo o extrato do cartão linha por linha. Ele cai em um bucket do S3 e eu analiso no Athena ou monto painéis no QuickSight. Já o Billing and Cost Management é o console onde eu vejo a fatura, os créditos e acesso Cost Explorer, Budgets e o CUR."

## Teste-se
**P:** Onde o CUR é entregue?
**R:** Em um bucket do Amazon S3.

**P:** Qual relatório é o mais detalhado: CUR ou Cost Explorer?
**R:** O CUR.

**P:** Quem precisa ativar o acesso de usuários IAM ao Billing?
**R:** O usuário-raiz.

**P:** Gerar o CUR tem custo?
**R:** O relatório é gratuito; paga-se o armazenamento e a análise.

# AWS Budgets (Orçamentos da AWS)

> Domínio 4 · Tarefa 4.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 30 questões do banco
> Busca: AWS Budgets, AWS Orçamentos, orçamento, alerta, limite de gastos, Budget Actions, previsto

## Em uma frase
AWS Budgets é a ferramenta que cria orçamentos personalizados de custo ou uso e **avisa** quando o gasto real ou previsto passa de um limite.

## Explicando como se fosse para um amigo
É o **alarme do cartão de crédito**: você define "me avise quando eu chegar a 80% de R$ 1.000". Ele não bloqueia a compra sozinho (a menos que você configure uma ação); apenas manda o aviso a tempo de você agir. O problema que resolve: descobrir o estouro de gasto só no fim do mês.

## Como funciona
- Você define o **valor do orçamento** (mensal, trimestral, anual) e **limites de alerta** (ex.: 20%, 40%, 80%, 100%).
- Tipos de orçamento: **custo**, **uso**, **cobertura e utilização de Reserved Instances e Savings Plans**.
- Alerta sobre custo **real** ou **previsto** (forecast): dá para ser avisado antes de estourar.
- Notificação por **e-mail** (vários destinatários) ou **Amazon SNS** (e integrações como chat).
- **Budget Actions (ações de orçamento):** ao atingir o limite, o Budgets pode **aplicar automaticamente** uma política IAM ou SCP restritiva, ou parar instâncias EC2/RDS, se você configurar e autorizar.
- Pode filtrar por serviço, conta, tag, região, etc.
- Está no console de **Billing and Cost Management**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "alertas quando os gastos excederem o limite" | AWS Budgets |
| "e-mail quando o gasto atingir 80%" | AWS Budgets |
| "gasto **previsto** vai passar do valor" | AWS Budgets |
| "aplicar automaticamente política quando excede" | Budget Actions |
| "acompanhar utilização de Savings Plans/RIs com alerta" | AWS Budgets |
| "definir limites de gastos e receber notificações" | AWS Budgets |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Budgets x Cost Explorer | Budgets **alerta** sobre limite; Cost Explorer **analisa** o histórico e projeta, com gráficos |
| Budgets x Pricing Calculator | A calculadora **estima antes** de criar; Budgets monitora o gasto real |
| Budgets x Cost Anomaly Detection | Budgets compara com um limite que **você** definiu; Anomaly Detection detecta gasto fora do padrão com ML |
| Budgets x CloudWatch | CloudWatch cuida de métricas e alarmes técnicos; Budgets, de custo e uso |

## Preço e custo
- O orçamento de custo é uma ferramenta barata de **prevenção**: os **2 primeiros orçamentos são gratuitos** e, depois, cobra-se cerca de **US$ 0,10 por orçamento por dia**; as notificações por e-mail ou SNS fazem parte do orçamento (conferir as regras de cobrança dos orçamentos com ações: não achei na página de preços).
- **Não bloqueia gasto sozinho**, só avisa, a menos que uma ação seja configurada.
- Dado atualizado várias vezes ao dia, não em tempo real.

## O que o professor falou
🎓 **Aula 4:** Budgets define **orçamento personalizado** e cria **alertas** de **custo, uso e cobertura**. Você escolhe o valor (ex.: US$ 1.000 por mês), os limites (ex.: 20%, 40%, 80%) e **quem recebe** (e-mail de vários colegas) ou usa **SNS**. O alerta pode ser sobre custo **real ou previsto**. "Evita ficar abrindo o Cost Explorer toda hora." **Palavra-chave: alertas / limites de gasto excedidos → Budgets.** Questão da live: alertas quando limites de gasto são excedidos → **AWS Budgets**. Dica: na prova em português, aparece como **"AWS Orçamentos"**.

## Como a prova cobra
- **E-mail quando o gasto mensal real atingir 80% de um valor** → AWS Budgets (Simulado 1). Distratores: Cost Explorer, Pricing Calculator.
- **Alertas quando gastos ou uso previstos ultrapassarem limite** → Budgets (Simulado 3).
- **Aplicar automaticamente política restritiva quando excede** → Ações de orçamento (Budget Actions).
- **Definir limites de gastos e receber notificações** (departamento financeiro quer prever) → Budgets (Simulado 06).
- ⚠️ Pegadinha: "notificação de limite de custo" pode vir com CUR e CloudWatch como opções; Budgets é o caminho padrão.

## Para explicar em voz alta (30 a 60 segundos)
"O Budgets é o alarme do meu gasto. Eu defino um valor, tipo mil dólares por mês, e limites como 80% e 100%, e ele me avisa por e-mail ou SNS quando o custo real ou o previsto passar. Ele só avisa, não corta nada, a menos que eu configure uma ação. Para analisar depois o que aconteceu, uso o Cost Explorer."

## Teste-se
**P:** O Budgets alerta sobre gasto real, previsto ou ambos?
**R:** Ambos.

**P:** Que tipos de orçamento existem?
**R:** Custo, uso e cobertura/utilização de RIs e Savings Plans.

**P:** O Budgets bloqueia o gasto sozinho?
**R:** Não, só avisa; com Budget Actions pode aplicar uma política restritiva.

**P:** Como o Budgets se chama na prova em português?
**R:** AWS Orçamentos.

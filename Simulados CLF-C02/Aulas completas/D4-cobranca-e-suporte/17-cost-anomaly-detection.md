# AWS Cost Anomaly Detection

> Domínio 4 · Tarefa 4.2 · Prioridade: ⭐⭐ (cai bastante, mas poucas questões diretas) · Aparece em 3 questões do banco
> Busca: AWS Cost Anomaly Detection, anomalia de custo, gasto inesperado, machine learning, monitor de anomalias

## Em uma frase
Cost Anomaly Detection usa machine learning para perceber **gastos fora do padrão** e avisar você, apontando a causa provável.

## Explicando como se fosse para um amigo
É o **segurança do banco que liga quando uma compra foge do seu perfil**: "estranho, você nunca gastou tanto em Singapura numa terça de madrugada". Você não definiu limite nenhum; ele aprendeu seu padrão normal e levanta a mão quando algo foge. O problema que resolve: aquele pico inesperado (instância esquecida, loop, ataque) que só seria visto na fatura do mês.

## Como funciona
- Analisa **seu histórico de gastos** com **machine learning** e detecta **anomalias** sem você configurar limites fixos.
- Você cria **monitores** que acompanham por **serviço AWS**, **conta**, **categoria de custo** ou **tag de alocação**.
- **Assinaturas de alerta:** e-mail ou **Amazon SNS**, com frequência individual, diária ou semanal e limite mínimo de impacto.
- Mostra a **análise de causa raiz** (qual serviço, conta, Região ou tipo de uso contribuiu).
- Faz parte do **AWS Cost Management** (console de cobrança).
- Útil em empresas com muitas contas e muitos serviços, onde cada alerta manual seria trabalhoso.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "detectar gastos incomuns ou inesperados" | Cost Anomaly Detection |
| "usa machine learning para custo" | Cost Anomaly Detection |
| "identificar a causa de um aumento súbito de custo" | Cost Anomaly Detection |
| "alerta sem definir um limite fixo" | Cost Anomaly Detection |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Anomaly Detection x Budgets | Budgets compara com limite **que você define**; Anomaly Detection aprende o padrão e acusa o que foge dele |
| Anomaly Detection x Cost Explorer | Explorer é análise manual do histórico; Anomaly Detection avisa sozinho |
| Anomaly Detection x CloudWatch | CloudWatch cuida de métricas técnicas; este é de custo |
| Anomaly Detection x Trusted Advisor | Trusted Advisor recomenda boas práticas; este detecta variação de gasto |

## Preço e custo
- O recurso é **gratuito** (você paga pelos serviços que enviam as notificações, como SNS, se aplicável).
- Ajuda a **evitar custo**, pois reduz o tempo até perceber um desperdício.

## O que o professor falou
O professor não abordou esse tema nas aulas 1, 2 e 4.

## Como a prova cobra
- O banco traz poucas questões que citam Anomaly Detection; em geral ele aparece como **distrator** ao lado de Budgets, Cost Explorer e CUR.
- **Rastrear custo mensal e uso de EC2** → AWS Budgets (Simulado 08), não Anomaly Detection.
- **Alertas para monitorar os custos operacionais gerais** → AWS Budgets (Simulado 04).
- Se vier "detectar gasto incomum com machine learning" → Cost Anomaly Detection.
- ⚠️ Pegadinha: confundir "limite definido por mim" (Budgets) com "padrão aprendido" (Anomaly Detection).

## Para explicar em voz alta (30 a 60 segundos)
"O Cost Anomaly Detection aprende como eu costumo gastar e me avisa quando algo foge do padrão, tipo um pico no EC2 numa conta. Eu não preciso definir um limite fixo, como no Budgets, e ele ainda mostra a causa provável. Cria monitores por serviço, conta ou tag e manda alerta por e-mail ou SNS."

## Teste-se
**P:** O que o Cost Anomaly Detection usa para detectar anomalias?
**R:** Machine learning sobre o histórico de gastos.

**P:** Precisa definir um limite fixo?
**R:** Não, ao contrário do Budgets.

**P:** Como recebo os alertas?
**R:** Por e-mail ou SNS.

**P:** Ele mostra a causa do gasto incomum?
**R:** Sim, com análise de causa raiz.

# Comparativo das ferramentas de custo: ver o passado, simular o futuro, alertar

> Domínio 4 · Tarefa 4.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em mais de 60 questões do banco somadas (Budgets 30, Cost Explorer 32, Calculator 20, CUR 13, Trusted Advisor 57)
> Busca: Pricing Calculator, Cost Explorer, Budgets, Cost and Usage Report, Cost Anomaly Detection, Trusted Advisor, Compute Optimizer, Migration Evaluator

## Em uma frase
Cada ferramenta de custo responde a uma pergunta: **o que vai custar** (Calculator), **o que já gastei** (Cost Explorer, CUR), **me avise do limite** (Budgets) e **isso está estranho** (Anomaly Detection).

## Explicando como se fosse para um amigo
Pense em uma viagem. **Antes**: você simula o orçamento da viagem (Pricing Calculator). **Durante**: seu banco te avisa quando passa de um limite (Budgets) e quando uma compra foge do normal (Anomaly Detection). **Depois**: você abre o extrato com gráficos (Cost Explorer) ou a fatura completa linha por linha (CUR). E, de quebra, um consultor diz "você contratou um hotel grande demais" (Compute Optimizer, Trusted Advisor).

## Como funciona
**Macete: ver o passado, simular o futuro, alertar.**
| Momento | Ferramenta | Em uma frase |
|---|---|---|
| **Antes** (simular o futuro) | **Pricing Calculator** | Estima o custo de algo que ainda não existe; sem conta AWS |
| **Antes** (migração) | **Migration Evaluator** | Business case com o consumo real do on-premises |
| **Durante** (alertar) | **AWS Budgets** | Limite definido por você; alerta de custo real ou previsto |
| **Durante** (alertar) | **Cost Anomaly Detection** | ML aponta gasto fora do padrão |
| **Depois** (ver o passado) | **Cost Explorer** | Gráficos do histórico, previsão e rightsizing |
| **Depois** (detalhe máximo) | **Cost and Usage Report** | Dado completo no S3, para Athena/QuickSight |
| **Otimizar** | **Compute Optimizer** | ML recomenda tamanho ideal (EC2, EBS, Lambda) |
| **Otimizar** | **Trusted Advisor** | Recomendações de custo, segurança, desempenho, resiliência, limites |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "estimar", "antes de implantar", "comparar Regiões" | Pricing Calculator |
| "alertar", "limite", "80%", "previsto" | AWS Budgets |
| "histórico", "gráficos", "projeção", "por serviço" | Cost Explorer |
| "relatório mais detalhado", "S3", "Athena" | Cost and Usage Report |
| "gasto incomum", "machine learning" | Cost Anomaly Detection |
| "redimensionar instâncias com baixo uso" | Compute Optimizer (ou Cost Explorer) |
| "recomendações de melhores práticas em custo" | Trusted Advisor |
| "business case com consumo atual do on-premises" | Migration Evaluator |
| "categorizar custo por projeto" | Tags de alocação de custos |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Calculator x Explorer | Futuro hipotético x passado real |
| Budgets x Explorer | Alerta por limite x análise |
| Explorer x CUR | Resumo visual x dado bruto completo |
| Budgets x Anomaly Detection | Limite que você define x padrão aprendido |
| Compute Optimizer x Trusted Advisor | O primeiro foca em dimensionamento com ML; o segundo, em checklist de boas práticas em 6 áreas |
| Migration Evaluator x Calculator | Consumo real on-premises x premissas suas |

## Preço e custo
- Calculator, Budgets (uso básico), Cost Explorer (console), Anomaly Detection, Migration Evaluator e a geração do CUR são **gratuitos** ou de custo muito baixo (nuances: Budgets cobra a partir do 3º orçamento, cerca de US$ 0,10 por orçamento por dia, e a API do Cost Explorer custa US$ 0,01 por requisição).
- Compute Optimizer: recomendações básicas gratuitas; ampliadas (enhanced infrastructure metrics, para EC2, Auto Scaling e RDS) com custo por recurso por hora.
- Trusted Advisor: checagens completas dependem do plano de suporte (veja também: AWS Trusted Advisor no domínio de custos e suporte).

## O que o professor falou
🎓 **Aula 4:** separou as ferramentas: **Budgets** = alertas; **Cost Explorer** = visualizar custo ao longo do tempo (histórico, projeção, redimensionamento); **Pricing Calculator** = estimar (sem conta AWS); **CUR** = fatura do cartão de crédito (mais detalhado). Questões da live: histórico/projeção → Cost Explorer; estimar TCO → Calculator; alertas de limite → Budgets; redimensionamento sem custo → Cost Explorer.

## Como a prova cobra
- **E-mail ao gasto real atingir 80%** → Budgets (Simulado 1). Distratores: Cost Explorer, Calculator.
- **Gráficos de custos dos últimos meses por serviço** → Cost Explorer (Simulado 1).
- **Estimar antes de criar** → Calculator (Simulado 2).
- **Relatório mais detalhado no S3** → CUR (Simulado 4).
- **Redimensionar instâncias com baixo uso** → Compute Optimizer (Simulado 06); **ou Cost Explorer + Compute Optimizer** quando pedem duas.
- ⚠️ Pegadinha: Trusted Advisor entra como "recomenda economia" mas não alerta de limite.

## Para explicar em voz alta (30 a 60 segundos)
"Eu separo as ferramentas por momento. Antes de criar, estimo na Pricing Calculator. Enquanto rodo, o Budgets me avisa de limite e o Anomaly Detection acusa gasto estranho. Depois, o Cost Explorer mostra o histórico em gráficos e o CUR traz tudo linha por linha. Para otimizar, o Compute Optimizer e o Trusted Advisor sugerem melhorias."

## Teste-se
**P:** Qual ferramenta estima custo de algo que ainda não existe?
**R:** Pricing Calculator.

**P:** Qual avisa ao passar de um limite?
**R:** AWS Budgets.

**P:** Qual mostra histórico e previsão em gráficos?
**R:** Cost Explorer.

**P:** Qual é a fatura mais detalhada, no S3?
**R:** Cost and Usage Report.

**P:** Qual detecta gasto fora do padrão com ML?
**R:** Cost Anomaly Detection.

# AWS Cost Explorer

> Domínio 4 · Tarefa 4.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 32 questões do banco
> Busca: AWS Cost Explorer, Explorador de Custos, previsão de custos, redimensionamento, rightsizing, histórico de gastos

## Em uma frase
Cost Explorer é a ferramenta visual para **ver, entender e gerenciar custos e uso ao longo do tempo**, com histórico, previsão e recomendações.

## Explicando como se fosse para um amigo
É o **extrato do banco com gráficos**: mostra para onde foi o dinheiro nos últimos meses, por serviço, por conta, por tag, e ainda projeta como deve ser o mês que vem. Se o Budgets é o alarme, o Cost Explorer é o **relatório** que você abre para entender o que aconteceu e por quê.

## Como funciona
- Interface **visual** com gráficos de barras, pilha, pizza e linha, e **download em CSV**.
- **Histórico** (por padrão, os últimos 13 meses mais o mês atual) e **previsão** de custos futuros (a doc atual diz até 18 meses; a prova costuma falar em 12).
- **Filtros e agrupamentos**: período, mês ou dia, serviço, tipo de instância, Região, conta, tag, tipo de uso.
- **Relatórios prontos**: custo por serviço, por conta, uso de RIs e de Savings Plans (utilização e cobertura).
- **Recomendações de redimensionamento (rightsizing):** aponta instâncias EC2 subutilizadas ou grandes demais que podem ser menores, **sem custo adicional**.
- **Recomendações de compra** de Reserved Instances e Savings Plans.
- Precisa ser **habilitado** na primeira vez, e os dados aparecem após algumas horas (até 24 h).
- Faz parte do **AWS Billing and Cost Management**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "visualizar, entender e gerenciar custos e uso ao longo do tempo" | Cost Explorer |
| "gráficos dos custos dos últimos meses, por serviço" | Cost Explorer |
| "padrões históricos e projeções" / "previsão de custos futuros" | Cost Explorer |
| "recomendações de redimensionamento sem custo adicional" | Cost Explorer |
| "filtrar por serviço, instância, Região" | Cost Explorer |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Cost Explorer x Budgets | Explorer **analisa** o passado e projeta; Budgets **alerta** por limite |
| Cost Explorer x Pricing Calculator | Explorer olha o que **já foi gasto**; Calculator estima o que **ainda não existe** |
| Cost Explorer x CUR | CUR é o dado bruto mais detalhado (no S3); Explorer é a visão em gráficos |
| Cost Explorer x Compute Optimizer | Os dois dão rightsizing; Compute Optimizer usa ML e analisa também EBS e Lambda |

## Preço e custo
- Usar o Cost Explorer **no console é gratuito**. Consultas pela **API** custam **US$ 0,01 por requisição paginada**.
- As recomendações de rightsizing e de compra **não têm custo adicional**.
- Dados mais detalhados (por hora ou por recurso, dos últimos 14 dias) e histórico de vários anos precisam ser habilitados à parte (conferir se há custo: a doc não deixa o valor claro).

## O que o professor falou
🎓 **Aula 4:** Ferramenta **visual** para **visualizar, entender e gerenciar** custos e uso **ao longo do tempo** (histórico). "Sempre que a pergunta disser isso, é o Cost Explorer." Tem **inúmeros filtros**, vários gráficos e **download em CSV**. Também aparece em **projeção de custos futuros** e em **recomendações de redimensionamento** sem custo adicional (ex.: T2 micro caro e gargalando, considerar outro tipo). Questões da live: **histórico e projeção → Cost Explorer**; **redimensionamento sem custo → Cost Explorer**.

## Como a prova cobra
- **Gráficos dos custos dos últimos meses filtrados por serviço** → Cost Explorer (Simulado 1).
- **Quais ferramentas fazem previsões de custos futuros automaticamente?** → Cost Explorer (Forms).
- **Oportunidades de redimensionamento do EC2 (duas)** → Cost Explorer e Compute Optimizer (2º Simulado).
- **Descobrir quais serviços causaram o aumento** → Cost Explorer.
- ⚠️ Pegadinha: "e-mail ao atingir 80%" é Budgets, não Cost Explorer; "estimar antes de criar" é Calculator.

## Para explicar em voz alta (30 a 60 segundos)
"O Cost Explorer é onde eu olho meus gastos passados em gráficos: filtro por serviço, por mês, por conta, e baixo em CSV. Ele também projeta os custos futuros e recomenda redimensionar instâncias grandes demais, sem custo extra. Ele mostra o que aconteceu; para ser avisado de um limite, uso o Budgets, e para estimar antes de criar, o Pricing Calculator."

## Teste-se
**P:** Qual ferramenta mostra o histórico de custos com gráficos?
**R:** Cost Explorer.

**P:** O Cost Explorer faz previsão de custo?
**R:** Sim, projeta custos futuros.

**P:** Que recomendação ele dá sem custo adicional?
**R:** Redimensionamento (rightsizing) de instâncias EC2 subutilizadas.

**P:** Quem alerta ao passar de um limite: Cost Explorer ou Budgets?
**R:** Budgets.

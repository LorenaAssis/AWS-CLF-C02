# Savings Plans (Compute, EC2 Instance e SageMaker)

> Domínio 4 · Tarefa 4.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 12 questões do banco
> Busca: Savings Plans, Compute Savings Plans, EC2 Instance Savings Plans, SageMaker Savings Plans, compromisso de gasto por hora

## Em uma frase
Savings Plans é um desconto em troca de se comprometer a gastar um valor em dólar por hora durante 1 ou 3 anos, com mais flexibilidade que as Reserved Instances.

## Explicando como se fosse para um amigo
Imagine um **plano de celular com franquia**: você promete gastar R$ 100 por mês e, em troca, paga menos por minuto, independente de qual aparelho usar. A Reserved Instance seria "pago por aquele aparelho específico". O Savings Plans diz: "gasto X por hora, não importa em qual instância, desde que dentro das regras do plano". O que acima do compromisso é cobrado a preço normal (On-Demand).

## Como funciona
- Você assume um **compromisso de gasto por hora** (US$/hora) por **1 ou 3 anos**.
- Cobre uso até o valor comprometido com preço reduzido; o excedente vai a On-Demand.
- Mesmas **3 formas de pagamento**: No Upfront, Partial Upfront, All Upfront.

| Tipo | O que cobre | Flexibilidade |
|---|---|---|
| **Compute Savings Plans** | EC2, AWS Fargate e AWS Lambda | **Máxima**: qualquer família, tamanho, Região, SO e tenancy; desconto de até 66% |
| **EC2 Instance Savings Plans** | EC2 de uma **família numa Região** | Muda tamanho, SO e tenancy dentro da família; desconto maior, até 72% |
| **SageMaker Savings Plans** | Uso do Amazon SageMaker | Para cargas de machine learning |

- Os planos podem ser comprados no Cost Explorer, que também **recomenda** o valor ideal de compromisso.
- O Compute Savings Plans pode ser migrado para outra Região, outra família ou até para Fargate/Lambda sem recomprar.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "compromisso de uso por hora em dólar" | Savings Plans |
| "flexibilidade de família e Região" | Compute Savings Plans |
| "cobre Lambda e Fargate" | Compute Savings Plans |
| "carga 24x7 com foco em custo, quer flexibilidade" | Savings Plans |
| "machine learning, SageMaker" | SageMaker Savings Plans |

## Não confunda com
| Termo | Diferença que decide |
|---|---|
| Savings Plans x Reserved Instances | RI é presa a uma configuração; SP é compromisso de gasto e mais flexível. O desconto máximo é parecido |
| Compute x EC2 Instance | Compute é mais flexível e menor desconto; EC2 Instance fixa família e Região e dá mais desconto |
| Savings Plans x Spot | Spot não tem compromisso, mas pode ser interrompido; SP nunca é interrompido |
| Savings Plans x Budgets (SP coverage) | O Budgets só **monitora** utilização e cobertura dos planos |

## Preço e custo
- Paga-se a **tarifa por hora comprometida**, usada ou não. Uso acima do compromisso é On-Demand; uso abaixo gera desperdício.
- Escolha a forma de pagamento como nas RIs: All Upfront dá o maior desconto.
- No Organizations, o desconto pode ser compartilhado entre contas (veja também: AWS Organizations e faturamento consolidado).
- Dica de custo: comece pelo uso mínimo estável, não pelo pico.

## O que o professor falou
🎓 **Aula 4:** Savings Plans é para carga **24x7** (apps tipo iFood/Uber) com foco em custo. **Compromisso de gasto por hora** por 1 ou 3 anos, **mais flexível que a Reserved**, com as mesmas 3 formas de pagamento. Ele comparou tudo com o On-Demand e destacou que a diferença para a Reserved é a flexibilidade.

## Como a prova cobra
- **Compromisso de 1 ou 3 anos com flexibilidade de família e Região** → Compute Savings Plans (Simulado 2). Distratores: Dedicated Hosts, On-Demand, Spot.
- **Compromisso inicial de uso contínuo, produção, custo mais baixo (duas)** → Savings Plans e Instâncias Reservadas (1º Simulado). Distratores: On-Demand, Hosts Dedicados, Spot.
- ⚠️ Pegadinha: laboratório de 3 horas por semana oferece Compute Savings Plan como distrator; compromisso para uso baixo não compensa.

## Para explicar em voz alta (30 a 60 segundos)
"Savings Plans é como prometer gastar uma quantia por hora durante um ou três anos, em troca de desconto. Diferente da Reserved Instance, que prende a uma instância específica, o Compute Savings Plans vale para qualquer família, Região, e ainda cobre Fargate e Lambda. Se eu gastar acima do compromisso, o resto é On-Demand. Uso quando a carga é constante e quero flexibilidade."

## Teste-se
**P:** O compromisso do Savings Plans é em quê?
**R:** Em valor gasto por hora (US$/hora), por 1 ou 3 anos.

**P:** Qual tipo é o mais flexível?
**R:** Compute Savings Plans.

**P:** O Compute Savings Plans cobre Lambda?
**R:** Sim, além de EC2 e Fargate.

**P:** O que acontece com o uso acima do compromisso?
**R:** É cobrado como On-Demand.

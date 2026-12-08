# AWS Savings Plans e AWS Compute Optimizer: otimização de computação (em 1 página)

> Domínio 3 · Tarefa 3.3 (preço detalhado: Domínio 4 · Tarefa 4.1) · Prioridade: ⭐⭐ (cai bastante) · Aparece em ~9 questões do banco (Compute Optimizer) e dezenas de Savings Plans
> Busca: Savings Plans, Planos de economia, Compute Optimizer, rightsizing, dimensionamento correto, redimensionamento

## Em uma frase
**Savings Plans** reduzem o preço da computação em troca de compromisso de uso; o **Compute Optimizer** analisa o uso e recomenda o **tamanho certo** dos recursos.

## Explicando como se fosse para um amigo
Pense em um **celular**. O **Savings Plans** é o **plano mensal com fidelidade**: você se compromete a gastar um valor por hora durante 1 ou 3 anos e paga mais barato. O **Compute Optimizer** é o **consultor que olha sua conta** e diz: "você paga um plano de 100 GB e usa 10 GB, troque por um menor" ou "você está no limite, suba um nível". Um corta o **preço**, o outro acerta o **tamanho**. Os dois juntos evitam desperdício.

## Como funciona
**AWS Savings Plans**
- **Compromisso de gasto por hora** (em dólares por hora) por **1 ou 3 anos**, em troca de desconto frente ao On-Demand (até 72% nos EC2 Instance Savings Plans e até 66% nos Compute Savings Plans).
- **Compute Savings Plans**: o mais **flexível**; vale para EC2 de qualquer família, tamanho, Região ou SO, e também para **Fargate** e **Lambda**.
- **EC2 Instance Savings Plans**: desconto maior, preso a uma **família** em uma **Região**.
- Formas de pagamento: **No Upfront, Partial Upfront, All Upfront**.
- É **mais flexível que a Reserved Instance**, que amarra a uma configuração de instância.
- Detalhes e comparação de preço: **Domínio 4** e 08-modelos-de-compra-ec2.

**AWS Compute Optimizer**
- Serviço de **recomendação baseado em aprendizado de máquina** que analisa métricas de utilização (CloudWatch).
- Recomenda **tamanhos e configurações ideais** para **instâncias EC2, grupos do Auto Scaling, volumes EBS, funções Lambda** e outros (como Fargate).
- Mostra recursos **superdimensionados** (pagando a mais) e **subdimensionados** (com risco de desempenho).
- Conceito que ele demonstra: **rightsizing** (dimensionamento correto/redimensionamento). Deve ser **contínuo**, não uma vez só.
- Outros serviços que ajudam a achar oportunidades de rightsizing: **AWS Cost Explorer** (recomendações de redimensionamento) e **Trusted Advisor** (recursos subutilizados).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "compromisso de uso por 1 ou 3 anos com flexibilidade de família e Região" | Compute Savings Plans |
| "tarifa horária com desconto" por mais de um ano, carga contínua | Savings Plans |
| "recomendar tamanhos ideais para EC2, EBS e Lambda" | AWS Compute Optimizer |
| "dimensionamento correto", "redimensionamento", "rightsizing" | Compute Optimizer (conceito: redimensionamento) |
| "recursos subutilizados para economizar" | Trusted Advisor ou Compute Optimizer |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Savings Plans x Reserved Instances | Savings Plans: compromisso de **gasto/hora**, mais flexível. RI: configuração de instância |
| Savings Plans x Spot | Savings Plans: **compromisso** e estabilidade. Spot: **sem compromisso, pode ser interrompido** |
| Compute Optimizer x Trusted Advisor | Compute Optimizer: **dimensionar recursos** de computação. Trusted Advisor: **boas práticas** de custo, segurança, desempenho, limites |
| Compute Optimizer x Cost Explorer | Cost Explorer: **analisa custos** e mostra histórico e projeção. Compute Optimizer: **recomenda configuração** |
| Compute Optimizer x Auto Scaling | Auto Scaling muda a **quantidade** em tempo real. Compute Optimizer **sugere o tamanho** com base no histórico |
| Compute Optimizer x CloudWatch | CloudWatch **coleta métricas**; o Compute Optimizer **usa** essas métricas para recomendar |

## Preço e custo
- **Savings Plans**: não há taxa; o que muda é a tarifa por hora, mais baixa pelo compromisso. Você paga o compromisso mesmo que use menos.
- **Compute Optimizer**: **recomendações básicas sem custo adicional**; métricas de infraestrutura estendidas (histórico maior) são **pagas** (ampliam o histórico analisado de 14 dias para até 3 meses).

## Segurança e responsabilidade compartilhada
Não se aplica de forma específica. As recomendações são **sugestões**: o cliente decide e executa a mudança.

## O que o professor falou
🎓 **Aula 4:** **Savings Plans** = carga 24x7, foco em custo, **compromisso de gasto por hora**, 1 ou 3 anos, **mais flexível que a Reserved**, com as mesmas três formas de pagamento. **Compute Optimizer** não foi citado; o conceito de **desempenho/rightsizing** apareceu no **Trusted Advisor** (Aula 2): "sua EC2 usa um T2 micro, um tipo médio ficaria melhor".

## Como a prova cobra
- Qual serviço **analisa utilização e recomenda tamanhos** para EC2, EBS e Lambda → **Compute Optimizer** (distratores: Artifact, Health Dashboard, CloudTrail).
- Que conceito de nuvem o Compute Optimizer demonstra → **redimensionamento (rightsizing)**, não elasticidade nem alcance global.
- Identificar **oportunidades de redimensionamento** (escolha dois) → **Cost Explorer e Compute Optimizer**.
- Carga contínua com desconto horário → **Savings Plans** (distratores: Auto Scaling, Graviton, Hosts Dedicados).
- Rightsizing deve ser feito **de forma contínua**, não uma vez só.

## Para explicar em voz alta (30 a 60 segundos)
"Para otimizar computação eu uso duas coisas. O Savings Plans é um compromisso de gasto por hora por um ou três anos, em troca de desconto, e é mais flexível que a Reserved Instance. O Compute Optimizer olha o meu uso real e me diz se a instância EC2, o volume ou a Lambda estão grandes ou pequenos demais, que é o rightsizing. Um reduz o preço, o outro acerta o tamanho."

## Teste-se
**P:** Que serviço recomenda o tamanho ideal de instâncias EC2?
**R:** AWS Compute Optimizer.

**P:** Que conceito o Compute Optimizer demonstra?
**R:** Rightsizing (dimensionamento correto).

**P:** O que o Savings Plans exige do cliente?
**R:** Um compromisso de gasto por hora por 1 ou 3 anos.

**P:** Qual Savings Plan é o mais flexível?
**R:** Compute Savings Plans.

**P:** O rightsizing deve ser feito uma vez só?
**R:** Não, de forma contínua.

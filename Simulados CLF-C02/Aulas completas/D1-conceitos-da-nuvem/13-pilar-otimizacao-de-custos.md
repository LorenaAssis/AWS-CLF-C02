# Pilar Otimização de custos (Cost Optimization)

> Domínio 1 · Tarefa 1.2 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 13 questões do banco
> Busca: Otimização de custos, modelo de consumo, medir a eficiência, analisar gastos, Cost Explorer, recursos ociosos

## Em uma frase
Otimização de custos é **entregar valor ao negócio pelo menor preço**, sabendo onde o dinheiro está sendo gasto e evitando o gasto desnecessário.

## Explicando como se fosse para um amigo
Pense na conta de luz de casa. Quem otimiza custos olha a fatura item a item, descobre que deixou o ar ligado o dia todo, desliga o que não usa, e paga só pelo que consome em vez de assinar um plano gigante. Não é cortar tudo: é **cortar o desperdício sem perder o que importa**.

O problema que resolve: contas de nuvem que crescem sem ninguém saber por quê, recursos esquecidos ligados e máquinas maiores que o necessário.

## Como funciona
Princípios de design:
- **Implementar a gestão financeira da nuvem:** ter equipe e processo para cuidar dos custos (FinOps).
- **Adotar um modelo de consumo:** pagar só pelo que usar, ligar e desligar conforme a necessidade.
- **Medir a eficiência geral:** acompanhar custo versus resultado entregue ("se não mede, paga caro", como disse o professor).
- **Parar de gastar com trabalho pesado sem diferencial:** deixar a AWS cuidar de data center e usar serviços gerenciados.
- **Analisar e atribuir os gastos:** saber quem gasta o quê, por projeto ou equipe (tags, contas separadas).

Práticas comuns: desligar instâncias paradas, **rightsizing** (ajustar o tamanho ao uso real), automatizar com Auto Scaling, escolher modelos de preço adequados (Reserved Instances, Savings Plans, Spot, veja Domínio 4).

Serviços ligados (detalhe no Domínio 4): **AWS Cost Explorer**, **AWS Budgets**, **AWS Cost and Usage Report**, **AWS Pricing Calculator**, **AWS Compute Optimizer**, **AWS Trusted Advisor**, **AWS Cost Allocation Tags** 
## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "eliminar recursos ociosos e pagar apenas pelo necessário" | Otimização de custos |
| "modelo de consumo, pagar pelos recursos usados" | Otimização de custos |
| "analisar onde os gastos estão concentrados" | Otimização de custos (Cost Explorer) |
| "atribuir gastos às equipes ou projetos" | Otimização de custos |
| "desligar instâncias que não são mais necessárias" | Otimização de custos |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Otimização de custos x Sustentabilidade | Custos: dinheiro. Sustentabilidade: meio ambiente e energia. Desligar recursos ajuda os dois, o enunciado indica qual (menciona "energia" ou "pegada de carbono" para Sustentabilidade). |
| Otimização de custos x Eficiência de performance | Custos: gastar menos. Performance: recurso certo para desempenho. |
| Otimização de custos x Excelência operacional | Automatizar reduz erro (operacional); desligar ocioso reduz gasto (custos). |
| Despesa variável (vantagem) x pilar | A vantagem é uma característica da nuvem; o pilar é a prática de projeto. |
| Cost Explorer x Budgets | Explorer analisa gastos. Budgets alerta quando passa do limite. |

## Preço e custo
O pilar fala de preço, mas **não tem preço**. Ferramentas como Cost Explorer têm interface gratuita (a API é paga: US$ 0,01 por requisição), Budgets permite orçamentos com alertas (detalhes no Domínio 4) e o Cost Explorer oferece recomendações de rightsizing sem custo adicional (confirmado em questão do banco).

## Segurança e responsabilidade compartilhada
A AWS entrega medição e ferramentas. O cliente decide o que ligar, o tamanho, quando desligar e como etiquetar. Gastar bem é responsabilidade sua.

## O que o professor falou
🎓 **Aula 1:** objetivo: **saber onde o dinheiro está sendo gasto**, evitar gasto desnecessário e entregar valor pelo menor custo. Princípios: adotar o **modelo baseado em consumo**, **medir a eficiência** ("se não mede, paga caro") e **analisar gastos**. **Aula 4:** ferramentas de custo (Budgets, Cost Explorer, Pricing Calculator, Cost and Usage Report) e questões como "recomendações de redimensionamento sem custo adicional" = Cost Explorer.

## Como a prova cobra
- Empresa revisa a arquitetura para eliminar recursos ociosos e pagar só pelo necessário → **Otimização de custos**.
- Prática recomendada pelo pilar → **adotar um modelo de consumo**, pagando pelos recursos usados.
- Ações que aplicam o pilar (escolha duas) → usar o **Cost Explorer** para analisar gastos e **desligar instâncias desnecessárias**.
- Pegadinha: desligar ambientes de teste para reduzir **consumo de energia** é Sustentabilidade, não custos.

## Para explicar em voz alta (30 a 60 segundos)
"Otimização de custos é entregar o resultado gastando o mínimo possível, sem desperdício. Os princípios são: pagar só pelo que usar, medir a eficiência, saber quem gasta o quê, e deixar a AWS cuidar do trabalho pesado. Na prática desligo o que está parado, ajusto o tamanho das instâncias e acompanho tudo no Cost Explorer e no Budgets. Quando a pergunta fala em dinheiro, é custos; se falar em energia e meio ambiente, é sustentabilidade."

## Teste-se
**P:** Qual princípio fala de pagar só pelo uso? / **R:** Adotar um modelo de consumo.
**P:** Que serviço ajuda a analisar onde os gastos estão concentrados? / **R:** AWS Cost Explorer.
**P:** O que é rightsizing? / **R:** Ajustar o tamanho do recurso ao uso real.
**P:** Desligar recursos para reduzir o consumo de energia é qual pilar? / **R:** Sustentabilidade.
**P:** Cite uma forma de atribuir gastos a equipes. / **R:** Tags de alocação de custos ou contas separadas.

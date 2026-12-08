# Pilar Eficiência de desempenho (Performance Efficiency)

> Domínio 1 · Tarefa 1.2 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 20 questões do banco
> Busca: Eficiência de performance, Eficiência de desempenho, serverless, experimentar, tecnologias como serviços, global em minutos

## Em uma frase
Eficiência de desempenho é **usar os recursos de computação de forma eficiente** para atender aos requisitos e **manter essa eficiência conforme a demanda e a tecnologia mudam**.

## Explicando como se fosse para um amigo
Pense em escolher o transporte certo: bicicleta para o mercado da esquina, ônibus para o trabalho, avião para outro país. Usar um caminhão para buscar pão desperdiça, usar bicicleta para mudança não dá conta. E, de vez em quando, vale olhar se surgiu um meio melhor (um modelo novo). Esse pilar é escolher **o recurso certo para a carga certa** e **reavaliar** com frequência.

O problema que resolve: sistemas lentos por recurso mal escolhido ou tecnologia ultrapassada, e times que perdem tempo montando o que já existe pronto.

## Como funciona
Princípios de design:
- **Democratizar tecnologias avançadas:** consumir IA, bancos especializados e outras tecnologias complexas como **serviços gerenciados**, em vez de construir do zero.
- **Tornar-se global em minutos:** implantar em várias Regiões para reduzir a latência dos usuários.
- **Usar arquiteturas sem servidor (serverless):** a AWS gerencia os servidores (AWS Lambda, Fargate, DynamoDB).
- **Experimentar com mais frequência:** testar tipos de instância e serviços, medir e comparar, sem custo de capital.
- **Considerar a afinidade mecânica:** escolher a tecnologia que combina com a forma como você usa os dados e o sistema.

Na prática: escolher o **tipo de instância EC2** certo (otimizada para computação, memória, armazenamento), usar **Amazon CloudFront** para cache, **Amazon ElastiCache** para acelerar leituras, **AWS Compute Optimizer** para recomendar recursos, revisar lançamentos novos periodicamente e **monitorar** o desempenho (Amazon CloudWatch).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "escolher o recurso mais adequado a cada carga", "revisar novos tipos de instância" | Eficiência de performance |
| "usar serverless" | Eficiência de performance |
| "implantar em várias Regiões para reduzir a latência" | Eficiência de performance |
| "consumir tecnologias complexas como serviços gerenciados" | Eficiência de performance |
| "experimentar com frequência", "manter o desempenho conforme a demanda muda" | Eficiência de performance |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Eficiência de performance x Confiabilidade | Performance: velocidade e recurso certo. Confiabilidade: falha e recuperação. |
| Eficiência de performance x Otimização de custos | Performance: atender ao desempenho. Custos: gastar menos. Podem se confundir em "usar o recurso certo", mas o foco decide. |
| Eficiência de performance x Sustentabilidade | Ambos falam de eficiência, mas sustentabilidade fala de energia e impacto ambiental. |
| Princípio "global em minutos" | É vantagem da nuvem (tópico 3) **e** princípio deste pilar. |
| Performance x elasticidade | Elasticidade é uma característica da nuvem; o pilar é a prática de projeto. |

## Preço e custo
O pilar não tem custo próprio. Escolher bem o recurso pode reduzir custo (menos desperdício) ou aumentá-lo (mais desempenho). É um trade-off. Serverless reduz o custo de ociosidade, pois você paga pela execução.

## Segurança e responsabilidade compartilhada
A AWS oferece a variedade de tipos de recursos e serviços. Escolher, testar, medir e revisar é do cliente. No serverless a AWS cuida de mais camadas, mas o código, o acesso e os dados continuam do cliente.

## O que o professor falou
🎓 **Aula 1:** objetivo: usar recursos de TI de forma eficiente e manter o desempenho quando a demanda aumenta. Princípios: **tornar-se global em minutos**, usar **arquitetura serverless** e **experimentar com frequência**. Questão ao vivo: entre os pilares (escolha duas), Eficiência de performance e Excelência operacional eram as certas.

## Como a prova cobra
- Equipe revisa novos tipos de instância e serviços para escolher o recurso mais adequado → **Eficiência de performance**.
- Práticas alinhadas (escolha duas) → implantar em várias Regiões para reduzir latência e **consumir tecnologias complexas como serviços gerenciados**.
- Revisar periodicamente a carga e adotar novas tecnologias para manter a eficiência → **Eficiência de performance**.
- Pegadinha: eliminar recursos ociosos para pagar menos é **Otimização de custos**.

## Para explicar em voz alta (30 a 60 segundos)
"Eficiência de desempenho é usar o recurso certo para cada carga e manter isso ao longo do tempo. Os princípios são: usar tecnologias avançadas como serviço em vez de construir, ficar global em minutos para reduzir latência, usar serverless e experimentar bastante, porque na nuvem testar é barato. Se o enunciado fala em escolher o tipo de instância certo ou revisar novas opções, é esse pilar."

## Teste-se
**P:** Qual princípio fala de baixa latência para usuários em vários países? / **R:** Tornar-se global em minutos.
**P:** Serverless pertence a qual pilar como princípio? / **R:** Eficiência de performance.
**P:** Escolher o tipo de instância certo é de que pilar? / **R:** Eficiência de performance.
**P:** Diferença entre este pilar e Otimização de custos? / **R:** Um foca no desempenho adequado; o outro em gastar menos.
**P:** Por que experimentar é fácil na nuvem? / **R:** Os recursos são sob demanda e sem investimento antecipado.

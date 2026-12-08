# AWS Well-Architected Framework: visão geral, Well-Architected Tool e como os 6 pilares se relacionam

> Domínio 1 · Tarefa 1.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 40 questões do banco (Well-Architected Tool em 2)
> Busca: Well-Architected, Well-Architected Framework, Well-Architected Tool, pilar, princípio de design, carga de trabalho

## Em uma frase
O **AWS Well-Architected Framework** é o conjunto de boas práticas da AWS para projetar e operar cargas de trabalho na nuvem, organizado em **6 pilares**; a **AWS Well-Architected Tool** é a ferramenta que ajuda a revisar a sua carga de trabalho contra essas práticas.

## Explicando como se fosse para um amigo
Pense no manual de construção de uma casa: a casa precisa ser segura, durável, confortável, econômica e ecológica, e ainda dar para fazer reformas sem derrubar tudo. O Well-Architected é esse manual para sistemas. Os pilares são os seis critérios de qualidade. A Tool é o engenheiro que visita sua obra com um checklist e entrega um relatório de pontos de melhoria.

O professor disse que este é "o assunto que mais cai". Leva tempo para decorar, mas rende ponto certo.

## Como funciona
- **Os 6 pilares:** Excelência operacional, Segurança, Confiabilidade, Eficiência de performance (desempenho), Otimização de custos e Sustentabilidade (o mais novo).
- **Carga de trabalho (workload):** o conjunto de recursos e código que entrega valor (um site, uma aplicação).
- **Cada pilar tem:** objetivo, **princípios de design** e boas práticas. A prova cobra nome, objetivo e princípios.
- **Princípios gerais que atravessam os pilares:** automatizar, mudanças pequenas e reversíveis, componentes fracamente acoplados (falha não "cascateia"), serviços gerenciados e serverless, recursos descartáveis, escalar horizontalmente, testar falhas de propósito (Game Day).
- **AWS Well-Architected Tool:** serviço gratuito no console da AWS. Você responde perguntas sobre sua carga de trabalho, ele compara com as boas práticas e mostra **riscos e plano de melhoria**. Pode registrar marcos e comparar revisões ao longo do tempo.
- **Lentes (lenses):** extensões do framework para áreas específicas, como serverless, SaaS, machine learning, IA generativa, IoT, análise de dados e migração (lista do catálogo oficial atual).

**Como os pilares se relacionam:** não existe a melhor escolha de todos ao mesmo tempo. Eles conversam e às vezes competem:
- Mais redundância (Confiabilidade) costuma custar mais (Otimização de custos).
- Mais controles de acesso (Segurança) pode exigir mais processo (Excelência operacional).
- Usar mais capacidade para ganhar velocidade (Eficiência de performance) pode piorar o consumo de energia (Sustentabilidade).
- A arquitetura boa é a que **equilibra** os pilares para o objetivo do negócio.

| Pilar | Pergunta-chave |
|---|---|
| Excelência operacional | Como opero e melhoro? |
| Segurança | Como protejo? |
| Confiabilidade | Como me recupero e continuo no ar? |
| Eficiência de performance | Como uso o recurso certo e mantenho o desempenho? |
| Otimização de custos | Como evito gasto desnecessário? |
| Sustentabilidade | Como reduzo o impacto ambiental? |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "revisar a carga de trabalho em relação às melhores práticas" | AWS Well-Architected Tool |
| "pilar", "princípio de design" | Well-Architected Framework |
| "mudanças pequenas, frequentes e reversíveis" | Excelência operacional |
| "recuperação automática" | Confiabilidade |
| "avaliar a preparação para migrar" | (cuidado) pode ser CAF; veja tópico 15 |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Well-Architected Framework x Well-Architected Tool | Framework = as práticas e os 6 pilares. Tool = ferramenta que revisa a sua carga. |
| Well-Architected x CAF | Well-Architected projeta uma **carga de trabalho**. CAF guia a **adoção da nuvem** pela organização (6 perspectivas). Os dois têm "6", mas não são o mesmo. |
| Well-Architected Tool x Trusted Advisor | Tool revisa a arquitetura por perguntas. Trusted Advisor inspeciona a **conta** (custo, limites, segurança). |
| Pilares x "elasticidade", "agilidade", "estabilidade" | Estes **não** são pilares. |

## Preço e custo
A AWS Well-Architected Tool **não tem custo** (a AWS confirma: sem cobrança adicional pela ferramenta). Os recursos que você melhora a partir das recomendações é que geram custos.

## Segurança e responsabilidade compartilhada
O framework é um guia; aplicar as recomendações é do cliente. A AWS fornece o framework, a ferramenta e os serviços; a decisão e a implementação são suas.

## O que o professor falou
🎓 **Aula 1:** "o assunto que mais cai"; citou uma colega que teve 7 questões de Well-Architected na prova. Quer que você saiba **nome, objetivo e princípios de design** de cada pilar. Também citou princípios gerais: escalabilidade vertical e horizontal, recursos descartáveis, automação, baixo acoplamento ("não ao monolito"), serverless e Game Day / Chaos Monkey (Netflix). **Aula 2:** disse que o material de Well-Architected e CAF é importantíssimo. **Aula 4:** indicou os vídeos de cada pilar no mural.

## Como a prova cobra
- Ferramenta que revisa a carga de trabalho contra o Well-Architected e sugere melhorias → **AWS Well-Architected Tool**.
- Quais são pilares (escolha duas) → Eficiência de performance e Excelência operacional; distratores: estabilidade, elasticidade.
- Empresa planeja migrar e quer analisar a preparação: uma questão do banco (Simulado 03) marca o Well-Architected Framework como resposta (o gabarito do banco é duvidoso: avaliar a preparação para migrar é o AWS CAF, que tem a avaliação de prontidão em 47 capacidades; o Well-Architected revisa cargas já desenhadas). Esse gabarito já foi corrigido no seu banco de questões.
- Pegadinha: confundir Tool (revisa) com Trusted Advisor (verifica a conta).

## Para explicar em voz alta (30 a 60 segundos)
"O Well-Architected Framework é o guia da AWS para projetar sistemas bons na nuvem, dividido em seis pilares: excelência operacional, segurança, confiabilidade, eficiência de performance, otimização de custos e sustentabilidade. Cada pilar tem princípios de design. Os pilares se equilibram: por exemplo, mais redundância dá confiabilidade mas custa mais. E existe a Well-Architected Tool, uma ferramenta gratuita no console que revisa a minha carga de trabalho e aponta riscos."

## Teste-se
**P:** Quais são os 6 pilares? / **R:** Excelência operacional, Segurança, Confiabilidade, Eficiência de performance, Otimização de custos e Sustentabilidade.
**P:** Que ferramenta revisa minha carga de trabalho contra o framework? / **R:** AWS Well-Architected Tool.
**P:** Elasticidade é um pilar? / **R:** Não.
**P:** Cite um exemplo de trade-off entre pilares. / **R:** Mais redundância melhora a confiabilidade mas aumenta o custo.
**P:** Qual a diferença entre Well-Architected e CAF? / **R:** Well-Architected projeta uma carga de trabalho (pilares); CAF guia a adoção da nuvem pela empresa (perspectivas).

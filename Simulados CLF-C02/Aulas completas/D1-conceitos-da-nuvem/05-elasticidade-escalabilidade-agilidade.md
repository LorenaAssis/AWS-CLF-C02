# Elasticidade x escalabilidade x agilidade (e "parar de adivinhar capacidade")

> Domínio 1 · Tarefa 1.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 37 questões do banco
> Busca: elasticidade, escalabilidade, agilidade, adivinhar a capacidade, Auto Scaling, escalar horizontalmente, scale out, pico de demanda

## Em uma frase
**Escalabilidade** é conseguir crescer para suportar mais carga; **elasticidade** é crescer **e encolher** automaticamente conforme a demanda; **agilidade** é obter e descartar recursos rapidamente; e tudo isso permite **parar de adivinhar a capacidade**.

## Explicando como se fosse para um amigo
Pense num elástico de cabelo: estica quando precisa e volta ao tamanho normal depois. Isso é elasticidade. Já escalabilidade é a prateleira que você consegue ampliar: ela cresce, mas ninguém prometeu que volta. E agilidade é a velocidade com que você consegue montar a prateleira nova.

Antes da nuvem, uma loja comprava servidores para o pico da Black Friday e ficava com 90% deles ociosos o resto do ano (ou comprava de menos e o site caía). Era chute. Na nuvem você mede e ajusta sob demanda: **pare de adivinhar**.

## Como funciona
- **Escalabilidade vertical (scale up):** trocar por uma máquina maior (mais CPU e memória). Tem limite e costuma exigir reinício.
- **Escalabilidade horizontal (scale out):** adicionar mais instâncias iguais atrás de um balanceador de carga. É o padrão da nuvem e também reduz o impacto de falhas.
- **Elasticidade:** a capacidade **segue a demanda**, para cima e para baixo, automaticamente. O serviço clássico é o **Amazon EC2 Auto Scaling**; também ajudam Elastic Load Balancing, DynamoDB com on-demand e serviços serverless como AWS Lambda.
- **Agilidade:** provisionar e desprovisionar recursos em minutos, com esforço mínimo. Permite experimentar e descartar sem prejuízo.
- **Parar de adivinhar a capacidade:** é a vantagem nº 3 da nuvem e a consequência da elasticidade: nada de comprar para o pior caso.
- Em Confiabilidade (Well-Architected), "parar de adivinhar capacidade" também é um princípio de design.

| Conceito | Pergunta que responde | Exemplo |
|---|---|---|
| Escalabilidade | Consigo crescer? | Adicionar instâncias para mais usuários |
| Elasticidade | Cresce **e volta** sozinho? | Auto Scaling no pico e fora dele |
| Agilidade | Consigo obter rápido? | Ambiente de teste em minutos |
| Alta disponibilidade | Continua no ar se algo falhar? | Várias AZs (tópico próprio) |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "aumentar e diminuir conforme a demanda", "picos", "Black Friday" | Elasticidade |
| "adquirir recursos quando precisar e liberar quando não precisar" | Elasticidade |
| "eliminar capacidade subutilizada de CPU" | Elasticidade |
| "adicionar mais instâncias atrás de um balanceador" | Escalabilidade horizontal |
| "trocar por instância maior" | Escalabilidade vertical |
| "criar ambientes em minutos", "experimentar rapidamente" | Agilidade |
| "estimar mal a demanda" | Parar de adivinhar a capacidade |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Elasticidade x escalabilidade | Elasticidade inclui **reduzir** automaticamente. Escalabilidade só promete crescer. |
| Elasticidade x alta disponibilidade | Elasticidade fala de **demanda**; alta disponibilidade fala de **falha**. |
| Agilidade x elasticidade | Agilidade é rapidez de obter recursos; elasticidade é ajuste automático da quantidade. |
| Vertical x horizontal | Vertical: máquina maior. Horizontal: mais máquinas. |
| Auto Scaling x rightsizing | Auto Scaling muda a **quantidade**; rightsizing muda o **tamanho** da instância. |

## Preço e custo
A elasticidade é o que faz o custo acompanhar a demanda: no pico você paga mais, fora dele paga menos, sem capacidade ociosa. O próprio EC2 Auto Scaling não tem cobrança adicional; você paga pelos recursos que ele cria e pelo monitoramento do CloudWatch. Veja também: CapEx x OpEx, economia de escala e TCO.

## Segurança e responsabilidade compartilhada
Configurar o Auto Scaling (regras, limites, mínimos e máximos) é do cliente. A AWS entrega a infraestrutura onde as instâncias sobem. Cuidado com o custo: um limite máximo mal definido pode gerar conta alta.

## O que o professor falou
🎓 **Aula 1:** "Pare de adivinhar a capacidade" explicado como "não precisa de achismo": aumenta e diminui recursos conforme a demanda. Exemplos dele: Magazine Luiza na Black Friday com muitas máquinas EC2, Auto Scaling e balanceador; servidor Dell de R$ 30 mil sem pronta entrega contra um EC2 em 2 a 3 minutos (agilidade). Também citou **escalabilidade vertical e horizontal** como princípios de design.

## Como a prova cobra
- Loja virtual com pico na Black Friday e pouco movimento no resto do mês, capacidade deve aumentar e diminuir automaticamente → **elasticidade**.
- Característica que ajuda a eliminar capacidade subutilizada de CPU → **elasticidade**.
- Empresa que superdimensionava ou subdimensionava por estimar mal → **parar de adivinhar a capacidade**.
- Adicionar mais instâncias EC2 idênticas atrás de um balanceador → **escalabilidade horizontal (scale out)**.
- Agilidade: provisionar e desprovisionar rápido com esforço mínimo → agilidade. Distrator: "modelo pré-pago" (é despesa variável).
- Pegadinha: "resistir a falhas com tempo de inatividade mínimo" é **alta disponibilidade**, não elasticidade.

## Para explicar em voz alta (30 a 60 segundos)
"Escalabilidade é conseguir crescer quando a carga aumenta, seja com uma máquina maior ou com mais máquinas. Elasticidade é um passo além: a capacidade cresce e também encolhe sozinha seguindo a demanda, como o Auto Scaling no pico de vendas. Agilidade é a rapidez de conseguir um recurso, em minutos em vez de semanas. Juntas, essas ideias me permitem parar de adivinhar quanto vou precisar: pago pelo que uso e não deixo máquina parada."

## Teste-se
**P:** Qual conceito descreve crescer e reduzir a capacidade conforme a demanda? / **R:** Elasticidade.
**P:** Qual a diferença entre escalar na vertical e na horizontal? / **R:** Vertical usa uma máquina maior; horizontal adiciona mais máquinas.
**P:** Qual serviço aplica elasticidade em instâncias EC2? / **R:** Amazon EC2 Auto Scaling.
**P:** "Criar ambiente de teste em minutos" é qual vantagem? / **R:** Velocidade e agilidade.
**P:** Elasticidade resolve falha de data center? / **R:** Não, isso é alta disponibilidade (várias AZs).

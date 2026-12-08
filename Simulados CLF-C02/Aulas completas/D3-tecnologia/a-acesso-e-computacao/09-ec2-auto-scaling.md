# Amazon EC2 Auto Scaling

> Domínio 3 · Tarefa 3.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em ~14 questões do banco
> Busca: Auto Scaling, EC2 Auto Scaling, grupo de Auto Scaling, Auto Scaling Group, ASG, elasticidade, scale out, scale in

## Em uma frase
O EC2 Auto Scaling **adiciona e remove instâncias EC2 automaticamente** conforme a demanda, mantendo a aplicação disponível e o custo sob controle.

## Explicando como se fosse para um amigo
Pense em um **supermercado**. Num dia normal, abrem 3 caixas. Na véspera de Natal, a fila cresce e o gerente abre mais 10. Quando a fila some, fecha os caixas extras. Ninguém paga funcionário parado e ninguém espera na fila. O Auto Scaling é esse gerente: **abre e fecha caixas (instâncias)** sozinho.

O problema que resolve: prever o tráfego é difícil. Se você compra máquinas para o pico, desperdiça dinheiro o resto do ano. Se compra para o dia normal, o site cai na **Black Friday**. O Auto Scaling dá **elasticidade**: capacidade acompanha a demanda. E, de brinde, **substitui instâncias com defeito**.

## Como funciona
- **Auto Scaling Group (ASG)**: o grupo de instâncias gerenciado. Você define **mínimo, desejado e máximo** de instâncias.
- **Launch template** (modelo de execução; antes havia "launch configuration"): diz **como lançar** cada instância (AMI, tipo, security group, par de chaves, user data).
- **Horizontal**: muda a **quantidade** de instâncias (scale **out** = mais, scale **in** = menos). Não muda o tamanho de cada uma (isso é vertical).
- **Políticas de escala:**
  - **Dinâmica**: reage a métricas. A mais comum é **target tracking** (ex.: manter a CPU média em 50%). Também step e simple scaling.
  - **Agendada (scheduled)**: aumenta em horários conhecidos (toda sexta às 18h).
  - **Preditiva (predictive)**: aprende o padrão e se antecipa.
- Os **alarmes do Amazon CloudWatch** disparam as ações de escala (por exemplo, CPU acima de um limite).
- **Verificação de integridade**: instância doente é **encerrada e substituída**.
- Pode distribuir instâncias por **várias AZs**, dando alta disponibilidade.
- Trabalha **junto com o Elastic Load Balancing**: o ASG cria as instâncias e o balanceador reparte o tráfego entre elas (veja 10-elastic-load-balancing).
- Pode combinar modelos de compra (por exemplo On-Demand + Spot), em um mesmo grupo (confirmado na doc de grupos com vários tipos e opções de compra).
- Há também o **AWS Auto Scaling** (serviço que ajusta outros recursos, como DynamoDB e ECS), mas o foco da prova é o do **EC2**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "adicionar e remover instâncias automaticamente conforme a demanda" | EC2 Auto Scaling |
| "elasticidade", "picos de acesso", "Black Friday" | EC2 Auto Scaling (com ELB) |
| "escalar horizontalmente", "scale out", "scale in" | Auto Scaling |
| "com base na utilização da CPU" | Alarme do CloudWatch acionando Auto Scaling |
| "substituir instância com defeito automaticamente" | Auto Scaling (health check) |
| "aumentar em horários conhecidos" | Escala agendada |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Auto Scaling x Elastic Load Balancing | Auto Scaling muda a **quantidade** de instâncias. ELB **divide o tráfego** entre elas |
| Escalar horizontal x vertical | Auto Scaling é **horizontal** (mais instâncias), não aumenta o tamanho da instância |
| Auto Scaling x CloudWatch | CloudWatch **mede e alarma**. Auto Scaling **age** (cria/remove) |
| Auto Scaling x Spot | Spot é modelo de compra. Auto Scaling é a automação da quantidade |
| EC2 Auto Scaling x Lambda | Lambda já escala sozinha; no EC2 você precisa configurar o Auto Scaling |

## Preço e custo
O **EC2 Auto Scaling não tem cobrança própria**: você paga pelas instâncias EC2 (e CloudWatch, volumes etc.) que ele cria. Ele **economiza** ao desligar o que não precisa no vale da demanda.

## Segurança e responsabilidade compartilhada
O cliente define o launch template (AMI, security groups, IAM role) e as regras de escala. Escalar sem limite máximo pode gerar custo inesperado: defina o máximo. A AWS fornece o serviço e a infraestrutura.

## O que o professor falou
🎓 **Aula 1:** "aumenta e diminui automaticamente as instâncias conforme a demanda"; **scaling out** aumenta, **scaling in** diminui. Exemplo-chave: **Black Friday** com muitas máquinas EC2 + **Auto Scaling + balanceador**, e o exemplo da Magazine Luiza. 🎓 **Aula 2:** o **CloudWatch** com alarme pode **acionar o Auto Scaling** (aumentar ou diminuir instâncias).

## Como a prova cobra
- Serviço que **adiciona e remove instâncias EC2 automaticamente** → **EC2 Auto Scaling** (distratores: ELB, CloudFront, Route 53).
- "Ajustar dinamicamente a diversas cargas" → **EC2 Auto Scaling** (distrator: Spot).
- Escalar por **CPU** → **alarme do CloudWatch** inicia a ação (distratores: SNS, SQS, Systems Manager).
- "Mais instâncias idênticas atrás de um balanceador" → **escalabilidade horizontal (scale out)**.
- Pegadinha: ⚠️ uma alternativa diz "aumentar ou diminuir o **tamanho** das instâncias": errado, o Auto Scaling muda a **quantidade**.

## Para explicar em voz alta (30 a 60 segundos)
"O Auto Scaling cria e remove instâncias EC2 sozinho conforme a demanda. Eu defino um grupo com mínimo e máximo de instâncias e um modelo de como lançá-las. Quando a CPU sobe, um alarme do CloudWatch manda criar mais máquinas; quando desce, ele remove. Assim eu aguento a Black Friday sem pagar por servidor parado o ano todo. Junto com o balanceador de carga, que reparte o tráfego, eu também ganho alta disponibilidade. O serviço é grátis, pago só as instâncias."

## Teste-se
**P:** O Auto Scaling muda o tamanho ou a quantidade das instâncias?
**R:** A quantidade (escala horizontal).

**P:** O que dispara a escala por uso de CPU?
**R:** Um alarme do CloudWatch.

**P:** Como o Auto Scaling trata uma instância com defeito?
**R:** Encerra e substitui por uma nova.

**P:** Que parâmetros definem os limites do grupo?
**R:** Mínimo, desejado e máximo de instâncias.

**P:** Quanto custa o EC2 Auto Scaling?
**R:** Nada pelo serviço; paga-se pelas instâncias e recursos usados.

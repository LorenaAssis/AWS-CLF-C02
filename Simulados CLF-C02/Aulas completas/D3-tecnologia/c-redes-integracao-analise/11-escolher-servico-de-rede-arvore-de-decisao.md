# Como escolher o serviço de rede: CloudFront x Global Accelerator x Route 53 x Transit Gateway

> Domínio 3 · Tarefa 3.5 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 37 questões do banco (termo CloudFront; Route 53 em 22, Global Accelerator em 11, Transit Gateway em 11)
> Busca: CloudFront, Global Accelerator, Route 53, Transit Gateway, qual serviço de rede, latência

## Em uma frase
Cada um destes serviços resolve **um problema diferente** (guardar cópia perto do usuário, melhorar o caminho, resolver o nome ou interligar redes); a questão se decide pela **palavra-chave**.

## Explicando como se fosse para um amigo
Pense em uma empresa de entregas:
- **Route 53:** o **atendimento telefônico**, que diz para qual endereço mandar cada pedido.
- **CloudFront:** os **mini-depósitos** espalhados pelas cidades, com cópias dos produtos.
- **Global Accelerator:** a **via expressa** privada, com um endereço fixo de entrada, até a matriz.
- **Transit Gateway:** a **central de distribuição** que liga todas as filiais entre si.

Se você souber qual é o problema (nome, cópia, caminho ou ligação entre redes), acerta a questão.

## Como funciona: árvore de decisão
Faça as perguntas nesta ordem:

1. **O objetivo é conectar redes privadas entre si (VPCs, data center)?**
   - Muitas VPCs e redes locais por um hub → **Transit Gateway**.
   - Só duas VPCs → VPC peering.
   - Local à AWS → VPN ou Direct Connect (veja o tópico de conexão local).
2. **O objetivo é fazer o usuário da internet chegar mais rápido à aplicação?**
   - Conteúdo que pode ficar em **cache** (site, imagem, vídeo, arquivo) → **CloudFront**.
   - **Sem cache**, precisa de **IP estático**, TCP/UDP, ou **failover rápido** multirregional → **Global Accelerator**.
3. **O objetivo é traduzir um nome em IP ou escolher o destino por regra (latência, país, saúde)?** → **Route 53**.
4. **Precisa expor um serviço de forma privada a outras contas/VPCs?** → **PrivateLink**.
5. **Precisa dar saída à internet para a sub-rede privada?** → **NAT gateway**.

Eles se **combinam**: Route 53 aponta o domínio para o CloudFront, que busca na origem (ALB) dentro da VPC.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "conteúdo estático", "CDN", "cache", "pontos de presença" | CloudFront |
| "IPs estáticos", "rede global da AWS", "failover rápido", "TCP/UDP" | Global Accelerator |
| "DNS", "registrar domínio", "latência/geolocalização/failover" por nome | Route 53 |
| "hub", "centenas de VPCs" | Transit Gateway |

## Não confunda com (quadro-resumo)
| | CloudFront | Global Accelerator | Route 53 | Transit Gateway |
|---|---|---|---|---|
| Resolve o quê | Entrega de conteúdo | Caminho até a aplicação | Nome para IP | Conexão entre redes |
| Guarda cache? | **Sim** | Não | Não | Não |
| IP estático? | Não (usa nomes) | **Sim (2)** | Não se aplica | Não se aplica |
| Protocolos | HTTP/HTTPS | TCP/UDP | DNS | Qualquer (rede) |
| Onde atua | Edge locations | Edge locations + rede global | Servidores DNS globais | Dentro/entre Regiões |
| Tráfego | Usuário da internet | Usuário da internet | Consulta de nome | Redes privadas |

## Preço e custo
- **CloudFront:** dados de saída e requisições.
- **Global Accelerator:** taxa fixa por hora + prêmio por GB.
- **Route 53:** domínio, zona, consultas e health checks.
- **Transit Gateway:** hora de attachment + GB.

## Segurança e responsabilidade compartilhada
O AWS Shield protege CloudFront, Global Accelerator e Route 53 contra DDoS; o WAF integra ao CloudFront. A configuração (regras, rotas, acessos) é do cliente.

## O que o professor falou
🎓 **Aula 1:** CloudFront é a CDN com pontos de presença; Route 53 é o DNS que também vende domínios e tem política de roteamento.
🎓 **Aula 2:** "CloudFront é o serviço de 3 letras: CDN." O Shield Advanced protege EC2, ELB, CloudFront, Global Accelerator e Route 53.

## Como a prova cobra
- "Usuários no mundo, conteúdo estático, baixa latência" → **CloudFront** (distratores: EBS, Direct Connect).
- "IPs estáticos de entrada e redirecionamento rápido de TCP entre Regiões" → **Global Accelerator**.
- "Rotear usuários por latência com DNS" → **Route 53**.
- "Centenas de VPCs e redes locais, hub central" → **Transit Gateway**.
- ⚠️ A pegadinha clássica: as três descrições "cache perto do usuário", "roteamento por latência e geografia" e "balancear entre destinos" aparecem juntas como alternativas em "O que o CloudFront oferece?". Só a primeira é do CloudFront.
- ⚠️ Para **mover terabytes** com internet lenta, nenhum dos quatro serve: é Snowball.

## Para explicar em voz alta (30 a 60 segundos)
"Primeiro identifico o problema. Se é traduzir o nome do site em IP e escolher o destino, é o Route 53. Se é entregar conteúdo mais rápido guardando cópias perto do usuário, é o CloudFront. Se preciso de IP fixo e um caminho melhor, sem cache, ou failover rápido, é o Global Accelerator. E se o problema é ligar muitas redes privadas, é o Transit Gateway. Na prática eles trabalham juntos."

## Teste-se
**P:** Qual dos quatro guarda cache?
**R:** O CloudFront.

**P:** Qual fornece IPs estáticos?
**R:** O Global Accelerator.

**P:** Qual é o DNS?
**R:** O Route 53.

**P:** Qual interliga centenas de VPCs?
**R:** O Transit Gateway.

**P:** O enunciado fala "TCP e UDP, jogo online, IP fixo". Qual?
**R:** Global Accelerator.

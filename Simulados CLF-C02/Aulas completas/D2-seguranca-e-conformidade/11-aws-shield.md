# AWS Shield (Standard x Advanced, DRT)

> Domínio 2 · Tarefa 2.4 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 40 questões do banco
> Busca: AWS Shield, Shield Standard, Shield Advanced, DDoS, negação de serviço, DRT, Shield Response Team

## Em uma frase
O AWS Shield protege suas aplicações contra ataques **DDoS** (negação de serviço distribuída): o **Standard** vem grátis em toda conta; o **Advanced** é pago e traz a equipe de resposta (DRT) e proteção de custos.

## Explicando como se fosse para um amigo
Um DDoS é como mil pessoas (na verdade, bots) entrando ao mesmo tempo no seu restaurante só para ocupar as mesas, e os clientes de verdade não conseguem entrar. O **Shield Standard** é o segurança básico do prédio, que já vem com o aluguel e barra as multidões mais comuns. O **Shield Advanced** é contratar uma **empresa de segurança especializada, 24 horas**, com plantonista que atende quando o ataque é grande e ainda cobre o prejuízo da conta extra que o ataque causaria.

## Como funciona
| | **Shield Standard** | **Shield Advanced** |
|---|---|---|
| Custo | **Gratuito**, ligado **automaticamente** em toda conta | **Pago** (assinatura mensal a partir de US$ 3.000 por mês, com compromisso de 1 ano, mais taxa de transferência de dados) |
| Proteção | Ataques mais comuns nas **camadas 3 e 4** (rede e transporte) | Proteção ampliada, detecção e mitigação avançadas, inclusive para a camada 7 junto com o WAF |
| Suporte | Sem equipe dedicada | **24x7** com acesso ao **DRT** (equipe de resposta a DDoS da AWS) |
| Custo extra do ataque | Não cobre | **Proteção de custos**: crédito pelo aumento de cobrança causado por um ataque |
| Recursos protegidos | Serviços da AWS em geral | **EC2, Elastic Load Balancing, CloudFront, Global Accelerator e Route 53** |
| WAF | Cobra à parte | Inclui o uso do **AWS WAF** sem custo para os recursos protegidos (dentro de um limite alto de requisições, hoje 50 bilhões por mês) |

Mais pontos:
- **DDoS:** ataque que usa **muitos computadores** (bots) para sobrecarregar e derrubar uma aplicação.
- O Shield **mitiga volume** de tráfego. Ele **não lê conteúdo** de requisições web: SQL injection e XSS são com o AWS WAF.
- O DRT é o time de especialistas que ajuda durante o ataque (para a prova do CLF, o nome é DRT).
- Combinação clássica: **Shield + WAF + CloudFront** na frente da aplicação.
- Para gerenciar Shield Advanced em várias contas, usa-se o AWS Firewall Manager.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "DDoS", "negação de serviço" | **AWS Shield** |
| "ativado automaticamente, sem custo adicional" | **Shield Standard** |
| "acesso à equipe de resposta a DDoS", "DRT" | **Shield Advanced** |
| "proteção contra picos de custo causados por ataque" | **Shield Advanced** |
| "suporte 24x7 durante ataques" | **Shield Advanced** |
| "proteger EC2, ELB, CloudFront, Route 53" avançado | **Shield Advanced** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Shield x WAF | Shield: **volume** de tráfego (DDoS). WAF: **conteúdo** da requisição (SQL injection, XSS, países) |
| Shield Standard x Advanced | Standard: grátis e automático. Advanced: pago, DRT, 24x7, proteção de custos |
| Shield x GuardDuty | Shield **mitiga** DDoS. GuardDuty **detecta** ameaças e alerta |
| Shield x security group | SG filtra por IP e porta, não é anti-DDoS |
| Shield Advanced x plano de suporte | Ter Business Support não dá o DRT: você precisa do Shield Advanced (e de plano de suporte Business ou Enterprise para acionar o DRT) |

## Preço e custo
- **Standard: sem custo**.
- **Advanced: assinatura mensal** com compromisso de 1 ano (o professor não citou valores; hoje a partir de US$ 3.000 por mês por conta pagadora) e taxas de uso de dados (transferência de saída). Em compensação, há **proteção de custos** (só com o compromisso de 1 ano cumprido) e o WAF incluso para os recursos protegidos.

## Segurança e responsabilidade compartilhada
A AWS opera a proteção de rede e o Standard. O cliente decide **contratar o Advanced**, proteger os recursos certos e desenhar a aplicação para absorver picos (Auto Scaling, CloudFront).

## O que o professor falou
🎓 **Aula 2:** Shield protege contra **DDoS** (atacante com servidores e bots). **Standard** é grátis em toda conta, protege os ataques mais comuns nas **camadas 3 e 4**. **Advanced** é pago, com suporte **24x7** e acesso à **equipe de resposta a DDoS (DRT)**, e protege EC2, balanceadores, CloudFront, Global Accelerator e Route 53. Macete: **"DRT" = Shield Advanced.** Questão: empresa com plano Business Support que precisa de acesso à DRT → **Shield Advanced**. Reapareceu na **Aula 4** com a mesma pergunta. Na **Aula 1** citou o exemplo dos "milhares de bots".

## Como a prova cobra
- "DDoS ativado automaticamente, sem custo para todos" → **Shield Standard**.
- "Proteção avançada, acesso à equipe de resposta, proteção contra picos de custo" → **Shield Advanced**.
- "Proteger aplicação web contra requisições maliciosas e ataques DDoS (escolha dois)" → **Shield e WAF**.
- "Bloquear SQL injection" → **WAF**, não Shield (Shield aparece como distrator).
- ⚠️ Pegadinha: "plano Business Support" no enunciado. A resposta continua sendo Shield Advanced, o plano de suporte não dá o DRT.

## Para explicar em voz alta (30 a 60 segundos)
"Shield é a proteção contra DDoS, quando milhares de bots tentam derrubar meu site. O Standard já vem de graça em toda conta e cobre os ataques mais comuns de rede e transporte. O Advanced é pago e traz proteção extra, atendimento 24 horas, a equipe de resposta a DDoS da AWS e proteção contra o custo extra do ataque. O Shield cuida do volume, quem filtra conteúdo malicioso é o WAF."

## Teste-se
**P:** Qual versão do Shield já vem em toda conta?
**R:** O Standard, gratuito.

**P:** O que significa DRT?
**R:** Equipe de resposta a DDoS da AWS, parte do Shield Advanced.

**P:** O Shield bloqueia SQL injection?
**R:** Não, isso é do WAF.

**P:** Cite três recursos que o Shield Advanced protege.
**R:** EC2, balanceadores de carga, CloudFront, Global Accelerator, Route 53 (três quaisquer).

**P:** O que é DDoS?
**R:** Ataque distribuído de negação de serviço, com muitos bots derrubando uma aplicação.

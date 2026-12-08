# AWS Global Accelerator

> Domínio 3 · Tarefa 3.5 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 11 questões do banco
> Busca: Global Accelerator, IP estático, anycast, rede global da AWS, failover

## Em uma frase
O AWS Global Accelerator dá **dois IPs estáticos** para a sua aplicação e leva o tráfego dos usuários pela **rede global da AWS** até o endpoint saudável mais próximo.

## Explicando como se fosse para um amigo
Sem ele, o seu usuário atravessa a internet pública inteira, cheia de congestionamentos, até chegar à sua aplicação. Com o Global Accelerator, é como uma **rodovia expressa privada**: o usuário entra na rodovia na entrada mais próxima dele (uma edge location) e dali segue pela rede de fibra da própria AWS até o destino. E tem um GPS que, se um destino cair, desvia na hora para outro que esteja funcionando, mesmo em outra Região.

Diferente do CloudFront, ele **não guarda cópias** do conteúdo: só melhora o **caminho**.

## Como funciona
- Fornece **2 endereços IP estáticos anycast**, que não mudam. Úteis quando clientes precisam liberar IPs fixos em firewall.
- O tráfego entra pela **edge location mais próxima** e viaja pela **rede global da AWS**, com menos saltos e mais estabilidade que a internet pública.
- **Endpoints possíveis:** Application Load Balancer, Network Load Balancer, instâncias EC2 e Elastic IPs, em uma ou **várias Regiões**.
- **Health checks** contínuos: se o endpoint falha, o tráfego muda para outro saudável em segundos (failover rápido).
- Funciona com **TCP e UDP** (por isso serve a jogos, VoIP, IoT e aplicações não-HTTP).
- Pode dividir o tráfego entre Regiões por porcentagem.
- Integra com o AWS Shield (proteção contra DDoS).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "endereços IP estáticos de entrada" | Global Accelerator |
| "rede global da AWS" para melhorar desempenho | Global Accelerator |
| "failover rápido", "multirregional", "alta disponibilidade" | Global Accelerator |
| "tráfego TCP ou UDP", "jogos", "VoIP" | Global Accelerator |
| "melhora o desempenho enviando tráfego pela infraestrutura de rede mundial da AWS" | Global Accelerator |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Amazon CloudFront | CloudFront faz **cache** de conteúdo (HTTP); Global Accelerator só melhora o caminho e dá IP fixo |
| Amazon Route 53 | Route 53 devolve nomes/IPs via **DNS** (e DNS pode ficar em cache); GA usa IPs fixos e reage em segundos |
| S3 Transfer Acceleration | Acelera **uploads para o S3** |
| Elastic Load Balancing | Distribui dentro de uma Região; GA leva o tráfego até a Região certa (e ao ELB) |
| AWS Transit Gateway | Interliga redes privadas, não otimiza acesso de usuários da internet |

## Preço e custo
- **Taxa fixa por hora** por acelerador, mais **prêmio de transferência de dados** (por GB, na direção dominante do tráfego, DT-Premium). A taxa fixa é de cerca de US$ 0,025 por hora por acelerador, cobrada mesmo se desabilitado, até ele ser excluído.
- Não há cobrança por cache, pois não existe cache.

## Segurança e responsabilidade compartilhada
- **AWS:** a rede global e a proteção base contra DDoS (Shield Standard).
- **Cliente:** configurar endpoints, health checks e as regras de acesso das aplicações.

## O que o professor falou
🎓 **Aula 2:** ao falar do AWS Shield Advanced, destacou que ele protege **EC2, balanceadores de carga, CloudFront, Global Accelerator e Route 53**. O Global Accelerator em si não foi detalhado.

## Como a prova cobra
- "IPs estáticos de entrada e redirecionamento rápido de tráfego TCP entre Regiões pela rede global da AWS" → **Global Accelerator**. ⚠️ Distratores: CloudFront (cache), S3 Transfer Acceleration, Site-to-Site VPN.
- "Serviço que melhora o desempenho da rede enviando tráfego pela infraestrutura de rede mundial da AWS" → **Global Accelerator**. Distratores: route table, VPC, Transit Gateway.
- "Aplicações altamente disponíveis com failover rápido para multirregião e multi-AZ" → **Global Accelerator**. Distratores: WAF, Direct Connect, Shield.
- "Quais afirmações sobre edge locations estão corretas?" → o GA usa as bordas como **pontos de entrada** na rede global.

## Para explicar em voz alta (30 a 60 segundos)
"O Global Accelerator me dá dois IPs fixos e coloca o usuário na rede privada da AWS já na borda mais próxima dele, em vez de deixá-lo na internet pública. O tráfego chega ao destino por um caminho mais rápido e estável. Se um endpoint cair, ele desvia para outro saudável, até em outra Região. Não faz cache: para cache eu uso o CloudFront."

## Teste-se
**P:** Quantos IPs estáticos o Global Accelerator fornece?
**R:** Dois, anycast.

**P:** Ele faz cache de conteúdo?
**R:** Não. Isso é o CloudFront.

**P:** Quais protocolos?
**R:** TCP e UDP.

**P:** Qual a vantagem sobre DNS para failover?
**R:** O IP é fixo e o redirecionamento é rápido, sem esperar cache de DNS.

**P:** Quando preferir Global Accelerator ao CloudFront?
**R:** Quando precisa de IP estático, tráfego não-HTTP ou failover multirregional rápido, sem cache.

# Amazon Route 53

> Domínio 3 · Tarefa 3.5 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 22 questões do banco
> Busca: Route 53, DNS, domínio, política de roteamento, health check, failover, latência

## Em uma frase
O Amazon Route 53 é o serviço de **DNS** da AWS: traduz nomes como `www.exemplo.com.br` em endereços IP, **registra domínios** e direciona usuários com políticas de roteamento e verificações de integridade.

## Explicando como se fosse para um amigo
O DNS é a **lista telefônica da internet**: você sabe o nome ("padaria do João") e ele te devolve o número. O Route 53 é essa lista, gerenciada pela AWS, altamente disponível e escalável. Além de traduzir nomes, ele pode decidir **qual endereço devolver** para cada pessoa: o servidor mais próximo, o que está saudável, ou um site reserva se o principal cair. É como uma telefonista inteligente que só passa a ligação para quem está atendendo.

O nome vem da **porta 53**, usada pelo DNS.

## Como funciona
- **Registro de domínios:** você pode comprar e renovar domínios (`.com`, `.com.br`, entre outros) no próprio Route 53.
- **Zona hospedada (hosted zone):** o "caderno" com os registros do seu domínio. Pode ser pública (internet) ou privada (dentro de VPCs).
- **Tipos de registro comuns:** A (nome para IPv4), AAAA (IPv6), CNAME (nome para outro nome), MX (e-mail) e o **registro Alias**, exclusivo da AWS, que aponta para recursos como CloudFront, ELB e S3 (e funciona no domínio raiz).
- **Políticas de roteamento:**
  - **Simples:** uma resposta, sem verificar saúde.
  - **Ponderado (weighted):** divide por porcentagem (ex.: 90% / 10%, bom para testar versão nova).
  - **Latência:** envia ao recurso de **menor latência** para o usuário.
  - **Failover:** principal e secundário; troca quando o health check do principal falha.
  - **Geolocalização:** pela **localização do usuário** (ex.: usuários do Brasil vão para o servidor brasileiro).
  - **Geoproximidade, multivalue e baseada em IP** também existem (raros na prova).
- **Health checks:** monitoram endpoints (HTTP, HTTPS, TCP) e retiram do DNS os que não respondem. Sustentam o failover.
- Funciona com recursos **dentro e fora** da AWS.
- A AWS declara **100% de disponibilidade** como compromisso de SLA para o serviço de DNS (há créditos de serviço se a disponibilidade mensal ficar abaixo de 100%).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "DNS", "traduzir nome de domínio em IP" | Route 53 |
| "registrar um domínio" 🎓 | Route 53 |
| "rotear por latência" | Política de latência |
| "enviar para site secundário em outra Região se o principal falhar" | Política de **failover** + health check |
| "direcionar por país ou localização do usuário" | Geolocalização |
| "dividir tráfego em porcentagens" | Ponderado |
| "serviço de DNS altamente disponível e escalável" | Route 53 |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Amazon CloudFront | CloudFront **guarda cache** e entrega conteúdo; Route 53 só **aponta o nome** |
| Elastic Load Balancing | ELB divide carga **entre instâncias**; Route 53 resolve nomes e escolhe o destino |
| AWS Global Accelerator | Dá **IPs estáticos** e usa a rede da AWS; não é DNS |
| AWS Transit Gateway / Direct Connect | Conectam **redes**; Route 53 não transporta dados |
| Amazon VPC | A rede em si, não o DNS público |

## Preço e custo
- **Domínio:** valor anual, conforme a extensão.
- **Zona hospedada:** valor mensal por zona.
- **Consultas DNS:** por milhão de consultas; políticas avançadas (latência, geo) custam um pouco mais.
- **Health checks:** valor mensal por verificação.

## Segurança e responsabilidade compartilhada
- **AWS:** disponibilidade da infraestrutura de DNS.
- **Cliente:** configurar registros corretos, políticas e health checks. O AWS Shield protege o Route 53 contra DDoS (veja Aula 2).

## O que o professor falou
🎓 **Aula 1:** Route 53 é o **DNS da AWS**, **também vende domínios** e trabalha com **política de roteamento**. Está na lista de serviços de redes ("VPC, Route 53, CloudFront, balanceador de carga").
🎓 **Aula 2:** o AWS Shield protege **EC2, balanceadores de carga, CloudFront, Global Accelerator e Route 53**.

## Como a prova cobra
- "Rotear usuários por latência com DNS gerenciado e altamente disponível" → **Route 53**. Distratores: Direct Connect, API Gateway, Transit Gateway.
- "Direcionar o tráfego para um site em outra Região quando os health checks indicam falha" → **roteamento de failover**. ⚠️ O roteamento simples **não verifica saúde**.
- "Qual serviço DNS traduz nomes em IPs e verifica a integridade dos endpoints?" → **Route 53**.
- "O que o CloudFront oferece?" traz a descrição de roteamento por latência e geografia como **distrator**: essa descrição é do Route 53.

## Para explicar em voz alta (30 a 60 segundos)
"O Route 53 é a lista telefônica da AWS: transforma o nome do meu site em IP. Também registra domínios. O diferencial é a política de roteamento: posso mandar o usuário para o servidor de menor latência, dividir o tráfego em porcentagens, escolher por país ou fazer failover, com health checks para saber quem está saudável. Ele não guarda cache nem leva o conteúdo; só diz para onde ir."

## Teste-se
**P:** O que significa DNS?
**R:** Sistema que traduz nomes de domínio em endereços IP. O Route 53 é o DNS da AWS.

**P:** Qual política envia o usuário ao recurso mais rápido para ele?
**R:** Roteamento por latência.

**P:** Qual política depende de health check para trocar para o site reserva?
**R:** Failover.

**P:** O Route 53 vende domínios?
**R:** Sim, faz o registro de domínios, além do DNS.

**P:** Route 53 ou CloudFront para entregar vídeos com baixa latência?
**R:** CloudFront (CDN). O Route 53 apenas resolve o nome.

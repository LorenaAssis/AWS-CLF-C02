# Elastic Load Balancing (ELB): Application, Network e Gateway Load Balancer

> Domínio 3 · Tarefa 3.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em ~12 questões do banco
> Busca: Elastic Load Balancing, ELB, Application Load Balancer, ALB, Network Load Balancer, NLB, Gateway Load Balancer, balanceador de carga

## Em uma frase
O Elastic Load Balancing **distribui o tráfego de entrada** entre vários destinos (como instâncias EC2) em uma ou mais AZs e só envia para os que estão saudáveis.

## Explicando como se fosse para um amigo
É o **recepcionista de uma clínica** com vários médicos. Cada paciente que chega é encaminhado a um médico livre, e se um médico saiu do consultório, ninguém é mandado para lá. Para quem chega, existe **uma porta só**, mesmo com muitos médicos atrás.

O problema que resolve: com um único servidor, um pico derruba o site e uma falha tira tudo do ar. Com o ELB na frente, o tráfego é **dividido para não sobrecarregar nenhuma máquina** e o sistema continua funcionando se uma falhar.

## Como funciona
- Cria um **ponto único de entrada** (um nome DNS) e reparte as requisições entre **destinos** (targets): instâncias EC2, contêineres, endereços IP, funções Lambda (no ALB).
- **Target group** (grupo de destino): conjunto de destinos para o qual o balanceador encaminha.
- **Verificação de integridade (health check)**: só manda tráfego para destinos **saudáveis**.
- **Multi-AZ**: distribui entre várias AZs, dando **alta disponibilidade**.
- Escala sozinho conforme o tráfego (é gerenciado pela AWS).
- Pode **encerrar HTTPS** (terminar o TLS) usando certificados do AWS Certificate Manager.
- Trabalha com o **Auto Scaling**: o ASG cria as máquinas e registra no balanceador.

**Os tipos que a prova cita:**
| Tipo | Camada | Protocolos | Melhor para |
|---|---|---|---|
| **Application Load Balancer (ALB)** | 7 (aplicação) | HTTP, HTTPS | sites e APIs; roteamento por **caminho da URL** ou **host**; microsserviços e contêineres |
| **Network Load Balancer (NLB)** | 4 (transporte) | TCP, UDP, TLS | **desempenho extremo**, latência ultrabaixa, milhões de requisições, **IP estático** |
| **Gateway Load Balancer (GWLB)** | 3 (rede) | IP (GENEVE) | colocar **appliances virtuais de terceiros** (firewall, inspeção de tráfego) no caminho |
| Classic Load Balancer | 4 e 7 | | | **geração anterior**, evite em novos projetos |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "distribuir o tráfego entre instâncias", "um único ponto de entrada", "não sobrecarregar" | Elastic Load Balancing |
| "encaminhar com base no caminho da URL", "aplicação web HTTP" | Application Load Balancer |
| "TCP/UDP", "alta performance", "latência ultrabaixa", "IP estático" | Network Load Balancer |
| "appliances virtuais", "firewall de terceiros", "inspeção" | Gateway Load Balancer |
| "somente destinos saudáveis", "várias AZs" | ELB com health checks |
| "filtrar SQL injection e XSS no balanceador" | AWS WAF no ALB |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| ELB x Auto Scaling | ELB **divide o tráfego**. Auto Scaling **cria/remove instâncias** |
| ELB x Route 53 | Route 53 é **DNS** (resolve nomes e roteia por política). ELB reparte requisições entre instâncias |
| ELB x CloudFront | CloudFront é **CDN** (cópias perto do usuário). ELB distribui para servidores de origem |
| ALB x NLB | ALB entende HTTP (camada 7); NLB trabalha com TCP/UDP (camada 4) e é mais rápido |
| ELB x AWS WAF | WAF **filtra** requisições maliciosas; ELB só **encaminha** |

## Preço e custo
Cobra por **hora de uso** do balanceador mais uma medida de **capacidade/tráfego processado** (como LCU, Load Balancer Capacity Units, unidades de capacidade do balanceador; no NLB é NLCU). Sem preço fixo a decorar. Quem não tem tráfego ainda paga a hora.

## Segurança e responsabilidade compartilhada
A AWS opera o serviço e o mantém escalável e disponível. O **cliente** configura **security groups**, listeners, certificados TLS e regras de roteamento, e decide o que fica exposto. O ELB ajuda a esconder as instâncias atrás de um ponto único.

## O que o professor falou
🎓 **Aula 1:** o **balanceador de carga divide o tráfego** entre as instâncias para **não sobrecarregar nenhuma**; exemplo da **Black Friday** com 200 máquinas EC2 + Auto Scaling + balanceador. Os tipos ALB, NLB e GWLB não foram detalhados pelo professor.

## Como a prova cobra
- Distribuir o tráfego entre instâncias em várias AZs e verificar a saúde delas → **Elastic Load Balancing** (distratores: Auto Scaling, EBS, Direct Connect).
- Aplicação web HTTP com roteamento por **caminho da URL** → **Application Load Balancer** (distratores: Network, Gateway, Global Accelerator).
- Eliminar pontos únicos de falha: instâncias em **várias AZs atrás de um ELB** (e banco Multi-AZ).
- Mais instâncias idênticas atrás de um balanceador → **escalabilidade horizontal**.
- Pegadinha: ⚠️ "Elastic Load Balancing" não está entre as formas de **conectar redes locais à VPC** (isso é VPN e Direct Connect).

## Para explicar em voz alta (30 a 60 segundos)
"O Elastic Load Balancing é o recepcionista que divide o tráfego entre várias instâncias e só manda para as saudáveis, em várias AZs. Assim ninguém fica sobrecarregado e, se uma máquina cai, o site continua. Tem três tipos: o Application, para HTTP e HTTPS e roteamento por URL; o Network, para TCP e UDP com altíssima performance; e o Gateway, para pôr appliances de terceiros, como firewalls, no caminho. Ele trabalha junto com o Auto Scaling: um cria as máquinas, o outro reparte o tráfego."

## Teste-se
**P:** Qual tipo de balanceador roteia por caminho da URL?
**R:** Application Load Balancer.

**P:** Qual tipo trabalha com TCP/UDP e latência ultrabaixa?
**R:** Network Load Balancer.

**P:** Para que serve o Gateway Load Balancer?
**R:** Para implantar e escalar appliances virtuais de terceiros, como firewalls.

**P:** O ELB cria novas instâncias quando o tráfego sobe?
**R:** Não, quem cria é o Auto Scaling; o ELB só divide o tráfego.

**P:** O que o health check faz?
**R:** Evita enviar tráfego a destinos que não estão saudáveis.

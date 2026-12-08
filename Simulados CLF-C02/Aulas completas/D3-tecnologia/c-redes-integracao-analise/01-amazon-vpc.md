# Amazon VPC (Virtual Private Cloud): sub-redes, rotas e CIDR

> Domínio 3 · Tarefa 3.5 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 50 questões do banco
> Busca: VPC, Virtual Private Cloud, sub-rede, subnet, tabela de rotas, route table, CIDR

## Em uma frase
A Amazon VPC é a sua rede virtual privada e isolada dentro da AWS, onde você escolhe a faixa de IPs, cria sub-redes e decide quem fala com quem.

## Explicando como se fosse para um amigo
Pense na AWS como um grande bairro e na VPC como o **seu condomínio fechado**. O condomínio tem muro (isolamento), ruas internas (as rotas) e quadras (as sub-redes). Algumas quadras dão para a rua principal (sub-rede **pública**, com saída para a internet). Outras ficam no fundo, sem portão para a rua (sub-rede **privada**). Quem define o endereço das casas, quais quadras existem e por onde se sai é você.

O problema que ela resolve: colocar servidores na nuvem **sem deixá-los soltos na internet**. Você monta a sua rede com as regras que quiser, como faria no data center da empresa.

## Como funciona
- **VPC é regional:** vive em uma Região e atravessa todas as Zonas de Disponibilidade (AZs) dela.
- **Sub-rede (subnet):** pedaço da VPC que fica em **uma única AZ**. Para ter alta disponibilidade, crie sub-redes em várias AZs.
- **Sub-rede pública:** a tabela de rotas dela tem uma rota para o **internet gateway**. As instâncias precisam de IP público (ou Elastic IP) para serem alcançadas.
- **Sub-rede privada:** **sem rota direta** para o internet gateway. Para sair para a internet (só saída), usa o **NAT gateway** (veja Internet Gateway x NAT Gateway).
- **Tabela de rotas (route table):** conjunto de regras "para este destino, mande por aqui". Toda sub-rede está associada a uma. Existe sempre a rota **local**, que liga as sub-redes da própria VPC entre si.
- **CIDR:** a notação que define a faixa de IPs, por exemplo `10.0.0.0/16`. O número depois da barra diz o tamanho: **quanto menor o número, maior a rede**. A VPC aceita de `/16` (cerca de 65 mil IPs) a `/28` (16 IPs). As sub-redes recebem pedaços da faixa da VPC (ex.: `10.0.1.0/24`).
- **VPC padrão (default VPC):** a AWS cria uma em cada Região da conta, com sub-redes públicas, para você começar rápido.
- **Faixas privadas comuns:** `10.0.0.0/8`, `172.16.0.0/12` e `192.168.0.0/16`.
- **Em cada sub-rede a AWS reserva 5 endereços IP** (confirmado na documentação: os 4 primeiros e o último endereço de cada bloco de sub-rede).
- **Segurança em duas camadas:** security group (na instância) e Network ACL (na sub-rede). Veja o tópico seguinte e o Domínio 2.
- **VPC Flow Logs:** registra informações sobre o tráfego que entra e sai das interfaces de rede (útil para investigar).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "rede virtual privada", "isolada logicamente" | Amazon VPC |
| "sub-rede pública ou privada" | Sub-redes da VPC |
| "regras de roteamento", "para onde o tráfego vai" | Tabela de rotas |
| "capturar informações sobre o tráfego de entrada e saída da VPC" | VPC Flow Logs |
| "componentes de uma VPC" | Sub-redes, tabelas de rotas, internet gateway, NAT gateway, security groups, NACLs |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Rede on-premises | A VPC fica **dentro da AWS**, em uma Região |
| Região / AZ | A VPC **usa** Regiões e AZs; a sub-rede mora em uma AZ |
| Security group / NACL | São filtros **dentro** da VPC, não a rede em si |
| Amazon API Gateway, AWS Storage Gateway, buckets S3 | Não são componentes da VPC (já caiu como distrator) |

## Preço e custo
- **A VPC em si é gratuita:** sub-redes, tabelas de rotas, security groups e NACLs não têm custo.
- Você paga pelos **recursos que coloca nela**: NAT gateway (por hora e por GB), VPC endpoints do tipo interface, VPN, Transit Gateway, IPs públicos em uso, transferência de dados entre AZs e para a internet.

## Segurança e responsabilidade compartilhada
- **AWS:** a infraestrutura física de rede e o isolamento entre clientes.
- **Cliente:** desenhar a rede, escolher o que fica público ou privado, configurar rotas, security groups e NACLs.

## O que o professor falou
🎓 **Aula 1:** a VPC está na lista de redes ("VPC, Route 53, CloudFront e balanceador de carga") e foi definida como **rede virtual privada dentro da AWS**, com redes, sub-redes e regras de acesso. Ele listou **VPC, Internet Gateway e NAT Gateway** entre os serviços **IaaS**, onde você tem controle da infraestrutura.

## Como a prova cobra
- "Quais itens são componentes de rede que o cliente configura dentro de uma VPC?" → **sub-redes e tabelas de rotas**. Distratores: pares de chaves do EC2, políticas de bucket, perfis do IAM.
- "Qual componente permite a comunicação entre a sub-rede pública e a internet?" → **internet gateway**. Distratores: peering, virtual private gateway, NACL.
- "O que é uma AZ?" → data centers isolados. ⚠️ O distrator "sub-rede privada criada pelo cliente" mistura os conceitos.
- "Qual serviço captura o tráfego de entrada e saída da VPC?" → **VPC Flow Logs**.

## Para explicar em voz alta (30 a 60 segundos)
"A VPC é a minha rede privada dentro da AWS, como um condomínio fechado. Eu escolho a faixa de IPs, em notação CIDR, e divido em sub-redes, cada uma em uma Zona de Disponibilidade. A tabela de rotas diz para onde o tráfego vai. Se a rota leva ao internet gateway, a sub-rede é pública. Se não leva, é privada, e só sai para a internet por um NAT gateway. A VPC é grátis; pago pelos recursos que coloco nela."

## Teste-se
**P:** Uma sub-rede pode ficar em mais de uma AZ?
**R:** Não. Cada sub-rede fica em uma única AZ; a VPC é que atravessa as AZs da Região.

**P:** O que torna uma sub-rede pública?
**R:** A tabela de rotas dela ter uma rota para o internet gateway.

**P:** Em `10.0.0.0/16` e `10.0.0.0/24`, qual rede é maior?
**R:** A `/16`. Quanto menor o número depois da barra, maior a faixa de IPs.

**P:** Quanto custa criar uma VPC?
**R:** Nada. Você paga pelos recursos dentro dela, como NAT gateway e VPN.

**P:** Qual ferramenta registra o tráfego de entrada e saída da VPC?
**R:** VPC Flow Logs.

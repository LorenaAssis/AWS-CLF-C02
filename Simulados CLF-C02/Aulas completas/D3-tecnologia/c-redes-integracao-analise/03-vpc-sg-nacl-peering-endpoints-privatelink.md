# VPC: security groups, Network ACLs, VPC Peering, VPC endpoints e AWS PrivateLink

> Domínio 3 · Tarefa 3.5 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 12 questões do banco (o termo "endpoint"; Network ACL aparece em 10, peering em 8 e PrivateLink em 8)
> Busca: security group, Network ACL, NACL, VPC peering, VPC endpoint, gateway endpoint, interface endpoint, PrivateLink

## Em uma frase
Security groups e NACLs **filtram** o tráfego; peering, endpoints e PrivateLink **criam caminhos privados** sem passar pela internet pública.

## Explicando como se fosse para um amigo
No condomínio da VPC, o **security group** é o porteiro de cada casa (decide quem entra naquela instância) e a **NACL** é a portaria da quadra (decide quem passa para a sub-rede inteira). Já o **peering** é uma passagem direta entre dois condomínios vizinhos. O **VPC endpoint** é um corredor interno até serviços da AWS, como o S3, sem sair para a rua. E o **PrivateLink** é uma porta exclusiva por onde só um serviço específico é oferecido a quem você autorizar.

## Como funciona
**Security group x Network ACL** (detalhes no Domínio 2, tópico de segurança de rede: veja também "Security groups e Network ACLs")
| | Security group | Network ACL |
|---|---|---|
| Nível | Instância (interface de rede) | Sub-rede |
| Estado | **Stateful** (a resposta volta sozinha) | **Stateless** (precisa de regra para a volta) |
| Regras | Só **permitem** | **Permitem e negam** |
| Avaliação | Todas as regras | Por número, da menor para a maior |

**VPC Peering**
- Conexão **direta entre duas VPCs**, na mesma conta, em contas diferentes ou em Regiões diferentes.
- **Não é transitiva:** se A liga com B e B liga com C, A **não** fala com C.
- As faixas de CIDR **não podem se sobrepor**.
- Boa para poucas VPCs. Para muitas, use o Transit Gateway.

**VPC endpoints** (acesso privado a serviços da AWS, sem internet, sem NAT e sem IP público)
- **Gateway endpoint:** só para **Amazon S3 e Amazon DynamoDB**. **Sem custo**. Funciona por uma rota na tabela de rotas.
- **Interface endpoint:** cria uma interface de rede (ENI) com IP privado na sua sub-rede; atende a **muitos serviços** da AWS. É baseado no PrivateLink e **é cobrado** (por hora e por GB).

**AWS PrivateLink**
- Tecnologia que expõe um serviço (seu ou de terceiros, do Marketplace) a outras VPCs e contas por um **endpoint privado**, sem internet, sem peering e sem se preocupar com CIDR sobreposto.
- É o que está por trás dos interface endpoints.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "bloquear o IP de um atacante no nível da sub-rede" | Network ACL (aceita negar) |
| "stateful", "só permite", "nível da instância" | Security group |
| "conectar duas VPCs" | VPC peering (ou Transit Gateway) |
| "acessar o S3 ou o DynamoDB sem sair pela internet" | VPC endpoint do tipo gateway |
| "expor um serviço a outras VPCs e contas por endpoint privado" | AWS PrivateLink |
| "conectar centenas de VPCs" | Transit Gateway, não peering |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| NAT gateway | Sai para a **internet**; endpoint/PrivateLink **evitam** a internet |
| Transit Gateway | Hub para **muitas** redes; PrivateLink expõe **um serviço** |
| Site-to-Site VPN / Direct Connect | Ligam a rede **local** à AWS; peering liga VPC a VPC |
| Gateway endpoint x interface endpoint | Gateway: S3 e DynamoDB, grátis. Interface: outros serviços, pago |

## Preço e custo
- Security groups, NACLs e peering **sem taxa** de criação (a transferência de dados entre VPCs/Regiões é cobrada).
- Gateway endpoint: **gratuito**.
- Interface endpoint e PrivateLink: **por hora** e **por GB** processado.

## Segurança e responsabilidade compartilhada
- **AWS:** a infraestrutura e a disponibilidade dos recursos.
- **Cliente:** regras dos security groups e NACLs, quais VPCs fazer peering e quais serviços expor.

## Como a prova cobra
- "Bloquear explicitamente o IP de um atacante no nível da sub-rede" → **Network ACL**. ⚠️ Distratores: security group (só permite), internet gateway, tabela de rotas.
- "Qual afirmação sobre security groups está correta?" → são **stateful** e permitem o retorno automaticamente. As outras opções descrevem NACLs.
- "Expor um serviço da VPC a outras VPCs e contas por endpoint privado, sem internet pública" → **AWS PrivateLink**.
- "Criar conexão de rede entre duas VPCs (escolha duas)" → **VPC peering e Transit Gateway**. Route 53, Direct Connect e endpoints são distratores.
- ⚠️ Em "sair para a internet a partir da sub-rede privada", PrivateLink, peering e endpoint são todos **errados**: a resposta é NAT gateway.

## Para explicar em voz alta (30 a 60 segundos)
"O security group é o porteiro da instância: só permite e lembra da resposta, por isso é stateful. A NACL é a portaria da sub-rede: permite e nega, mas não lembra. Para ligar duas VPCs, uso o peering, que é direto e não passa por terceiros. Para acessar o S3 sem sair pela internet, uso um endpoint do tipo gateway, que é grátis. E para oferecer um serviço meu a outras contas de forma privada, uso o PrivateLink."

## Teste-se
**P:** Qual filtro permite regra de negação?
**R:** A Network ACL. O security group só permite.

**P:** O VPC peering é transitivo?
**R:** Não. A fala com B e B com C não significa que A fala com C.

**P:** Quais serviços usam gateway endpoint?
**R:** Amazon S3 e Amazon DynamoDB, sem custo.

**P:** O que o PrivateLink entrega?
**R:** Acesso privado a um serviço entre VPCs e contas, sem passar pela internet.

**P:** Muitas VPCs para interligar. Peering ou Transit Gateway?
**R:** Transit Gateway.

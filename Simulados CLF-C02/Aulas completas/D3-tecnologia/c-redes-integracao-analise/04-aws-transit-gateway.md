# AWS Transit Gateway

> Domínio 3 · Tarefa 3.5 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 11 questões do banco
> Busca: Transit Gateway, hub, VPCs, rede on-premises, hub-and-spoke

## Em uma frase
O AWS Transit Gateway é um **hub central** (roteador na nuvem) que interliga muitas VPCs e redes locais por um único ponto.

## Explicando como se fosse para um amigo
Imagine 50 condomínios que precisam conversar entre si. Se cada um construir uma passagem direta para cada outro, você terá centenas de passagens, uma bagunça de manter. A solução é uma **praça central**: cada condomínio faz só uma ligação com a praça, e a praça leva todo mundo a todo mundo. Essa praça é o Transit Gateway.

O problema resolvido: o "espaguete" de conexões. Com VPC peering, o número de conexões cresce rapidamente, e o peering não é transitivo. Com o Transit Gateway, cada rede se liga **uma vez** ao hub.

## Como funciona
- Modelo **hub and spoke** (centro e raios): o Transit Gateway é o centro; cada VPC, VPN ou Direct Connect é um raio, chamado de **attachment** (anexo).
- Conecta: **VPCs**, **Site-to-Site VPN**, **Direct Connect** (via Direct Connect gateway) e outros Transit Gateways (peering entre Regiões).
- É **regional**, mas pode se conectar a Transit Gateways de outras Regiões.
- Tabelas de rotas próprias permitem **controlar quem fala com quem** (por exemplo, isolar produção de desenvolvimento).
- Suporta até **5.000 anexos** por Transit Gateway (cota padrão, ajustável); a prova diz "centenas de VPCs".
- Compartilhável entre contas com o AWS Resource Access Manager.
- Combina bem com o Direct Connect: uma conexão local chega ao hub e alcança todas as VPCs.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "centenas de VPCs", "hub central" | Transit Gateway |
| "conectar VPCs e redes on-premises por um ponto único" | Transit Gateway |
| "Direct Connect" + "VPCs que vão crescer" | Transit Gateway |
| "simplificar a topologia de rede", "espaguete de peerings" | Transit Gateway |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| VPC peering | 1 para 1, **não transitivo**; bom para poucas VPCs |
| AWS PrivateLink | Expõe **um serviço** de forma privada, não interliga redes |
| Internet gateway | Acesso à **internet**, não conexão entre redes |
| Route 53 | **DNS** (resolve nomes), não roteia pacotes entre redes |
| Direct Connect / VPN | Ligam o **local** à AWS; o Transit Gateway distribui essa conexão entre as VPCs |

## Preço e custo
- Cobra **por hora de cada attachment** (cada VPC, VPN ou conexão ligada) e **por GB de dados processados**.
- Para duas ou três VPCs, o peering costuma sair mais barato e simples; o Transit Gateway compensa quando o número de redes cresce.

## Segurança e responsabilidade compartilhada
- **AWS:** operação, escala e disponibilidade do hub.
- **Cliente:** quais redes ligar, as tabelas de rotas e a segmentação entre ambientes.

## Como a prova cobra
- "Conectar centenas de VPCs e redes on-premises por um hub central" → **Transit Gateway**. Distratores: internet gateway, PrivateLink, Route 53.
- "Arquitetura híbrida com Direct Connect, hoje algumas VPCs, centenas no futuro" → **Transit Gateway**. Distratores: Secrets Manager, VPC endpoints, Route 53.
- "Criar conexão de rede entre duas VPCs (escolha duas)" → **VPC peering e Transit Gateway**.
- ⚠️ Pegadinha: o Route 53 aparece como distrator por ter "roteamento" no nome; ele é DNS, não conecta redes.

## Para explicar em voz alta (30 a 60 segundos)
"O Transit Gateway é um hub central na nuvem. Em vez de ligar cada VPC com todas as outras, cada rede se liga uma única vez ao hub, e ele distribui o tráfego. Posso conectar VPCs, VPN e Direct Connect no mesmo ponto. Uso quando tenho muitas VPCs ou uma rede local que precisa alcançar todas. Para só duas VPCs, o peering resolve e é mais simples."

## Teste-se
**P:** Que problema o Transit Gateway resolve?
**R:** A complexidade de interligar muitas VPCs e redes locais, trocando várias conexões diretas por uma única ligação ao hub.

**P:** O peering é transitivo? E o Transit Gateway?
**R:** O peering não é. O Transit Gateway faz o papel de hub, então as redes ligadas a ele alcançam umas às outras (conforme as rotas).

**P:** O que o Transit Gateway pode conectar?
**R:** VPCs, Site-to-Site VPN, Direct Connect e outros Transit Gateways.

**P:** Como é cobrado?
**R:** Por hora de cada attachment e por GB processado.

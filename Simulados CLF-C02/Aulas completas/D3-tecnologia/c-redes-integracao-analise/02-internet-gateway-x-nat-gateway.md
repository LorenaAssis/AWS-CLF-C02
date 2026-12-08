# Internet Gateway x NAT Gateway

> Domínio 3 · Tarefa 3.5 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 13 questões do banco
> Busca: internet gateway, NAT gateway, gateway de internet, sub-rede privada, Elastic IP

## Em uma frase
O **internet gateway** é a porta de duas vias entre a VPC e a internet; o **NAT gateway** é a porta de **saída apenas**, usada pela sub-rede privada.

## Explicando como se fosse para um amigo
Imagine o condomínio da VPC. O **internet gateway** é o portão principal: quem mora na quadra pública pode sair para a rua, e visitantes da rua podem entrar. Já a quadra privada não tem portão. Mas os moradores de lá precisam, de vez em quando, buscar atualizações na rua. Então existe uma **guarita de saída** (NAT gateway): o morador pede, a guarita vai à rua em nome dele e traz a resposta. Ninguém de fora consegue iniciar uma conversa com ele.

O problema resolvido: manter servidores protegidos e ainda permitir que eles baixem atualizações e falem com a internet.

## Como funciona
**Internet gateway (IGW)**
- Anexado à **VPC**; um por VPC.
- Permite tráfego **de entrada e de saída** entre a VPC e a internet.
- É gerenciado pela AWS, com alta disponibilidade e escala automática. **Não tem custo** próprio.
- Para a instância ser acessível, ela precisa de **IP público ou Elastic IP**, e a rota da sub-rede deve apontar para o IGW.

**NAT gateway**
- Serviço gerenciado (NAT = Network Address Translation, tradução de endereços).
- Fica em uma **sub-rede pública** e recebe um **Elastic IP**.
- A sub-rede privada tem uma rota "internet" apontando para o NAT gateway.
- Permite **só saída**: a instância privada inicia a conexão; a internet **não consegue iniciar** conexão com ela.
- Fica em **uma AZ**; para resiliência, crie um por AZ.

**Para IPv6:** o equivalente do NAT é o **egress-only internet gateway** (raro em prova).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "permitir tráfego de entrada da internet para a VPC" | Internet gateway |
| "sub-rede pública se comunicar com a internet" | Internet gateway |
| "instância em sub-rede privada precisa baixar atualizações" | NAT gateway |
| "impedir que o tráfego da internet acesse a instância" + "iniciar conexão para fora" | NAT gateway |
| "propósito do gateway de internet dentro de uma VPC" | Comunicação entre a VPC e a internet |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| NAT gateway x internet gateway | NAT: **só saída**, para sub-rede privada. IGW: entrada e saída, sub-rede pública |
| Virtual private gateway | Ponta da **VPN** na VPC, não dá acesso à internet |
| VPC peering | Liga **duas VPCs**, não a internet |
| VPC endpoint / PrivateLink | Acesso **privado** a serviços AWS, sem internet nem NAT |
| Security group / NACL | Filtram tráfego; não criam o caminho para a internet |

## Preço e custo
- **Internet gateway:** sem cobrança pelo recurso.
- **NAT gateway:** cobra **por hora de funcionamento** e **por GB de dados processados**, além da transferência de dados. É um dos itens que mais surpreendem na fatura. Dica de economia: para falar com o S3 ou o DynamoDB, use VPC endpoint do tipo gateway (gratuito) e evite passar pelo NAT. Veja VPC: security groups, NACLs, peering e endpoints.

## Segurança e responsabilidade compartilhada
- **AWS:** disponibilidade e escala do IGW e do NAT gateway.
- **Cliente:** decidir o que fica público, configurar rotas, security groups e NACLs. Colocar um servidor de banco em sub-rede pública é erro do cliente.

## O que o professor falou
🎓 **Aula 1:** listou **VPC, Internet Gateway e NAT Gateway** como serviços **IaaS** (você controla a infraestrutura). Não aprofundou o funcionamento.

## Como a prova cobra
- "Instâncias em sub-rede privada precisam baixar atualizações sem aceitar conexões iniciadas de fora" → **NAT gateway**. ⚠️ Distrator: "internet gateway anexado à sub-rede privada" (tornaria a sub-rede pública).
- "Qual componente permite o tráfego de entrada da internet para a VPC?" → **internet gateway**. Distrator: NAT gateway (só saída).
- Mesma pegadinha com PrivateLink, VPC peering e VPC endpoint como opções erradas para "sair para a internet".
- "Qual o propósito de um gateway de internet na VPC?" → comunicação entre VPC e internet (distratores: limitar banda, balancear carga, criar VPN).

## Para explicar em voz alta (30 a 60 segundos)
"O internet gateway é a porta de entrada e saída entre a minha VPC e a internet. Ele deixa a sub-rede pública conversar com o mundo nos dois sentidos. Já a sub-rede privada não tem essa porta. Quando uma máquina privada precisa baixar uma atualização, ela passa pelo NAT gateway, que fica na sub-rede pública e só deixa o tráfego sair. Quem está na internet não consegue iniciar conexão com ela. O IGW é grátis; o NAT é cobrado por hora e por dado processado."

## Teste-se
**P:** Qual recurso dá acesso à internet nos dois sentidos para a sub-rede pública?
**R:** O internet gateway.

**P:** Onde o NAT gateway deve ficar e o que ele precisa?
**R:** Em uma sub-rede pública, com um Elastic IP.

**P:** Uma instância privada pode receber conexão iniciada pela internet através do NAT gateway?
**R:** Não. O NAT permite apenas tráfego iniciado de dentro para fora.

**P:** Qual dos dois tem cobrança por hora e por GB?
**R:** O NAT gateway. O internet gateway não tem custo.

**P:** Como economizar ao acessar o S3 a partir de sub-rede privada?
**R:** Usando um VPC endpoint do tipo gateway, sem passar pelo NAT.

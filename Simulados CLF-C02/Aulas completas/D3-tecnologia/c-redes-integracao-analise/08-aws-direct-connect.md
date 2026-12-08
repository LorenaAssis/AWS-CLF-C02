# AWS Direct Connect

> Domínio 3 · Tarefa 3.5 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 31 questões do banco
> Busca: Direct Connect, conexão dedicada, link dedicado, rede on-premises, nuvem híbrida

## Em uma frase
O AWS Direct Connect é uma **conexão de rede física, dedicada e privada**, que liga o seu data center (ou escritório) à AWS **sem passar pela internet pública**.

## Explicando como se fosse para um amigo
A internet é uma **rodovia pública**: às vezes flui bem, às vezes tem engarrafamento. O Direct Connect é uma **estrada particular**, construída só entre a sua empresa e a AWS. Ninguém mais usa, então a velocidade e o tempo de resposta são **previsíveis e estáveis**. O preço dessa estrada exclusiva é que **leva semanas para construir** (envolve cabos físicos e uma operadora), enquanto uma VPN fica pronta em minutos.

O problema que resolve: empresas com grande volume de dados ou aplicações sensíveis à latência que precisam de rede estável entre o local e a nuvem.

## Como funciona
- Você contrata uma porta em uma **localização Direct Connect** (data center de parceiro) e liga seu equipamento por um cabo, direto ou via **parceiro** da AWS.
- Velocidades: conexões **dedicadas** de **1, 10 ou 100 Gbps** (a prova clássica cita esses; hoje há também 400 Gbps em locais selecionados); conexões **hospedadas** (via parceiro) de 50 Mbps a 25 Gbps (50, 100, 200, 300, 400 e 500 Mbps; 1, 2, 5, 10 e 25 Gbps).
- Usa **virtual interfaces (VIFs)**: privada (para a VPC), pública (para serviços públicos da AWS, como S3) e de trânsito (para Transit Gateway).
- O **Direct Connect gateway** permite alcançar VPCs de várias Regiões a partir de uma conexão.
- **Benefícios:** latência baixa e consistente, **banda previsível**, redução do custo de transferência de dados de saída em comparação com a internet, e privacidade (não passa pela internet).
- ⚠️ **Não é criptografado por padrão.** Para criptografar, combine com **VPN** sobre o Direct Connect (ou use MACsec, criptografia de camada 2, disponível só em conexões dedicadas de 10, 100 e 400 Gbps em locais selecionados; não vale para 1 Gbps nem para hospedadas).
- **Não é redundante por padrão:** para alta disponibilidade, contrate duas conexões, ou uma como principal e uma **VPN como backup**.
- **Prazo de implantação:** semanas ou meses.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "conexão de rede dedicada" entre data center e AWS | Direct Connect |
| "conexão privada", "não passa pela internet" | Direct Connect |
| "banda previsível", "latência consistente" | Direct Connect |
| "menor latência" entre on-premises e a VPC | Direct Connect |
| "grande volume de dados" de forma contínua entre local e nuvem | Direct Connect |
| "em 1 semana", "rápido de montar" | **Não** é Direct Connect (use VPN) |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Site-to-Site VPN | VPN vai **pela internet**, criptografada, pronta em minutos; DC é físico, demora |
| AWS Transit Gateway | Hub que distribui a conexão entre VPCs; não é o link físico |
| VPC peering | Liga **VPC com VPC**, não o local à AWS |
| AWS Outposts | Leva a AWS ao seu data center; DC liga o data center à AWS |
| AWS Snowball / DataSync | Transferência **de dados** (offline ou agendada); DC é a **rede** |
| Amazon CloudFront / Route 53 | Entrega de conteúdo e DNS, não conectam redes |

## Preço e custo
- **Por hora de porta** (conforme a velocidade) mais **transferência de dados de saída** (cobrada por GB, com tarifa menor que a da internet).
- Sem cobrança de entrada de dados.
- Custos extras: o circuito da operadora/parceiro e o equipamento no lado do cliente.

## Segurança e responsabilidade compartilhada
- **AWS:** a porta e a infraestrutura do lado da AWS.
- **Cliente:** o circuito físico até a localização, o roteador, a **criptografia** (se necessária) e a redundância.

## Como a prova cobra
- "Conexão de rede dedicada entre o data center e a AWS" → **Direct Connect**. ⚠️ Distratores: VPC peering, AWS VPN, Route 53.
- "Conexão de rede **privada** entre a AWS e a rede corporativa" → **Direct Connect**.
- "Conexão de rede segura do local para a AWS em **1 semana**" → **Site-to-Site VPN**, porque o DC demora.
- "Integrar a rede on-premises com a VPC com a **menor latência**" → **Direct Connect**.
- "Quais conectam redes locais a uma VPC? (duas)" → **VPN e Direct Connect**. CloudFront, ELB e peering são distratores.
- Distrator frequente: "Direct Connect" aparece como opção errada em questões de CDN e Marketplace; é só conectividade.

## Para explicar em voz alta (30 a 60 segundos)
"O Direct Connect é uma ligação física e dedicada entre o data center da empresa e a AWS, sem passar pela internet. Por isso a latência é baixa e a banda previsível. A contrapartida é que demora semanas para instalar, custa mais, e não vem criptografado por padrão. Se a empresa precisa conectar em dias e com criptografia, a escolha é a VPN. Muita gente usa os dois: Direct Connect como principal e VPN de reserva."

## Teste-se
**P:** O Direct Connect trafega pela internet pública?
**R:** Não. É um link dedicado e privado.

**P:** Ele é criptografado por padrão?
**R:** Não. É preciso adicionar VPN ou outra criptografia.

**P:** Precisa ligar o data center à AWS em uma semana. Qual serviço?
**R:** Site-to-Site VPN, pois o Direct Connect leva semanas.

**P:** Quais velocidades das conexões dedicadas?
**R:** 1, 10 e 100 Gbps (a prova clássica); hoje há também 400 Gbps.

**P:** Como obter alta disponibilidade com Direct Connect?
**R:** Duas conexões, ou uma e uma VPN de backup.

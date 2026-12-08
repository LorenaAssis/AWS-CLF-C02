# AWS Site-to-Site VPN e AWS Client VPN

> Domínio 3 · Tarefa 3.5 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 18 questões do banco (o termo "VPN"; Site-to-Site aparece em 6 e Client VPN em 0)
> Busca: VPN, Site-to-Site VPN, Client VPN, túnel criptografado, virtual private gateway, customer gateway

## Em uma frase
A **Site-to-Site VPN** liga a rede da empresa à VPC por um **túnel criptografado pela internet**; a **Client VPN** deixa **pessoas** (funcionários remotos) entrarem com segurança na rede AWS.

## Explicando como se fosse para um amigo
Imagine que você precisa mandar documentos entre dois escritórios pela rua pública. A **VPN** é um **tubo blindado e opaco** que você instala por cima da rua: quem passa vê só um tubo fechado, sem enxergar o conteúdo. A Site-to-Site VPN é o tubo permanente entre **dois escritórios** (o seu e a AWS). A Client VPN é o tubo individual que **cada funcionário** abre, do notebook de casa, para entrar na rede da empresa.

Em vez de construir uma estrada privada (Direct Connect, que demora), você usa a **internet que já existe**, só que criptografada.

## Como funciona
**AWS Site-to-Site VPN**
- Conexão **IPsec** entre sua rede local e a AWS, **pela internet**.
- Dois lados: **customer gateway** (o dispositivo/roteador do seu lado) e, no lado da AWS, o **virtual private gateway** (anexado a uma VPC) ou o **Transit Gateway**.
- Cada conexão tem **dois túneis**, para redundância.
- Fica pronta em **minutos ou horas**, sem obra física.
- Desempenho **depende da internet** (variável). Cada túnel tem limite de banda (até 1,25 Gbps no padrão).

**AWS Client VPN**
- Serviço **gerenciado** de VPN para **usuários individuais** (clientes baseados em OpenVPN).
- Permite acesso seguro a recursos na AWS e também à rede local, de qualquer lugar.
- Autentica por Active Directory, certificados ou SAML.
- Escala sozinho conforme o número de usuários.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "túnel criptografado", "pela internet" | Site-to-Site VPN |
| "conexão segura do local para a AWS em **1 semana**" | Site-to-Site VPN |
| "rápido de montar", "sem investimento em link físico" | Site-to-Site VPN |
| "funcionários remotos acessam a rede da AWS" | Client VPN |
| "acesso individual de usuários", "notebook" | Client VPN |
| "virtual private gateway", "customer gateway" | Site-to-Site VPN |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| AWS Direct Connect | DC é **dedicado e privado**, sem internet, demora semanas; VPN passa pela internet |
| Client VPN x Site-to-Site | Client: **pessoas**. Site-to-Site: **redes inteiras** |
| Amazon WorkSpaces / AppStream 2.0 | Entregam **desktops/aplicativos virtuais**; a VPN só dá acesso à rede |
| VPC peering | Liga VPCs, não a rede local |
| CloudFront / Shield | Não conectam redes corporativas |

## Preço e custo
- **Site-to-Site VPN:** por **hora de conexão** ativa mais **transferência de dados** de saída.
- **Client VPN:** por **hora de associação** do endpoint à sub-rede e por **hora de cada conexão** de usuário ativa.
- Em geral é a opção **mais barata** para começar, sem custo de circuito físico.

## Segurança e responsabilidade compartilhada
- **AWS:** a infraestrutura dos gateways na ponta da AWS.
- **Cliente:** o dispositivo local (customer gateway), as configurações de rota, as credenciais e quem tem acesso. Uma VPN criptografa dados em **trânsito** (não em repouso; já caiu como distrator).

## Como a prova cobra
- "Conectar rede segura do local para a AWS em **1 semana**" → **Site-to-Site VPN**. ⚠️ Distratores: Direct Connect (leva semanas), edge location, VPC.
- "Quais opções conectam on-premises à AWS? (duas)" → **VPN e Direct Connect**. Distratores: CloudFront, Shield, Transfer Acceleration.
- "Exemplos de criptografia **em repouso**?" → EBS e S3 com SSE. ⚠️ A **VPN é em trânsito**, não em repouso.
- Desktops virtuais Windows para remotos → **WorkSpaces e AppStream 2.0**, e não a VPN (distrator).

## Para explicar em voz alta (30 a 60 segundos)
"A Site-to-Site VPN cria um túnel criptografado pela internet entre a rede da empresa e a minha VPC. É rápida de montar e barata, mas o desempenho depende da internet. A Client VPN é parecida, só que para pessoas: o funcionário remoto conecta do notebook e entra na rede com segurança. Quando preciso de estabilidade e privacidade total, o caminho é o Direct Connect, que é físico e demora mais."

## Teste-se
**P:** A Site-to-Site VPN passa pela internet?
**R:** Sim, mas por um túnel criptografado (IPsec).

**P:** Quais os dois componentes de uma Site-to-Site VPN?
**R:** Customer gateway (lado local) e virtual private gateway ou Transit Gateway (lado AWS).

**P:** Qual serviço para funcionários remotos?
**R:** AWS Client VPN.

**P:** A VPN protege dados em repouso ou em trânsito?
**R:** Em trânsito.

**P:** Precisa conectar em uma semana, sem obra. Qual?
**R:** Site-to-Site VPN.

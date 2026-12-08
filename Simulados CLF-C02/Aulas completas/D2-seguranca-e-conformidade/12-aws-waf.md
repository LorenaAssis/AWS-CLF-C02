# AWS WAF (Web Application Firewall)

> Domínio 2 · Tarefa 2.4 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 36 questões do banco
> Busca: AWS WAF, web application firewall, SQL injection, cross-site scripting, XSS, bloquear países, camada 7

## Em uma frase
O AWS WAF é o firewall de **aplicação web** que olha o **conteúdo** das requisições HTTP/HTTPS (camada 7) e as permite ou bloqueia por regras que você cria.

## Explicando como se fosse para um amigo
Pense no **porteiro de um clube** com a lista de regras na mão. Ele não se importa com a quantidade de gente na fila (isso é problema do Shield), mas confere **quem é cada um e o que está levando**: "você vem de um país não permitido, não entra"; "essa mochila tem algo suspeito, não entra"; "você já passou 50 mil vezes por minuto, calma". É isso: regras sobre o **conteúdo e a origem** de cada pedido ao seu site.

## Como funciona
- Você cria uma **Web ACL** com **regras**; cada regra tem uma condição e uma ação: **permitir (allow)**, **bloquear (block)** ou **contar (count)**.
- Atua na **camada 7** (aplicação, HTTP/HTTPS).
- Pode bloquear ou limitar:
  - **SQL injection** e **cross-site scripting (XSS)**.
  - **Países** (bloqueio geográfico) e **endereços IP**.
  - Requisições com **cabeçalho, corpo ou tamanho** suspeitos.
  - **Excesso de requisições** (regras baseadas em taxa, rate-based): ex.: 300 acessos por segundo que de repente viram 50 mil.
- Há **grupos de regras gerenciadas** (pela AWS e por parceiros no **AWS Marketplace**), prontos para ataques comuns.
- **Onde se acopla:** **Amazon CloudFront**, **Application Load Balancer**, **Amazon API Gateway**, **AWS AppSync** (a lista atual também inclui pool de usuários do Amazon Cognito, AWS App Runner e AWS Verified Access, entre outros). Não protege diretamente uma instância EC2 solta: ela precisa estar atrás de um desses.
- **Combina bem** com o Shield (volume DDoS) e com o **AWS Firewall Manager** (aplicar WAF em várias contas).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "bloquear usuários de certos países" | **AWS WAF** |
| "injeção de SQL", "cross-site scripting" | **AWS WAF** |
| "proteger aplicação web", "requisições HTTP maliciosas" | **AWS WAF** |
| "Application Load Balancer", "CloudFront" com filtro de requisições | **AWS WAF** |
| "limitar requisições por segundo de um mesmo IP" | **WAF (regra baseada em taxa)** |
| "regra gerenciada de terceiros" | **WAF + AWS Marketplace** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| WAF x Shield | WAF filtra **conteúdo** (camada 7). Shield mitiga **volume** de DDoS (camadas 3, 4) |
| WAF x security group | SG filtra IP e porta na instância. WAF entende a requisição web |
| WAF x Network ACL | NACL filtra por IP e porta na sub-rede. Não bloqueia SQL injection |
| WAF x Firewall Manager | WAF **é** o firewall. Firewall Manager só **aplica e gerencia** regras em várias contas |
| WAF x GuardDuty | WAF **bloqueia** na entrada. GuardDuty **detecta** ameaças e alerta |

## Preço e custo
Cobra por **Web ACL**, por **regra** e por **milhão de requisições inspecionadas** (os valores exatos não caem na prova). Grupos de regras gerenciadas de terceiros têm custo à parte.

## Segurança e responsabilidade compartilhada
A AWS opera o serviço. O cliente **cria e ajusta as regras**, decide onde acoplar e revisa os bloqueios. Proteger a aplicação (segurança NA nuvem) é responsabilidade do cliente.

## O que o professor falou
🎓 **Aula 2:** "quase 100% de chance de cair" (entre WAF, CAF e responsabilidade compartilhada, no fim da aula). Definição dele: protege **aplicações web** contra ataques e **tráfego HTTP/HTTPS** indesejado, na **camada 7**, com **regras** para permitir ou bloquear. Bloqueia **SQL injection**, **XSS**, **países**, requisições grandes e **excesso por segundo**. **Integra com o CloudFront** (a "CDN"). Exemplo: na **Black Friday**, o site que vende perfume só no Brasil recebe acesso de Rússia, Cazaquistão e Índia → WAF **bloqueia países**; sai de 300 para 50 mil acessos por segundo → WAF **limita**. Palavra-chave dele: **"proteção de aplicação web"**. Questão: empresa de entrega de comida que precisa bloquear usuários de certos países → **WAF**. Na **Aula 1** citou o exemplo do site de camisas com bloqueio de países.

## Como a prova cobra
- "Proteger aplicações web contra injeção de SQL e XSS" → **AWS WAF**. Distratores: Shield Standard, GuardDuty, Artifact.
- "Empresa de entrega de comida bloquear usuários de certos países" → **AWS WAF**. Distratores: Pinpoint, Control Tower, Fraud Detector.
- "Filtrar requisições HTTP maliciosas que chegam ao Application Load Balancer" → **AWS WAF**.
- "Proteger contra requisições maliciosas e DDoS (duas)" → **WAF + Shield**.
- ⚠️ Pegadinha: "Network ACLs" ou "security groups" como resposta para SQL injection. Eles não leem o conteúdo da requisição.

## Para explicar em voz alta (30 a 60 segundos)
"O WAF é o firewall da minha aplicação web. Ele trabalha na camada 7, olhando o conteúdo de cada requisição HTTP. Crio regras para bloquear SQL injection, XSS, países que não atendo e IPs que fazem requisições demais. Se meu site vende só no Brasil e recebe milhares de acessos de fora, o WAF resolve. Já para derrubada por volume, quem entra é o Shield."

## Teste-se
**P:** Em qual camada o WAF atua?
**R:** Camada 7, aplicação (HTTP/HTTPS).

**P:** Cite três ataques que o WAF bloqueia.
**R:** SQL injection, XSS e excesso de requisições (ou acesso de países bloqueados).

**P:** Com quais serviços o WAF se integra?
**R:** CloudFront, Application Load Balancer, API Gateway (entre outros).

**P:** WAF ou Shield para bloquear países?
**R:** WAF.

**P:** Quem aplica regras de WAF em várias contas?
**R:** AWS Firewall Manager.

# Amazon API Gateway

> Domínio 3 · Tarefa 3.8 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 5 questões do banco
> Busca: API Gateway, API REST, HTTP API, WebSocket, API

## Em uma frase
O Amazon API Gateway é o serviço gerenciado para **criar, publicar, proteger e monitorar APIs** em qualquer escala, a "porta de entrada" para funções Lambda, aplicações e serviços.

## Explicando como se fosse para um amigo
Pense na **recepção de um prédio comercial**. Quem chega não sobe direto para a sala que quer: passa pela recepção, que confere a identidade, limita quantas pessoas entram por minuto e direciona cada visitante ao andar correto. O API Gateway é essa recepção para a sua aplicação. O aplicativo do celular ou o site chama um endereço (a API), e o API Gateway verifica quem é, controla o volume e encaminha para a Lambda, um servidor ou outro serviço da AWS.

Resolve o problema de ter que montar, escalar e proteger sozinho toda essa camada de entrada.

## Como funciona
- **Tipos de API:** **REST**, **HTTP** (mais simples e barata) e **WebSocket** (comunicação em tempo real, como chats).
- **Integra com:** AWS Lambda (o par mais comum, para arquiteturas **serverless**), instâncias EC2, serviços da AWS e endpoints HTTP.
- **Recursos principais:**
  - **Autenticação e autorização:** IAM, Amazon Cognito, autorizadores Lambda.
  - **Throttling** (limite de requisições) para proteger o backend.
  - **Cache** de respostas para reduzir latência.
  - **Chaves de API e planos de uso** para controlar clientes.
  - **Versões e estágios** (dev, prod) e **monitoramento** com CloudWatch.
- É **totalmente gerenciado** e **escala sozinho**; sem servidores para administrar.
- Pode ser exposto pela **borda** (endpoint otimizado para borda, usando o CloudFront) ou por Região.
- Integra com o **AWS WAF** para proteger a API.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "criar, publicar e proteger APIs REST" | Amazon API Gateway |
| "APIs que acionam funções Lambda" | API Gateway |
| "controlar acesso e limitar requisições à API" | API Gateway |
| "aplicação serverless", "backend de aplicativo móvel" | API Gateway + Lambda |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Amazon Route 53 | Só resolve **nomes** (DNS); não publica API |
| Elastic Load Balancing | Distribui tráfego entre servidores; não gerencia APIs (chaves, throttling, estágios) |
| Amazon CloudFront | Entrega conteúdo em cache; pode ficar na frente do API Gateway |
| AWS Lambda | Executa o **código**; o API Gateway recebe a chamada e aciona a Lambda |
| Internet gateway / AWS Storage Gateway | Nomes parecidos, funções de rede e armazenamento, **não** gerenciam APIs |
| AWS AppSync | Cria APIs **GraphQL** |

## Preço e custo
- **Pay as you go:** por **milhão de chamadas de API** recebidas e pelos dados transferidos. Há camada gratuita nos primeiros 12 meses para contas antigas; contas novas (desde 15/07/2025) têm o plano gratuito de 6 meses com créditos. As HTTP APIs custam menos que as REST.
- Cache opcional é cobrado por hora, conforme o tamanho.
- Não há custo de capacidade ociosa nem de taxa mínima.

## Segurança e responsabilidade compartilhada
- **AWS:** infraestrutura, disponibilidade e escala do serviço.
- **Cliente:** configurar autenticação, autorização, throttling, WAF e o que a API expõe. Uma API aberta sem autorização é erro do cliente.

## Como a prova cobra
- "Criar, publicar e proteger APIs REST que acionam funções Lambda" → **API Gateway**. ⚠️ Distratores: Route 53, Shield, VPC.
- "Qual componente é usado para alocar os serviços de cache do CloudFront e do API Gateway?" → **redes de borda (edge)**.
- "Componentes de uma VPC (duas)": o API Gateway aparece como **distrator** ao lado de Internet Gateway e sub-rede. Ele **não** é componente de VPC.
- "Integrar sistemas com Salesforce" → AppFlow (não API Gateway). Veja Amazon MQ e Amazon AppFlow.

## Para explicar em voz alta (30 a 60 segundos)
"O API Gateway é a porta de entrada das minhas APIs. O aplicativo chama um endereço, e ele autentica, limita o volume de chamadas, usa cache se eu quiser e encaminha para uma Lambda ou outro backend. É totalmente gerenciado: não cuido de servidor e pago por milhão de chamadas. Junto com a Lambda, forma a base de uma aplicação serverless."

## Teste-se
**P:** Qual serviço publica e protege APIs REST?
**R:** Amazon API Gateway.

**P:** Qual integração é a mais comum?
**R:** Com AWS Lambda, para arquiteturas serverless.

**P:** Que recursos protegem o backend de excesso de chamadas?
**R:** Throttling e planos de uso, além do WAF.

**P:** Como é cobrado?
**R:** Por milhão de chamadas de API recebidas e dados transferidos.

**P:** O API Gateway é um componente da VPC?
**R:** Não, é um serviço de APIs.

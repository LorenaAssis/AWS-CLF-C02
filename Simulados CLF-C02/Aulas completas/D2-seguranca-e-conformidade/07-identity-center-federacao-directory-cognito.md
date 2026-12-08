# AWS IAM Identity Center (antigo AWS SSO), federação, AWS Directory Service e Amazon Cognito

> Domínio 2 · Tarefa 2.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 21 questões do banco
> Busca: IAM Identity Center, AWS SSO, Single Sign-On, federação, Directory Service, Active Directory, Cognito

## Em uma frase
Quando o login precisa vir de **fora do IAM**, a prova quer que você escolha entre quatro respostas: **Identity Center** (funcionários em várias contas), **federação** (confiar em um provedor externo), **Directory Service** (Active Directory na AWS) e **Cognito** (clientes do seu aplicativo).

## Explicando como se fosse para um amigo
Pense num shopping com um monte de lojas, cada uma com sua chave. O **IAM Identity Center** é o crachá único do funcionário do shopping, que abre todas as lojas autorizadas com um login só. A **federação** é a loja aceitar o crachá de outra empresa em vez de criar um novo. O **Directory Service** é o cadastro de pessoal no estilo do Windows (Active Directory) que você leva para a nuvem. E o **Cognito** é a catraca do cliente: quem entra para comprar na sua loja se cadastra e faz login.

## Como funciona
**AWS IAM Identity Center** (nome antigo: **AWS Single Sign-On, AWS SSO**)
- Login **único (SSO)** para a **força de trabalho** (funcionários) em **várias contas AWS** e em aplicativos SaaS de terceiros.
- Integra com **AWS Organizations**: você atribui permissões por conta, de forma central.
- Pode usar um diretório próprio ou conectar a um **provedor de identidade corporativo** (como o Active Directory).
- Vantagem: não criar usuário IAM em cada conta.

**Federação de identidades**
- Conceito: a AWS **confia em um provedor de identidade externo** (IdP), e o usuário acessa com as credenciais de lá, sem ser cadastrado no IAM.
- Normalmente usa padrões como **SAML 2.0** ou OpenID Connect (o IAM aceita os dois; o IAM Identity Center conecta IdP externo via SAML 2.0; o Cognito aceita SAML e OIDC). O acesso é dado via funções IAM com credenciais temporárias (veja também: AWS STS).

**AWS Directory Service**
- Serviço gerenciado de **diretório**. A opção mais citada é o **AWS Directory Service for Microsoft Active Directory (AWS Managed Microsoft AD)**, para cargas Windows e aplicações que dependem do AD.
- Permite criar uma relação de confiança com o AD local da empresa.

**Amazon Cognito**
- Autenticação e controle de acesso para **usuários finais de aplicativos web e móveis** (clientes). Cadastro, login, MFA e **login social** (Google, Facebook, Apple).
- Funciona com **user pools** (diretório de usuários) e **identity pools** (para dar credenciais AWS temporárias a eles).
- Suporta **milhões** de usuários.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "várias contas", "login único", "credenciais corporativas" | **IAM Identity Center** |
| "portal para acessar aplicativos SaaS de terceiros" | **IAM Identity Center** |
| "provedor de identidade externo", "evitar usuários IAM separados" | **Federação** |
| "Active Directory", "Microsoft AD gerenciado" | **AWS Directory Service** |
| "cadastro e login de usuários de um app móvel", "login social" | **Amazon Cognito** |
| "milhões de usuários finais" | **Amazon Cognito** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Identity Center x Cognito | Identity Center: **funcionários** e contas AWS. Cognito: **clientes** do seu app |
| Identity Center x IAM | IAM: usuários dentro de uma conta. Identity Center: acesso central a várias contas |
| Identity Center x STS | STS só emite credencial temporária. Identity Center é o portal de login |
| Directory Service x Cognito | Directory Service: diretório corporativo (AD). Cognito: usuários de aplicativos |
| AWS SSO x IAM Identity Center | É o mesmo serviço: o nome mudou. A prova pode usar os dois |

## Preço e custo
O **IAM Identity Center** não tem cobrança adicional. O **Cognito** cobra por usuário ativo mensal (MAU), com uma faixa gratuita (hoje 10.000 MAU por mês nos níveis Lite e Essentials para login direto ou social; 50 MAU para federação SAML/OIDC; o nível Plus não tem faixa gratuita). O **Directory Service** cobra por hora de diretório.

## Segurança e responsabilidade compartilhada
A AWS opera os serviços. O cliente decide **quem entra, com quais permissões**, liga MFA e configura a confiança com o provedor de identidade.

## O que o professor falou
O professor não tratou estes serviços nas Aulas 1, 2 e 4. O mais próximo é a **Aula 2**, onde ele reforçou que o IAM e as funções definem quem acessa o quê dentro da conta.

## Como a prova cobra
- "Várias contas, login uma única vez com credenciais corporativas" → **AWS IAM Identity Center**. Distratores: Secrets Manager, Cognito, KMS.
- "Cadastro, login e controle de acesso para app móvel com milhões de usuários" → **Amazon Cognito**. Distrator: Identity Center.
- "Portal de acesso a aplicativos SaaS de terceiros" → **IAM Identity Center (AWS Single Sign-On)**. Distratores: Directory Service, IAM, Cognito.
- "Objetivo da federação" → **acessar a AWS com credenciais de um provedor externo**.
- ⚠️ Pegadinha: chamar de "Cognito" qualquer login. Cognito é para **clientes do app**; funcionários e contas AWS são Identity Center.

## Para explicar em voz alta (30 a 60 segundos)
"Se eu tenho várias contas AWS e quero que o funcionário faça login uma vez só, uso o IAM Identity Center, que antes se chamava AWS SSO. Se ele já tem login em outro sistema, uso federação: a AWS confia nesse provedor. Se a empresa depende de Active Directory, tem o Directory Service. E se quero que os clientes do meu app façam cadastro e login, uso o Cognito."

## Teste-se
**P:** Como se chamava o IAM Identity Center antes?
**R:** AWS Single Sign-On (AWS SSO).

**P:** Qual serviço para login dos clientes de um app móvel?
**R:** Amazon Cognito.

**P:** O que é federação?
**R:** Usar credenciais de um provedor de identidade externo para acessar a AWS.

**P:** Qual serviço traz o Active Directory gerenciado?
**R:** AWS Directory Service.

**P:** Login único para funcionários em várias contas?
**R:** IAM Identity Center.

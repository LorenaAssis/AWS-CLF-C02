# AWS Certificate Manager (ACM)

> Domínio 2 · Tarefa 2.4 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 15 questões do banco
> Busca: AWS Certificate Manager, ACM, certificado TLS, SSL, HTTPS, renovação automática

## Em uma frase
O AWS Certificate Manager (ACM) **cria, instala e renova automaticamente** os certificados **TLS/SSL** que colocam o cadeado (HTTPS) nos seus sites e aplicações.

## Explicando como se fosse para um amigo
O certificado é o **documento oficial que prova que o seu site é mesmo o seu** e permite a conversa criptografada com o navegador (o cadeadinho). Antes, alguém precisava comprar, instalar e **lembrar de renovar** todo ano; quem esquecia ficava com o site mostrando "conexão não segura". O ACM é o **assistente que emite, instala e renova sozinho**, sem você pensar nisso.

## Como funciona
- Provisiona e gerencia certificados **TLS/SSL** para **HTTPS** (proteção de dados **em trânsito**).
- **Certificados públicos emitidos pelo ACM são gratuitos** e **renovados automaticamente**.
- Integra com serviços da AWS: **Elastic Load Balancing (ALB)**, **Amazon CloudFront**, **Amazon API Gateway** e outros. A instalação é clicar e associar.
- Também pode importar certificados de terceiros (a renovação, nesse caso, é manual) e emitir certificados privados via **AWS Private CA**.
- Por padrão, a chave privada do certificado público do ACM é protegida e **não pode ser exportada** (é isso que a prova espera). Desde 2025 existe o certificado público **exportável** do ACM, uma opção **paga** à parte, que permite usar o certificado em EC2, contêineres e servidores locais.
- Os certificados públicos comuns **não** se instalam direto numa instância **EC2** (só nos serviços integrados); para usar em EC2 é preciso o certificado exportável ou um certificado importado/gerenciado à parte.
- Ponto chave: **TLS = em trânsito**; para dados **em repouso** o serviço é o KMS.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "provisionar, gerenciar e renovar automaticamente certificados TLS/SSL" | **ACM** |
| "HTTPS no site", "cadeado", "certificado SSL" | **ACM** |
| "certificado no CloudFront ou no Load Balancer" | **ACM** |
| "renovação automática de certificados" | **ACM** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| ACM x KMS | ACM: **certificados** TLS. KMS: **chaves** de criptografia de dados |
| ACM x Secrets Manager | Secrets Manager: senhas e chaves de API |
| ACM x CloudHSM | CloudHSM: HSM dedicado |
| ACM x IAM | IAM: acesso. ACM: certificado do site |
| ACM x WAF | WAF filtra requisições. ACM só prova a identidade e permite o HTTPS |

## Preço e custo
**Certificados públicos do ACM são gratuitos.** Você paga apenas pelos recursos que os usam (o balanceador, o CloudFront). A Autoridade Certificadora Privada (AWS Private CA) tem cobrança à parte, assim como os certificados públicos exportáveis.

## Segurança e responsabilidade compartilhada
A AWS emite e renova o certificado. O **cliente** decide **quais domínios** protege, **associa** o certificado aos recursos e garante o uso de **HTTPS** (dados em trânsito são do cliente).

## O que o professor falou
O professor não tratou o ACM nas Aulas 1, 2 e 4.

## Como a prova cobra
- "Provisionar, gerenciar e renovar automaticamente certificados TLS para seus sites" → **ACM**. Distratores: KMS, Secrets Manager, WAF.
- Aparece como distrator em "chaves criptográficas" (KMS), "HSM dedicado" (CloudHSM) e "credenciais de banco" (Secrets Manager).
- ⚠️ Pegadinha: "certificado" não é "chave de criptografia". Certificado TLS = ACM; chave de dados = KMS.

## Para explicar em voz alta (30 a 60 segundos)
"O ACM cuida dos certificados TLS que dão o cadeado de HTTPS ao meu site. Ele emite, instala no CloudFront ou no balanceador e renova sozinho, e os certificados públicos são de graça. É proteção para dados em trânsito. Quem cuida de chaves de criptografia de dados em repouso é o KMS."

## Teste-se
**P:** O que o ACM gerencia?
**R:** Certificados TLS/SSL.

**P:** Os certificados públicos do ACM têm custo?
**R:** Não, são gratuitos.

**P:** ACM protege dados em repouso ou em trânsito?
**R:** Em trânsito.

**P:** A renovação é manual?
**R:** Não, é automática (nos certificados emitidos pelo ACM).

**P:** Em quais serviços se instala o certificado do ACM?
**R:** Load Balancer, CloudFront, API Gateway (entre outros).

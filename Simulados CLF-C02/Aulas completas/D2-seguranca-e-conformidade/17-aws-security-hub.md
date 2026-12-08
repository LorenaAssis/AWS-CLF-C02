# AWS Security Hub

> Domínio 2 · Tarefa 2.4 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 16 questões do banco
> Busca: AWS Security Hub, postura de segurança, CSPM, achados agregados, painel único de segurança

## Em uma frase
O AWS Security Hub **reúne em um só painel** os alertas de segurança de vários serviços e produtos de parceiros e **verifica a conta contra padrões de segurança** (gerenciamento de postura de segurança na nuvem, CSPM).

## Explicando como se fosse para um amigo
Num prédio com câmera, alarme de incêndio, controle de acesso e vigilante, cada sistema grita num painel diferente. O Security Hub é a **sala de controle** que junta todos os avisos numa tela só, organizados por gravidade, e ainda confere uma lista: "a conta segue as boas práticas do setor?". Ele **não vigia sozinho**: ele organiza o que os outros enxergam.

## Como funciona
- **Agrega achados** de: **Amazon GuardDuty**, **Amazon Inspector**, **Amazon Macie**, **IAM Access Analyzer**, **AWS Firewall Manager**, e produtos de **parceiros**, em um formato **padronizado**.
- **Verificações automáticas de conformidade** contra padrões, como as **melhores práticas básicas de segurança da AWS**, **CIS AWS Foundations Benchmark** e **PCI DSS** (a lista atual também inclui NIST SP 800-53 e NIST SP 800-171; a parte de conformidade hoje aparece na documentação como Security Hub CSPM).
- Mostra uma **pontuação de segurança** e prioriza o que corrigir.
- Funciona com **várias contas e regiões** (visão consolidada com AWS Organizations).
- Integra com o **Amazon EventBridge** para automatizar respostas.
- Depende do **AWS Config** ligado para as verificações.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "painel único", "visão consolidada de alertas de segurança" | **Security Hub** |
| "agrega alertas de vários serviços e de parceiros" | **Security Hub** |
| "verifica conformidade com padrões de segurança" | **Security Hub** |
| "gerenciamento de postura de segurança na nuvem (CSPM)" | **Security Hub** |
| "central de segurança em várias contas" | **Security Hub** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Security Hub x GuardDuty | GuardDuty **detecta**. Security Hub **reúne** o que o GuardDuty acha (e outros) |
| Security Hub x Detective | Detective **investiga a causa raiz**. Security Hub **centraliza e prioriza** |
| Security Hub x Trusted Advisor | Trusted Advisor: recomendações (custo, desempenho, segurança). Security Hub: foco só em segurança e padrões |
| Security Hub x Config | Config: histórico de configuração. Security Hub usa o Config para checar padrões |
| Security Hub x Audit Manager | Audit Manager: evidências de **auditoria**. Security Hub: postura de segurança |
| Security Hub x CloudWatch | CloudWatch: métricas e alarmes de operação |

## Preço e custo
Cobra por **verificação de segurança** executada e por **achados ingeridos** no modelo clássico; o plano atual (Essentials) cobra por unidade de recurso por mês, com verificações e ingestão de achados sem cobrança separada. Teste gratuito de 30 dias. Os serviços que alimentam o Hub têm custo próprio.

## Segurança e responsabilidade compartilhada
A AWS opera o painel. O **cliente** habilita os padrões, conecta as contas e **corrige** os achados.

## O que o professor falou
O professor não tratou o Security Hub nas Aulas 1, 2 e 4.

## Como a prova cobra
- "Painel único que agregue alertas de GuardDuty e Inspector e verifique conformidade com padrões" → **Security Hub**. Distratores: CloudFront, Elastic Beanstalk, SQS.
- "Várias contas, visão consolidada dos alertas e das verificações de conformidade" → **Security Hub**. Distratores: Detective, Macie, Artifact.
- "Serviço CSPM que agrega alertas de vários serviços AWS e de parceiros em formato padronizado" → **Security Hub**. Distratores: Trusted Advisor, EventBridge, GuardDuty.
- ⚠️ Pegadinha: GuardDuty como resposta de "visão única". GuardDuty é **uma das fontes**.

## Para explicar em voz alta (30 a 60 segundos)
"O Security Hub é a sala de controle da segurança. Ele junta num único painel os alertas do GuardDuty, do Inspector, do Macie e de parceiros, e ainda confere se minha conta segue padrões de segurança. Funciona em várias contas. Ele não detecta nada sozinho: organiza o que os outros serviços enxergam."

## Teste-se
**P:** Quais serviços alimentam o Security Hub?
**R:** GuardDuty, Inspector, Macie, Firewall Manager, Access Analyzer e parceiros.

**P:** O que significa CSPM?
**R:** Gerenciamento de postura de segurança na nuvem.

**P:** O Security Hub detecta ameaças?
**R:** Não, ele agrega achados e checa padrões.

**P:** Pistas do enunciado para escolhê-lo?
**R:** Painel único, visão consolidada, várias contas.

**P:** Qual serviço investiga a causa raiz dos achados?
**R:** Amazon Detective.

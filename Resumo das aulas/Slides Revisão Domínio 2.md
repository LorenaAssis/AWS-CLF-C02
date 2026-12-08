# Revisão Domínio 2: Segurança e conformidade (slides do professor)

## Roteiro da aula

1. Responsabilidade compartilhada (definição, dicas e 4 questões)
2. AWS IAM: users, groups e roles; autenticação x autorização; políticas JSON (2 questões)
3. AWS WAF
4. AWS Shield Standard e Advanced, com explicação de DDoS (2 questões)
5. Amazon CloudWatch (coletar, monitorar, atuar, analisar)
6. AWS CloudTrail (e diferença para o CloudWatch)
7. AWS Config (3 questões junto com CloudWatch e CloudTrail)
8. AWS Organizations
9. AWS Artifact
10. AWS Trusted Advisor (3 questões junto com Organizations e Artifact)

## Assuntos principais

1. **Responsabilidade compartilhada:** AWS cuida da segurança DA nuvem (hardware, infraestrutura, instalações físicas, patches da infraestrutura); o cliente cuida da segurança NA nuvem (IAM, MFA, security groups, SO e aplicações).
2. **IAM, users, groups e roles:** users têm credenciais permanentes; roles são autenticação temporária; groups não contêm outros groups. Root não se compartilha e vale o privilégio mínimo.
3. **Autenticação x autorização:** quem você é (users, groups, roles) x o que pode fazer (políticas e permissões, documentos JSON).
4. **AWS WAF:** firewall de aplicação web, camada 7 HTTP, Web ACL; barra SQLi e XSS; geo-match, size constraints, rate-based rules.
5. **AWS Shield:** mitiga DDoS. Standard é gratuito (camadas 3 e 4); Advanced é pago, com suporte 24x7, DRT e proteção extra em EC2, ELB, CloudFront, Global Accelerator e Route 53.
6. **Amazon CloudWatch:** métricas, logs, dashboards e alarmes de desempenho. Métrica padrão a cada 5 min, detalhada por minuto (paga); EC2 mede CPU, status check e rede, não RAM. Alarmes acionam Auto Scaling, ações no EC2 e SNS; estados OK, INSUFFICIENT_DATA, ALARM; logs até 15 meses.
7. **AWS CloudTrail:** auditoria, governança e conformidade; descobre quem fez o quê. CloudWatch é desempenho, CloudTrail é auditoria.
8. **AWS Config:** avalia e audita configurações dos recursos, guarda histórico no S3, notifica via SNS. É regional.
9. **AWS Organizations:** várias contas gerenciadas centralmente, faturamento consolidado, pooling de reservas, SCP, conta principal, API de criação de contas. Serviço global.
10. **AWS Artifact:** artefatos de conformidade (ISO, PCI, SOC) e acordos (BAA, HIPAA) para auditorias.
11. **AWS Trusted Advisor:** recomendações em custo, desempenho, segurança, tolerância a falhas, limites de serviço e excelência operacional; o alcance depende do plano de suporte.

## Serviços citados

- AWS Identity and Access Management (IAM)
- AWS WAF
- AWS Shield Standard
- AWS Shield Advanced
- Amazon CloudWatch
- AWS CloudTrail
- AWS Config
- AWS Organizations
- AWS Artifact
- AWS Trusted Advisor
- Amazon S3
- Amazon EC2
- Amazon EBS
- AWS Lambda (e Lambda@Edge)
- Amazon SNS
- Amazon EC2 Auto Scaling
- Elastic Load Balancing
- Amazon CloudFront
- AWS Global Accelerator
- Amazon Route 53
- AWS Support (planos Basic, Developer, Business, Enterprise On-Ramp e Enterprise)

## Macetes e dicas de prova

- Security OF the cloud é da AWS; security IN the cloud é do cliente.
- Usuários têm credenciais permanentes; funções (roles) têm credenciais temporárias.
- Usuário root NÃO se compartilha; use privilégio mínimo.
- Grupos contêm usuários, mas NÃO contêm outros grupos.
- Políticas IAM são documentos JSON.
- WAF: camada 7, SQLi, XSS, geo-match, rate-based rules.
- Shield Standard é gratuito; Shield Advanced é pago, 24x7 e tem o DRT.
- CloudWatch é performance (CPU, não RAM); CloudTrail é auditoria (quem fez); Config é configuração e conformidade.
- AWS Config é regional e guarda o histórico no S3.
- AWS Organizations é global; usa SCP e consolida o faturamento.
- Artifact: relatórios ISO, PCI, SOC e acordos BAA e HIPAA.
- Trusted Advisor: seis categorias; chaves IAM sem rotação caem nele.

## Questões dos slides

Cada questão aparece em dois slides seguidos (enunciado e depois o mesmo enunciado, provavelmente com a resposta destacada). A extração foi só de texto, sem ver o destaque; por isso as respostas abaixo vêm do conteúdo oficial da AWS (resposta não estava no texto dos slides).

1. **Responsabilidade do cliente:** A) patches de infraestrutura do S3; B) segurança física dos data centers; C) MFA para usuários IAM; D) atualizações de SO no Lambda@Edge. **Resposta: C.** MFA/IAM é segurança NA nuvem.
2. **Bucket S3, tarefa da AWS:** A) ciclo de vida; B) versionamento; C) implantação global em minutos; D) políticas de bucket; E) proteger a infraestrutura do S3. **Resposta: E.** O resto é configuração do cliente.
3. **O que a AWS é responsável:** A) rede e firewall; B) criptografia do lado do cliente; C) hardware e infraestrutura; D) permissões de usuário. **Resposta: C.**
4. **Duas tarefas da AWS:** A) configurar IAM; B) security groups no EC2; C) acesso às instalações físicas; D) patches em apps no EC2; E) manutenção e patches da infraestrutura. **Resposta: C e E.**
5. **Boa prática IAM:** A) chaves do root; B) permissões amplas; C) ativar MFA; D) não rotacionar credenciais. **Resposta: C.**
6. **Analista só lê um bucket S3, qual princípio:** A) AmazonS3FullAccess; B) credenciais root; C) privilégio mínimo; D) desativar roles. **Resposta: C.**
7. **Acesso ao DRT com Business Support:** A) Shield Standard; B) Enterprise Support; C) WAF; D) Shield Advanced. **Resposta: D.** DRT é do Shield Advanced.
8. **Bloquear usuários de certos países:** A) Shield Standard; B) WAF; C) Config; D) Shield Advanced. **Resposta: B.** Regra geo-match do WAF.
9. **Monitorar CPU do EC2:** A) CloudWatch; B) CloudTrail; C) Trusted Advisor; D) Config. **Resposta: A.**
10. **Registrar e avaliar mudanças de configuração e corrigir:** A) CloudWatch; B) CloudTrail; C) Trusted Advisor; D) Config. **Resposta: D.**
11. **Quem excluiu recursos ontem:** A) CloudWatch; B) CloudTrail; C) Trusted Advisor; D) Config. **Resposta: B.** CloudTrail registra as chamadas de API por usuário.
12. **Fatura consolidada e gestão central de segurança em várias contas:** A) Artifact; B) Organizations; C) Config; D) Trusted Advisor. **Resposta: B.**
13. **Relatórios, certificações e atestados de terceiros da AWS:** A) Artifact; B) Organizations; C) Config; D) Trusted Advisor. **Resposta: A.**
14. **Chaves de acesso IAM sem rotação recente:** A) Artifact; B) Organizations; C) Config; D) Trusted Advisor. **Resposta: D.**

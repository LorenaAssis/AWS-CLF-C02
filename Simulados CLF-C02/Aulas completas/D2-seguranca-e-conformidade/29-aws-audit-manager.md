# AWS Audit Manager

> Domínio 2 · Tarefa 2.2 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 3 questões do banco
> Busca: AWS Audit Manager, evidências, auditoria contínua, frameworks de conformidade

## Em uma frase
O AWS Audit Manager **coleta evidências automaticamente** do seu uso da AWS e as mapeia a requisitos de normas e regulamentos, para facilitar auditorias **contínuas**.

## Explicando como se fosse para um amigo
Auditoria costuma ser uma maratona: quando o auditor chega, o time corre atrás de prints, planilhas e logs de meses. O Audit Manager é o **assistente que vai guardando as provas o ano inteiro**, já organizadas por regra ("controle 3.2 da norma X: aqui estão as evidências"). Quando o auditor chega, o relatório está pronto.

## Como funciona
- Oferece **frameworks prontos** (conjuntos de controles) para normas como **PCI DSS, HIPAA, GDPR, SOC 2** (entre outras) ou **personalizados**.
- **Coleta evidências** sozinho de fontes como **AWS CloudTrail**, **AWS Config**, **Security Hub** e chamadas de API.
- Organiza por **controle** e gera **relatórios** prontos para o auditor.
- Permite **delegar** controles a pessoas e manter a **cadeia de custódia** das evidências.
- Foco: **o seu uso** da AWS (diferente do Artifact, que entrega documentos da própria AWS).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "coletar evidências automaticamente para auditorias" | **Audit Manager** |
| "mapear o uso dos serviços a requisitos de normas e regulamentos" | **Audit Manager** |
| "auditoria contínua", "relatórios de auditoria prontos" | **Audit Manager** |
| "relatórios SOC/ISO da AWS" | **Artifact** (não Audit Manager) |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Audit Manager x Artifact | Artifact: documentos **da AWS**. Audit Manager: evidências **do seu uso** |
| Audit Manager x Config | Config avalia configurações; o Audit Manager usa o Config como fonte de evidência |
| Audit Manager x CloudTrail | CloudTrail registra ações. Audit Manager organiza para auditoria |
| Audit Manager x Security Hub | Security Hub: postura e alertas. Audit Manager: provas de conformidade |
| Audit Manager x GuardDuty/Detective | Esses detectam e investigam ameaças |

## Preço e custo
Cobra pelo **volume de evidências coletadas** (avaliações de recursos, uma evidência por avaliação), com nível gratuito para quem assina pela primeira vez (35.000 avaliações por mês durante dois meses calendário). Os serviços que fornecem dados (Config, CloudTrail) têm custo próprio.

## Segurança e responsabilidade compartilhada
A AWS opera o serviço. O **cliente** escolhe o framework, designa responsáveis, revisa as evidências e entrega ao auditor. A conformidade da carga de trabalho é do cliente.

## O que o professor falou
O professor não tratou o Audit Manager nas Aulas 1, 2 e 4. Na **Aula 2** ele distinguiu o Artifact (documentos da AWS) das demais ferramentas.

## Como a prova cobra
- "Coletar evidências automaticamente para auditorias, mapeando o uso dos serviços AWS a requisitos de normas" → **Audit Manager**. Distratores: GuardDuty, Trusted Advisor, Detective.
- No banco aparece pouco (3 questões), mas costuma ser a pergunta de "evidências", em contraste com o Artifact ("relatórios da AWS").
- ⚠️ Pegadinha: "relatório de conformidade" faz pensar em Artifact. Se o enunciado fala **coletar evidências do meu uso** para auditoria, é Audit Manager.

## Para explicar em voz alta (30 a 60 segundos)
"O Audit Manager junta, o ano todo, as provas de que eu estou em conformidade com normas como PCI e HIPAA. Ele colhe evidências do CloudTrail e do Config, organiza por controle e gera o relatório para o auditor. Artifact é o papel da AWS; Audit Manager é a prova da minha conta."

## Teste-se
**P:** O que o Audit Manager coleta?
**R:** Evidências do uso da AWS para auditorias.

**P:** Artifact ou Audit Manager para relatório SOC da AWS?
**R:** Artifact.

**P:** Artifact ou Audit Manager para provar a minha conformidade?
**R:** Audit Manager.

**P:** De onde ele tira evidências?
**R:** CloudTrail, Config, Security Hub e APIs.

**P:** A auditoria é pontual ou contínua?
**R:** Contínua.

# AWS Artifact e programas de conformidade (SOC, PCI DSS, ISO, HIPAA, LGPD/GDPR)

> Domínio 2 · Tarefa 2.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 62 questões do banco (muitas como distrator)
> Busca: AWS Artifact, relatórios de conformidade, SOC, ISO, PCI DSS, HIPAA, BAA, LGPD, GDPR

## Em uma frase
O AWS Artifact é o **portal de autoatendimento** onde você baixa, sem custo, os **relatórios de auditoria e certificações da AWS** (SOC, ISO, PCI) e aceita **acordos** (como o BAA do HIPAA).

## Explicando como se fosse para um amigo
Um cliente grande ou um auditor pergunta: "esse seu fornecedor, a AWS, é confiável? Tem selo de qualidade?". O Artifact é a **gaveta de diplomas e atestados**: você abre, pega o certificado emitido por **auditores independentes**, imprime e entrega ao auditor. Não é um scanner da sua conta; é a **papelada da própria AWS**. O professor contou o caso da empresa que queria migrar mas temia não ser aceita (saúde ou cartão de crédito): consulta o Artifact, baixa e leva ao cliente.

## Como funciona
- **Portal gratuito** dentro do console. Dois blocos:
  - **AWS Artifact Reports:** relatórios e certificações de conformidade, de terceiros (auditores). Exemplos: **SOC 1, 2 e 3**, **ISO 27001** e outras ISO, **PCI DSS**, relatórios do setor financeiro e governamental.
  - **AWS Artifact Agreements:** acordos online, como o **BAA (Business Associate Addendum)** para **HIPAA** (dados de saúde) e acordos de proteção de dados (como o adendo de proteção de dados do GDPR).
- **Quem usa:** áreas de conformidade, jurídico e auditoria, para provar que a **infraestrutura da AWS** segue as normas.
- Os documentos podem ter **confidencialidade** (aceitar termos antes do download).

**Principais programas de conformidade (reconhecimento rápido):**

| Sigla | Tema |
|---|---|
| **SOC 1/2/3** | Controles de organização de serviços (finanças, segurança, disponibilidade, confidencialidade) |
| **ISO 27001** e afins | Gestão de segurança da informação |
| **PCI DSS** | Dados de cartão de pagamento |
| **HIPAA** | Dados de saúde (EUA) |
| **GDPR** | Proteção de dados pessoais na União Europeia |
| **LGPD** | Proteção de dados pessoais no Brasil |

**Ponto central:** a AWS entrega **infraestrutura certificada**, mas **a conformidade da sua carga de trabalho com as leis é sua**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "relatórios de conformidade", "SOC", "ISO", "PCI" | **AWS Artifact** |
| "certificações, acreditações e atestados de terceiros emitidos pela AWS" | **AWS Artifact** |
| "baixar relatórios sob demanda para um auditor" | **AWS Artifact** |
| "aceitar o BAA", "acordos" | **AWS Artifact** |
| "documentação da AWS para auditoria interna" | **AWS Artifact** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Artifact x Config | Artifact: documentos **da AWS**. Config: avalia **os seus** recursos |
| Artifact x Audit Manager | Artifact: relatórios da AWS. Audit Manager: **coleta evidências do seu uso** para auditoria |
| Artifact x CloudTrail | CloudTrail registra ações na sua conta |
| Artifact x Security Hub | Security Hub verifica a postura de segurança da sua conta |
| Artifact x AWS Support | Pedir documento de conformidade **não** é abrir caso: é no Artifact |
| Conformidade da AWS x do cliente | AWS: infraestrutura. Cliente: como usa os serviços |

## Preço e custo
O Artifact é **gratuito** (relatórios e acordos).

## Segurança e responsabilidade compartilhada
A AWS é responsável pela conformidade **da nuvem** (e a prova com auditorias). O **cliente** é responsável por **usar os serviços de forma que cumpra as leis** aplicáveis ao seu negócio. A conformidade **varia por serviço, país e setor**.

## O que o professor falou
🎓 **Aula 1 e 2:** "portal de acesso a **documentos de segurança e conformidade**", chamados **artefatos**: relatórios e certificações (**ISO, PCI, SOC**), acordos **BAA e HIPAA**, úteis para **auditorias internas e conformidade**. Palavras-chave: **relatórios, certificações, acreditações, atestados de terceiros emitidos pela AWS**. Cenário: servidor queimado que levou a empresa a migrar; a dúvida era se a empresa seria aceita (clínica de estética, cartão de crédito) → consulta o Artifact, baixa e envia ao auditor. Questão da aula: "qual serviço fornece relatórios, certificações, acreditações e atestados de terceiros emitidos pela AWS?" → **Artifact**.

## Como a prova cobra
- "Auditor pede relatórios SOC da AWS, qual serviço permite baixá-los sob demanda?" → **Artifact**. Distratores: Config, Inspector, CloudTrail.
- "Aceitar o adendo comercial (BAA) com a AWS, onde?" → **Artifact**. Distratores: Trusted Advisor, Support Center, Health Dashboard.
- "Quem garante que o uso dos serviços atenda às leis do país?" → **O cliente, apoiado pelas certificações da AWS**. Distrator: "a AWS, automaticamente".
- "Demonstrar conformidade em auditoria (duas)" → **Artifact e Config**.
- ⚠️ Pegadinha: o Artifact aparece como **distrator** em dezenas de questões. Só é a resposta quando há **documento, relatório, certificação ou acordo** da AWS.

## Para explicar em voz alta (30 a 60 segundos)
"O Artifact é onde eu baixo, de graça, os relatórios e certificações da AWS, como SOC, ISO e PCI, e aceito acordos como o BAA para saúde. Uso quando um auditor ou cliente pergunta se a AWS é confiável. Ele prova a conformidade da infraestrutura da AWS, mas a conformidade da minha aplicação com a LGPD ou outras leis continua sendo minha responsabilidade."

## Teste-se
**P:** O que o Artifact entrega?
**R:** Relatórios de auditoria e certificações da AWS, e acordos como o BAA.

**P:** Ele tem custo?
**R:** Não.

**P:** Qual sigla é de cartões de pagamento?
**R:** PCI DSS.

**P:** O Artifact avalia a configuração dos meus recursos?
**R:** Não, isso é o Config.

**P:** Quem garante a conformidade da carga de trabalho com a lei?
**R:** O cliente.

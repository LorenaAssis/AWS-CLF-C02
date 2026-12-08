# Amazon GuardDuty

> Domínio 2 · Tarefa 2.4 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 34 questões do banco
> Busca: Amazon GuardDuty, detecção de ameaças, atividade maliciosa, comportamento incomum, achados

## Em uma frase
O Amazon GuardDuty é o serviço de **detecção de ameaças** que analisa logs da sua conta com aprendizado de máquina e **alerta** quando vê atividade suspeita ou maliciosa.

## Explicando como se fosse para um amigo
É o **vigia com câmeras e muita experiência** do seu condomínio. Ele não impede ninguém na portaria (isso é o WAF) nem confere se as janelas têm defeito (isso é o Inspector). Ele fica assistindo o que acontece e dispara o alarme quando algo foge do normal: "esse morador acessou o prédio às 3 da manhã, de outro país, e começou a copiar tudo". Você não instala nada em cada máquina: ele lê os registros que já existem.

## Como funciona
- **Detecção contínua** de ameaças na conta e nas cargas de trabalho, sem agentes para instalar.
- **Fontes de dados analisadas:** eventos do **AWS CloudTrail**, **VPC Flow Logs** e **logs de consultas DNS** (e, em recursos adicionais, S3, EKS, RDS, Lambda e monitoramento de runtime, como planos de proteção opcionais).
- Usa **aprendizado de máquina**, detecção de anomalias e **listas de ameaças** conhecidas (IPs e domínios maliciosos).
- Gera **achados (findings)** com severidade. Exemplos: instância EC2 se comunicando com endereços de **mineração de criptomoedas**, credenciais usadas de local incomum, tentativa de **força bruta** em SSH, acesso estranho ao S3.
- Pode **enviar os achados** ao **Amazon EventBridge**, ao **AWS Security Hub** e ao **Amazon Detective**, e acionar respostas automáticas (por exemplo, uma função Lambda).
- Funciona com **várias contas** (administrador delegado com Organizations).
- É um serviço **regional** (ative nas regiões que usa).
- **Detecta e alerta, não bloqueia por conta própria.** A ação é sua ou de uma automação.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "detecção de ameaças", "atividade maliciosa", "comportamento incomum" | **GuardDuty** |
| "analisa CloudTrail, VPC Flow Logs e logs de DNS" | **GuardDuty** |
| "monitoramento automático de ameaças às cargas de trabalho" | **GuardDuty** |
| "instância se comunicando com mineração de criptomoedas" | **GuardDuty** |
| "credenciais comprometidas", "reconhecimento de ataque" | **GuardDuty** |
| "aprendizado de máquina para ameaças" | **GuardDuty** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| GuardDuty x Inspector | GuardDuty: **ameaça em curso**. Inspector: **vulnerabilidade** de software (CVE) |
| GuardDuty x Macie | GuardDuty: atividade suspeita. Macie: **dados sensíveis** no S3 |
| GuardDuty x Shield | Shield **mitiga** DDoS. GuardDuty **detecta** e alerta |
| GuardDuty x Detective | GuardDuty detecta. Detective **investiga a causa raiz** do achado |
| GuardDuty x CloudTrail | CloudTrail apenas **registra** as chamadas. GuardDuty analisa e **diz o que é suspeito** |
| GuardDuty x Security Hub | Security Hub **agrega** os alertas (GuardDuty é uma das fontes) |
| GuardDuty x WAF | WAF bloqueia na entrada. GuardDuty não bloqueia |

## Preço e custo
Paga pelo **volume de eventos e dados analisados** (CloudTrail, Flow Logs, DNS), com **período de teste gratuito de 30 dias**. Sem custo de implantação nem agentes.

## Segurança e responsabilidade compartilhada
A AWS opera o serviço e mantém os modelos de detecção. O **cliente** habilita, lê os achados e **decide o que fazer** (isolar a instância, revogar chave). Ligar o GuardDuty é responsabilidade do cliente.

## O que o professor falou
O professor não detalhou o GuardDuty nas Aulas 1, 2 e 4.

## Como a prova cobra
- "Detecta ameaças analisando CloudTrail, VPC Flow Logs e logs de DNS com aprendizado de máquina" → **GuardDuty**. Distratores: Inspector, Config, Macie.
- "Principal caso de uso do GuardDuty" → **monitoramento automático de ameaças às cargas de trabalho**. Distratores: SQL injection (WAF), DDoS (Shield).
- "Detectar atividade maliciosa e depois investigar a causa raiz (duas)" → **GuardDuty e Detective**.
- ⚠️ Pegadinha: marcar GuardDuty para "vulnerabilidades de software em EC2" (é Inspector) ou "dados pessoais no S3" (é Macie).

## Para explicar em voz alta (30 a 60 segundos)
"O GuardDuty é o vigia inteligente da minha conta. Ele lê os logs que já existem, como CloudTrail, fluxo de rede e DNS, e usa aprendizado de máquina para achar comportamento suspeito, como uma instância falando com um endereço de mineração de criptomoeda. Ele só alerta, não bloqueia. Para vulnerabilidade é o Inspector, para dado sensível é o Macie."

## Teste-se
**P:** O que o GuardDuty analisa?
**R:** CloudTrail, VPC Flow Logs e logs de DNS.

**P:** Ele bloqueia ataques?
**R:** Não, detecta e alerta.

**P:** GuardDuty ou Inspector para detectar criptomineração em uma instância?
**R:** GuardDuty (ameaça em curso).

**P:** Precisa instalar agente?
**R:** Não.

**P:** Quem investiga a causa raiz de um achado do GuardDuty?
**R:** Amazon Detective.

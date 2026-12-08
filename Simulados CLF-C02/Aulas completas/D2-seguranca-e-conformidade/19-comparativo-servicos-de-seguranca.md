# Comparativo: GuardDuty x Inspector x Macie x Security Hub x Detective x Shield x WAF

> Domínio 2 · Tarefa 2.4 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 60 questões do banco (soma aproximada dos sete serviços)
> Busca: GuardDuty, Inspector, Macie, Security Hub, Detective, Shield, WAF, qual serviço de segurança

## Em uma frase
Cada um destes sete serviços responde a **uma pergunta diferente**: o que está sendo atacado, o que está vulnerável, onde estão os dados sensíveis, onde vejo tudo junto e como investigo.

## Explicando como se fosse para um amigo
Pense em um banco. O **Shield** é a barreira que segura a multidão na calçada. O **WAF** é o segurança da porta que confere o que cada pessoa traz. O **Inspector** é o vistoriador que procura defeito no prédio. O **GuardDuty** é a central de câmeras que percebe comportamento suspeito. O **Macie** é quem sabe em quais cofres há dados de clientes. O **Detective** é o perito que investiga depois de um incidente. O **Security Hub** é a sala de controle com todos os alertas num painel.

## Como funciona
A decisão é sempre: **o que o enunciado quer fazer?**

| Serviço | Pergunta que responde | Tipo | Alvo |
|---|---|---|---|
| **AWS Shield** | "Estão derrubando meu site por volume?" | **Proteção** (mitiga) | Ataques DDoS (camadas 3 e 4) |
| **AWS WAF** | "Quais requisições web posso barrar?" | **Proteção** (bloqueia) | Requisições HTTP/HTTPS (camada 7): SQL injection, XSS, países, taxa |
| **Amazon Inspector** | "Meus servidores têm falha conhecida?" | **Prevenção** (acha falhas) | EC2, contêineres no ECR, Lambda (CVE) |
| **Amazon GuardDuty** | "Alguém está agindo de forma suspeita agora?" | **Detecção** (alerta) | CloudTrail, VPC Flow Logs, DNS |
| **Amazon Macie** | "Onde estão os dados sensíveis?" | **Descoberta** | Dados no Amazon S3 |
| **Amazon Detective** | "O que causou este achado?" | **Investigação** | Grafo de CloudTrail, Flow Logs, achados |
| **AWS Security Hub** | "Como está minha segurança no todo?" | **Visão central e conformidade** | Agrega alertas dos demais e checa padrões |

Ordem do tempo de um incidente: **prevenir** (Inspector, WAF, Shield) → **detectar** (GuardDuty, Macie) → **investigar** (Detective) → **visão geral** (Security Hub).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "DDoS", "negação de serviço", "DRT" | **Shield** (DRT = Advanced) |
| "SQL injection", "XSS", "bloquear países", "requisições por segundo" | **WAF** |
| "vulnerabilidades", "CVE", "pacotes desatualizados" | **Inspector** |
| "atividade maliciosa", "comportamento incomum", "criptomineração" | **GuardDuty** |
| "dados sensíveis", "PII", "informações pessoais no S3" | **Macie** |
| "causa raiz", "investigar achado" | **Detective** |
| "painel único", "visão consolidada", "CSPM", "padrões de segurança" | **Security Hub** |
| "regras de firewall em várias contas" | **Firewall Manager** |

## Não confunda com
| Duplas que a prova mistura | Diferença que decide |
|---|---|
| GuardDuty x Inspector | Ameaça **acontecendo** x falha **esperando** para ser explorada |
| WAF x Shield | **Conteúdo** da requisição x **volume** do tráfego |
| GuardDuty x Detective | **Detecta** x **investiga** |
| GuardDuty x Security Hub | Uma fonte de alerta x o **painel** que reúne todas |
| Macie x GuardDuty | **Conteúdo** dos dados x **comportamento** na conta |
| CloudTrail x GuardDuty | CloudTrail **registra**. GuardDuty **interpreta** e alerta |
| Trusted Advisor x Security Hub | Conselhos gerais em 5 categorias na prova (6 hoje, com excelência operacional) x foco só em segurança com padrões |

## Preço e custo
Shield Standard é grátis; os demais cobram por uso (eventos, recursos verificados, dados processados, regras ou requisições). Vários têm **teste gratuito de 15 a 30 dias** (Inspector 15 dias; GuardDuty, Macie, Security Hub e Detective 30 dias). Os valores não são cobrados na prova.

## Segurança e responsabilidade compartilhada
Em todos, a AWS opera o serviço e o **cliente ativa, configura e age nos resultados**. Os serviços de segurança são **ferramentas**; usá-los é do cliente (segurança NA nuvem).

## O que o professor falou
🎓 **Aula 2:** destacou **WAF** (camada 7, países, SQL injection) e **Shield** (DDoS, Standard grátis, Advanced com DRT 24x7). Macete dele: **"proteção de aplicação web" = WAF**, **"DRT" = Shield Advanced**. Ele não detalhou GuardDuty, Inspector, Macie, Security Hub nem Detective nas aulas 1, 2 e 4.

## Como a prova cobra
- "Detectar ameaças analisando CloudTrail, Flow Logs e DNS" → **GuardDuty**.
- "Verificar vulnerabilidades em EC2 e contêineres" → **Inspector**.
- "Descobrir dados sensíveis no S3" → **Macie**.
- "Agregar alertas em painel único, com conformidade" → **Security Hub**.
- "Detectar atividade maliciosa e investigar a causa raiz (duas)" → **GuardDuty e Detective**.
- "Aplicação web contra requisições maliciosas e DDoS (duas)" → **WAF e Shield**.
- ⚠️ Pegadinha: o enunciado traz os dois verbos. "Detectar **e** investigar" pede dois serviços.

## Para explicar em voz alta (30 a 60 segundos)
"Eu separo pelo verbo. Barrar volume é o Shield. Barrar requisição maliciosa é o WAF. Achar falha em software é o Inspector. Perceber comportamento suspeito é o GuardDuty. Encontrar dado sensível no S3 é o Macie. Investigar a causa é o Detective. Ver tudo junto é o Security Hub. Se o enunciado diz 'vulnerabilidade' penso Inspector; se diz 'ameaça' penso GuardDuty."

## Teste-se
**P:** Qual serviço para PII no S3?
**R:** Macie.

**P:** Qual a diferença entre GuardDuty e Inspector?
**R:** GuardDuty detecta ameaça em curso; Inspector acha vulnerabilidade de software.

**P:** Qual serviço agrega os alertas dos demais?
**R:** Security Hub.

**P:** WAF ou Shield para bloquear SQL injection?
**R:** WAF.

**P:** Qual serviço investiga a causa raiz depois do alerta?
**R:** Detective.

# Amazon Detective

> Domínio 2 · Tarefa 2.4 · Prioridade: ⭐ (eventual) · Aparece em 12 questões do banco
> Busca: Amazon Detective, causa raiz, investigação de segurança, grafo de comportamento

## Em uma frase
O Amazon Detective **investiga a causa raiz** de um achado de segurança, correlacionando logs e atividade em um grafo para mostrar **o que aconteceu, quem e como**.

## Explicando como se fosse para um amigo
O GuardDuty é o alarme que toca: "algo estranho aconteceu". O **Detective é o perito** que chega depois, junta as imagens das câmeras, os registros da portaria e o histórico do suspeito, e monta a linha do tempo: "ele entrou por aqui, mexeu naquilo, e saiu por ali". Você sai do "tem algo errado" para "foi isso que ocorreu".

## Como funciona
- Coleta automaticamente dados de **AWS CloudTrail**, **VPC Flow Logs** e **achados do GuardDuty** e os organiza em um **grafo de comportamento** (aprendizado de máquina e análise estatística).
- Dá **visualizações** e a **linha do tempo** da atividade ligada a um usuário, função ou endereço IP.
- Ajuda a responder: "isso é um incidente real?", "qual o alcance?", "qual a origem?".
- Você pode abrir o Detective **direto de um achado** do GuardDuty ou do Security Hub.
- Funciona com **várias contas** (Organizations).
- Não gera alertas nem bloqueia. É de **investigação**, depois que algo foi sinalizado.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "investigar a causa raiz de um achado de segurança" | **Amazon Detective** |
| "analisar e visualizar a atividade que levou ao incidente" | **Detective** |
| "correlacionar dados para entender um incidente" | **Detective** |
| "detectar atividade maliciosa **e depois** investigar" | **GuardDuty + Detective** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Detective x GuardDuty | GuardDuty **detecta**. Detective **investiga** o que foi detectado |
| Detective x CloudTrail | CloudTrail é o **registro bruto**. Detective **analisa e visualiza** esses registros |
| Detective x Security Hub | Security Hub centraliza alertas. Detective explica a origem |
| Detective x Inspector/Macie | Inspector: vulnerabilidades. Macie: dados sensíveis |
| Detective x Audit Manager | Audit Manager coleta evidências de conformidade, não investiga incidentes |

## Preço e custo
Cobra pelo **volume de dados ingeridos** (por GB, por conta e por região), com teste gratuito de 30 dias. Não há implantação de agentes.

## Segurança e responsabilidade compartilhada
A AWS opera o Detective. O **cliente** o ativa, interpreta os resultados e responde ao incidente.

## O que o professor falou
O professor não tratou o Detective nas Aulas 1, 2 e 4.

## Como a prova cobra
- "Detectar atividade maliciosa e, depois, investigar a causa raiz de um achado (duas)" → **GuardDuty e Detective**. Distratores: Macie, Artifact, Inspector.
- Aparece como **distrator** em questões de Audit Manager ("coletar evidências automaticamente"), Macie (dados sensíveis) e Firewall Manager.
- ⚠️ Pegadinha: marcar Detective para "detectar". Ele não detecta; **explica** o que foi detectado.

## Para explicar em voz alta (30 a 60 segundos)
"O Detective é o perito de segurança. Quando o GuardDuty avisa que algo está errado, o Detective junta os logs, como CloudTrail e fluxo de rede, monta um grafo e me mostra a linha do tempo: quem fez, de onde, o que mexeu. Ele serve para investigar a causa raiz, não para detectar."

## Teste-se
**P:** Qual é a função do Detective?
**R:** Investigar a causa raiz de achados de segurança.

**P:** Quais dados ele usa?
**R:** CloudTrail, VPC Flow Logs e achados do GuardDuty.

**P:** Ele detecta ameaças?
**R:** Não, o GuardDuty detecta.

**P:** Qual dupla a prova cobra junta?
**R:** GuardDuty (detecta) e Detective (investiga).

**P:** Ele instala agentes?
**R:** Não.

# Pilar Confiabilidade (Reliability)

> Domínio 1 · Tarefa 1.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 29 questões do banco
> Busca: Confiabilidade, recuperar-se automaticamente de falhas, testar procedimentos de recuperação, escalar horizontalmente, parar de adivinhar capacidade

## Em uma frase
Confiabilidade é a capacidade de uma carga de trabalho **funcionar corretamente e de forma consistente**, **recuperar-se sozinha de falhas** e atender à demanda.

## Explicando como se fosse para um amigo
Pense num prédio com gerador, extintores, saídas de emergência e simulados de evacuação. Quando falta luz, o gerador liga sozinho (recuperação automática). Quando alguém testa o simulado de incêndio, descobre cedo o que não funciona (testar procedimentos de recuperação). E, em vez de um elevador gigante único, são vários elevadores menores: se um quebra, os outros seguem (escalar horizontalmente).

O problema que resolve: sistemas que caem quando um componente falha e ninguém sabe se o plano de recuperação funciona de verdade.

## Como funciona
Princípios de design:
- **Recuperar-se automaticamente de falhas:** monitorar indicadores e disparar correção automática (substituir uma instância com defeito).
- **Testar os procedimentos de recuperação:** simular falhas de propósito (game days, chaos engineering) para validar o plano.
- **Escalar horizontalmente para aumentar a disponibilidade:** várias instâncias menores reduzem o impacto de uma falha individual.
- **Parar de adivinhar a capacidade:** usar elasticidade para acompanhar a demanda, evitando falta ou sobra.
- **Gerenciar mudanças por meio da automação:** mudanças controladas em vez de manuais.

Serviços e práticas ligados: **várias AZs**, **Elastic Load Balancing**, **Amazon EC2 Auto Scaling**, **Amazon RDS Multi-AZ**, **Amazon Route 53** (verificação de saúde e failover), **AWS Backup**, **Amazon CloudWatch** (alarmes), **AWS Elastic Disaster Recovery**.

Conceitos da área (veja também: Alta disponibilidade, tolerância a falhas e resiliência): ponto único de falha, failover, RTO e RPO (o professor não citou nas aulas; são termos de recuperação de desastres: quanto tempo para voltar e quanto dado se aceita perder).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "recuperação automática de falhas" | Confiabilidade |
| "testar procedimentos de recuperação", "simular falha de componentes" | Confiabilidade |
| "escalar horizontalmente para reduzir o impacto de uma falha" | Confiabilidade |
| "funcionar de forma consistente, como esperado" | Confiabilidade |
| "eliminar pontos únicos de falha" | Confiabilidade (Multi-AZ) |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Confiabilidade x Excelência operacional | Confiabilidade: **recuperar** de falha e continuar no ar. Operacional: **melhorar** processos e operar. |
| Confiabilidade x Eficiência de performance | Confiabilidade: falha. Eficiência: desempenho e recurso certo. |
| Confiabilidade x alta disponibilidade | HA é uma prática/resultado; Confiabilidade é o pilar que a engloba. |
| Confiabilidade x Segurança | Segurança impede acesso indevido; Confiabilidade lida com falhas e recuperação. |
| "Estabilidade" | Não é pilar: é distrator para Confiabilidade. |

## Preço e custo
Mais confiabilidade tende a custar mais (instâncias em várias AZs, Multi-AZ, backups, outra Região). O equilíbrio entre confiabilidade e custo é um trade-off clássico entre pilares. Veja também: Otimização de custos.

## Segurança e responsabilidade compartilhada
A AWS entrega Regiões, AZs e serviços com redundância. O cliente decide usar várias AZs, configurar Auto Scaling e Multi-AZ, fazer backups e testar a recuperação. A AWS não garante a disponibilidade da **sua arquitetura**.

## O que o professor falou
🎓 **Aula 1:** objetivo: sistemas funcionam mesmo com falha e **recuperam-se automaticamente**. Princípios: recuperar-se de falhas automaticamente, **testar procedimentos de recuperação** e parar de adivinhar capacidade. Citou Game Day e Chaos Monkey da Netflix (testar falhas de propósito). Questões ao vivo: "recuperação automática de interrupções" = Confiabilidade; "princípio de Confiabilidade" = testar procedimentos de recuperação. Também falou de baixo acoplamento: falhas não podem "cascatear".

## Como a prova cobra
- Princípio de design do pilar Confiabilidade → **recuperar-se automaticamente de falhas**.
- Empresa simula periodicamente a falha de componentes para validar recuperação → **Confiabilidade**.
- Substituir um servidor grande por vários menores para limitar o impacto de uma falha → **escalar horizontalmente**.
- Equipe automatiza recuperação, testa procedimentos e escala na horizontal → **Confiabilidade**.
- Pegadinha: eliminar recursos ociosos é **Otimização de custos**; desligar teste fora do horário por energia é **Sustentabilidade**.

## Para explicar em voz alta (30 a 60 segundos)
"Confiabilidade é fazer o sistema funcionar de forma consistente e se recuperar sozinho quando algo falha. Os princípios: recuperação automática, testar os procedimentos de recuperação de verdade, escalar na horizontal para que uma falha afete só uma parte, e não adivinhar capacidade. Na prática uso várias Zonas de Disponibilidade, Auto Scaling, balanceador e backups. Se a pergunta fala em falha e recuperação, é Confiabilidade."

## Teste-se
**P:** Qual princípio fala de simular falhas de propósito? / **R:** Testar os procedimentos de recuperação.
**P:** Por que escalar horizontalmente ajuda a confiabilidade? / **R:** A falha de uma instância afeta só uma pequena parte da carga.
**P:** "Estabilidade" é pilar? / **R:** Não.
**P:** Que serviços ajudam a eliminar pontos únicos de falha? / **R:** Várias AZs, Multi-AZ no RDS e Elastic Load Balancing.
**P:** Como diferenciar Confiabilidade de Excelência operacional? / **R:** Confiabilidade é se recuperar de falha; operacional é melhorar a forma de operar.

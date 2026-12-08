# AWS Organizations e faturamento consolidado (consolidated billing)

> Domínio 4 · Tarefa 4.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em cerca de 38 questões do banco (a maioria no domínio de segurança; aqui, o lado do custo)
> Busca: AWS Organizations, faturamento consolidado, consolidated billing, cobrança consolidada, conta de gerenciamento, conta master, desconto por volume

## Em uma frase
O faturamento consolidado do AWS Organizations junta várias contas AWS em uma fatura única e soma o uso delas para conseguir descontos por volume e compartilhar reservas.

## Explicando como se fosse para um amigo
É a **conta única do condomínio**: cada apartamento (conta AWS) consome, mas a administradora manda **um boleto só** para o responsável, e o condomínio inteiro negocia com a distribuidora como um cliente grande. Sem isso, a empresa recebe um boleto por conta ("e eu esqueço de pagar um", como disse o professor) e cada conta paga o preço de cliente pequeno.

## Como funciona
- Existe uma **conta de gerenciamento** (antes chamada **conta master** ou principal) que paga a fatura; as demais são **contas-membro**.
- **Uma fatura única** para todas as contas, mas com **detalhamento do gasto por conta** (dá para fazer o estorno/chargeback por departamento).
- **Soma do uso** para atingir **faixas de desconto por volume** (S3, transferência de dados, etc.).
- **Compartilha** o desconto de **Reserved Instances** e **Savings Plans**: se uma conta não usa a reserva, outra conta da organização com instâncias com os mesmos atributos pode aproveitá-la. O compartilhamento pode ser desligado.
- O faturamento consolidado **não tem custo adicional**.
- **Global** (diferente do Config, que é regional).
- Outros recursos do Organizations (não são de custo): **SCP** (políticas de controle de serviços) e **OUs** (unidades organizacionais). Criação de contas por API em segundos.
- Combina com **tags de alocação de custos** para ver quem gastou o quê (veja também: Tags de alocação de custos e AWS Cost Categories) e com **AWS Budgets** por conta.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "várias contas", "fatura única" | Cobrança consolidada do Organizations |
| "descontos por volume somando o uso" | Faturamento consolidado |
| "compartilhar RIs ou Savings Plans entre contas" | Organizations |
| "separar cargas por departamento para estorno" | Várias contas + faturamento consolidado |
| "gerenciar centralmente segurança e conformidade" | Organizations (SCP) |

## Não confunda com
| Termo | Diferença que decide |
|---|---|
| Organizations x IAM | IAM controla acesso dentro de **uma** conta; Organizations gerencia **várias** contas |
| Faturamento consolidado x Budgets | Consolidado junta e soma; Budgets alerta sobre limites |
| Organizations x Control Tower | Control Tower monta uma landing zone sobre o Organizations (visão geral, em outro domínio) |
| Conta de gerenciamento x contas-membro | Só a de gerenciamento paga a fatura |

## Preço e custo
- Gratuito para usar. O ganho vem de:
  - **Descontos por volume** das faixas somadas;
  - **Reservas compartilhadas** (RI e Savings Plans) que evitam desperdício;
  - **Fatura única**, mais simples de pagar e conciliar.
- A doc oficial confirma o compartilhamento de **descontos por volume, Reserved Instances e Savings Plans** entre as contas. Sobre créditos e Free Tier serem compartilhados, a página de faturamento consolidado não diz (conferir: não achei na doc).
- Dica de governança: use contas separadas por ambiente ou departamento e veja o custo de cada uma no Cost Explorer.

## O que o professor falou
🎓 **Aula 2:** Organizations existe para **gerenciar várias contas**; conta principal (master); é **global**. As duas características que mais caem: **faturamento consolidado** (uma fatura só, agrega custos, **compartilha economia de volume e instâncias reservadas**) e **SCP**. Questão da live: fatura consolidada e gerenciamento central de segurança → **Organizations**. Na prova o termo vem como "faturamento consolidado" (consolidated billing).

## Como a prova cobra
- **Várias contas, uma única fatura e descontos por volume** → cobrança consolidada do Organizations (Simulado 3). Distratores: Budgets, Cost Explorer, Savings Plans.
- **Separar cargas por departamento para estorno (duas)** → várias contas AWS + faturamento consolidado (Simulado 01).
- **RIs de uma conta sem uso** → o desconto pode ser aplicado a outra conta da organização com os mesmos atributos.
- ⚠️ Pegadinha: confundir com IAM, ou achar que o consolidado "bloqueia" gastos (não bloqueia, só consolida).

## Para explicar em voz alta (30 a 60 segundos)
"O Organizations deixa eu gerenciar várias contas AWS de um lugar só. Na parte de custo, o faturamento consolidado junta tudo em uma fatura, soma o uso para eu alcançar descontos por volume e ainda compartilha Reserved Instances e Savings Plans entre as contas, então nada fica sem uso. Não custa nada adicional, e mesmo com fatura única eu consigo ver quanto cada conta gastou."

## Teste-se
**P:** Quem paga a fatura numa organização?
**R:** A conta de gerenciamento (antes conta master).

**P:** Quais os dois benefícios de custo do faturamento consolidado?
**R:** Fatura única e descontos por volume somando o uso (mais compartilhamento de RIs e Savings Plans).

**P:** O faturamento consolidado tem custo extra?
**R:** Não.

**P:** O Organizations é global ou regional?
**R:** Global.

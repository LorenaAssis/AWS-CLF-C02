# Planos de suporte clássicos: Basic, Developer, Business, Enterprise On-Ramp e Enterprise

> Domínio 4 · Tarefa 4.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em cerca de 12 questões do banco (planos) e 10 (On-Ramp/Business)
> Busca: AWS Support, Basic Support, Developer Support, Business Support, Enterprise On-Ramp, Enterprise Support, plano de suporte, TAM, Concierge

## Em uma frase
O AWS Support tem cinco planos clássicos, em degraus: quanto mais caro, mais rápido o atendimento e mais acompanhamento, e é isso que a prova cobra.

## Explicando como se fosse para um amigo
Como os planos de saúde: **Basic** é o SUS (atendimento geral, todo mundo tem), **Developer** é o plano de consulta em horário comercial, **Business** é o plano com pronto-socorro 24 horas, **Enterprise On-Ramp** e **Enterprise** têm médico pessoal (o TAM) que acompanha a sua saúde e age antes do problema. Cada degrau inclui tudo do anterior.

## Como funciona
Todo cadastro novo nasce no **Basic**. A partir do Developer, paga-se mensalidade (mínimo fixo ou percentual do gasto na AWS; o professor citou US$ 29 no Developer e US$ 100 no Business).

| Item | Basic | Developer | Business | Enterprise On-Ramp | Enterprise |
|---|---|---|---|---|---|
| Para quem | Iniciantes | **Experimentação** | **Produção** | Produção/crítico, entrada no Enterprise | **Missão crítica** |
| Trusted Advisor | Verificações essenciais (limitado) | Limitado | **Completo** | Completo | Completo |
| Abertura de casos técnicos | Não (só conta e cobrança) | **1 pessoa** (e-mail, horário comercial) | **Várias** (24x7: telefone, chat, e-mail) | Várias | Várias |
| SLA de caso crítico | Não | Não | **60 min** (sistema de produção parado) | **30 min** | **15 min** |
| Software de terceiros | Não | Não | **Sim** | Sim | Sim |
| Orientação de arquitetura | Não | Geral | Contexto de uso | Sim | Sim |
| **Concierge** | Não | Não | Não | **Sim** | **Sim** |
| **TAM** | Não | Não | Não | **Sim (grupo de TAMs)** | **Sim (designado)** |
| Infrastructure Event Management | Não | Não | Pago à parte | Uma por ano sem custo (AWS Countdown) | Sim |

- **Basic:** atendimento de **conta e cobrança**, documentação, whitepapers, fóruns/re:Post, Health Dashboard e Trusted Advisor limitado.
- **Developer:** respostas de engenheiros por e-mail em horário comercial; orientação geral em até cerca de 24 horas úteis (conferir: não achei na doc atual, porque o plano está em descontinuação; a tabela clássica indica 24 horas úteis).
- **Business:** primeiro com **24x7 por telefone e chat** com engenheiro de nuvem; Trusted Advisor completo; suporte a **software de terceiros**.
- **Enterprise On-Ramp:** TAM compartilhado (pool), SLA de 30 min, Concierge.
- **Enterprise:** TAM **designado**, SLA de 15 min, o mais caro.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "sem custo", "incluído em todas as contas" | Basic |
| "testes e desenvolvimento", "e-mail em horário comercial", "menor custo" | Developer |
| "produção", "24x7 por telefone e chat", "Trusted Advisor completo", "menor custo" | Business |
| "TAM", "pool de TAMs", "mais barato que o Enterprise" | Enterprise On-Ramp |
| "TAM designado", "missão crítica", "Concierge" | Enterprise |
| "benefício adicional de Business para Enterprise" | TAM |

## Não confunda com
| Termo | Diferença que decide |
|---|---|
| Developer x Business | Developer: 1 pessoa, horário comercial. Business: várias pessoas, 24x7, Trusted Advisor completo |
| Business x Enterprise | O benefício adicional é o **TAM** (Trusted Advisor, 24x7 já existem no Business) |
| On-Ramp x Enterprise | Os dois têm TAM e Concierge; On-Ramp: pool, 30 min, mais barato. Enterprise: designado, 15 min |
| Suporte técnico x conta e cobrança | Atendimento de cobrança vale até no Basic |

## Preço e custo
- **Pagamento mensal:** maior entre um **mínimo fixo** e uma **percentagem do gasto mensal** na AWS. Valores citados pelo professor: Developer **US$ 29**, Business **US$ 100** (os de On-Ramp e Enterprise: US$ 5.500 e US$ 15.000 de mínimo mensal, segundo o FAQ oficial).
- Cobra-se por **conta** (ou por organização no Enterprise, conferir: o FAQ atual só diz que a AWS recomenda cobrir todas as contas da organização no Enterprise Support; no Business Support+ novo a assinatura pode ser feita no nível da organização).
- Regra do menor custo: **produção = Business**, **TA completo = Business**, **TAM = On-Ramp**.

## O que o professor falou
🎓 **Aula 4:** o exame cobra o **modelo antigo de 5 planos**. Macetes: **"Basic nem água"**; a "fronteira" Developer x Business (do Business para a direita muita coisa é igual: TA completo, 24x7, várias pessoas); **SLA: divide por dois** (60, 30, 15 minutos); **TAM só nos dois mais caros**; benefício **adicional** de Business para Enterprise = **TAM**. Pegadinha de TAM: no On-Ramp, ele descreveu como "um parceiro, meio terceirizado" e no Enterprise como gerente dedicado (a AWS descreve o On-Ramp com um grupo, ou "pool", de TAMs; para a prova, é só nos dois mais caros). Questões da live: TA completo pelo menor custo → **Business**; produção com menor custo de suporte → **Business**; planos com TAM → **Enterprise e Enterprise On-Ramp**.

## Como a prova cobra
- **Plano de menor custo com 24x7 por telefone, chat e e-mail** → Business (Simulado 1).
- **Plano sem custo em todas as contas** → Basic (Simulado 3).
- **Pequena empresa em testes, e-mail em horário comercial, menor custo** → Developer (Simulado 1).
- **Benefício adicional do Enterprise sobre o Business** → TAM designado (Simulado 01).
- **Quais planos têm TAM (duas)** → Enterprise e Enterprise On-Ramp (Simulado 06).
- **Concierge** → Enterprise (3º Simulado).
- ⚠️ Pegadinha: marcar Business para "TAM".

## Para explicar em voz alta (30 a 60 segundos)
"São cinco planos em degraus. O Basic é grátis, para todo mundo. O Developer é para testes, com suporte por e-mail em horário comercial para uma pessoa. O Business é para produção: 24x7 por telefone e chat, Trusted Advisor completo, resposta em 60 minutos para caso crítico. O On-Ramp e o Enterprise acrescentam o TAM e o Concierge, com 30 e 15 minutos de resposta. Macete: divide por dois."

## Teste-se
**P:** Qual o menor plano com suporte 24x7 por telefone e chat?
**R:** Business.

**P:** Quais planos incluem TAM?
**R:** Enterprise On-Ramp e Enterprise.

**P:** SLA de caso crítico em Business, On-Ramp e Enterprise?
**R:** 60, 30 e 15 minutos.

**P:** O que o Enterprise tem a mais que o Business?
**R:** O TAM (e o Concierge, o SLA menor e a orientação mais próxima).

**P:** Qual plano vem em todas as contas?
**R:** Basic.

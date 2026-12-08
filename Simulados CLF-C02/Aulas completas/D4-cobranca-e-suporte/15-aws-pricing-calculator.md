# AWS Pricing Calculator (Calculadora de Preços da AWS)

> Domínio 4 · Tarefa 4.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 20 questões do banco
> Busca: AWS Pricing Calculator, Calculadora de Preços, estimar custos, estimativa, TCO, antes de implantar

## Em uma frase
A Pricing Calculator **estima** quanto uma arquitetura vai custar na AWS antes de você criar qualquer recurso.

## Explicando como se fosse para um amigo
É o **orçamento do pedreiro antes da obra**: você diz "quero 2 servidores, 500 GB de armazenamento e esse tráfego", e ela devolve uma estimativa mensal. Ninguém constrói nada para saber o preço. O professor acrescentou: **nunca prometa o valor exato ao cliente**, porque o custo oscila (câmbio, uso real).

## Como funciona
- **Estima** custos de serviços AWS com base nas **configurações que você informa** (tipo de instância, Região, quantidade, horas, GB).
- **Não cria recursos** e **não precisa de conta AWS** para usar (funciona fora do console).
- Permite **comparar cenários** (por exemplo, a mesma carga em duas Regiões, ou On-Demand contra Reserved/Savings Plans).
- Permite montar **estimativas de arquitetura completa** com vários serviços e **salvar e compartilhar** (link, exportar CSV/PDF).
- Para quem já tem conta, há estimativas de **faturas futuras** considerando descontos e modelos de compra.
- Usos: **planejamento financeiro**, **simulação de arquitetura**, **business case** de migração (parte da AWS na comparação de TCO).
- É uma **estimativa**, baseada em suas premissas e nos preços públicos.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "estimar o custo antes de implantar/criar recursos" | AWS Pricing Calculator |
| "estimativa de custo de um projeto antes do provisionamento" | AWS Pricing Calculator |
| "comparar o custo de duas Regiões" | AWS Pricing Calculator |
| "estimar custo mensal de EC2 e armazenamento (migração)" | AWS Pricing Calculator |
| "sem precisar de conta AWS" | AWS Pricing Calculator |
| "planejamento financeiro / simulação" | AWS Pricing Calculator |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Pricing Calculator x Cost Explorer | Calculator **estima o futuro** (ainda não existe); Cost Explorer **analisa o passado** e projeta com base no uso real |
| Pricing Calculator x Budgets | Calculator estima; Budgets alerta sobre gasto real |
| Pricing Calculator x Migration Evaluator | Calculator parte de suas premissas; Migration Evaluator parte do **consumo real** do on-premises (veja também: TCO e Migration Evaluator) |
| Pricing Calculator x página de preços | A página mostra o preço unitário; a calculadora monta a estimativa do conjunto |

## Preço e custo
- A ferramenta é **gratuita**.
- Ela apoia decisões de custo: escolher Região, escolher entre On-Demand, Reserved e Savings Plans, dimensionar instâncias.
- Resultado = **estimativa**, não garantia de fatura.

## O que o professor falou
🎓 **Aula 4:** Pricing Calculator **estima** custo. Funciona **fora do console**: não precisa ter conta AWS. Pontos-chave: **simulação de arquitetura** e **planejamento financeiro**. "Chega de achismo" (guia). **Palavra-chave: estimar.** Questão da live: estimar TCO/custo mensal de instâncias EC2 e armazenamento (migração) → **Pricing Calculator**.

## Como a prova cobra
- **Estimar o custo mensal de uma arquitetura planejada antes de criar** → Pricing Calculator (Simulado 2).
- **Estimativa de custo antes que a infraestrutura seja provisionada** → AWS Pricing Calculator (1º Simulado).
- **Comparar o custo mensal em duas Regiões** → Pricing Calculator.
- **Afirmação correta** → gera estimativas com base nas configurações informadas, sem criar recursos na conta.
- ⚠️ Pegadinha: Cost Explorer ou Budgets como distrator quando a palavra é "estimar antes".

## Para explicar em voz alta (30 a 60 segundos)
"A Pricing Calculator serve para estimar quanto minha arquitetura vai custar antes de criar qualquer coisa. Eu informo serviços, Regiões e quantidades, e ela calcula a estimativa mensal. Posso comparar cenários, como duas Regiões, e nem preciso de conta AWS. É uma estimativa, não uma promessa. O que já foi gasto eu vejo no Cost Explorer."

## Teste-se
**P:** Precisa de conta AWS para usar a Pricing Calculator?
**R:** Não.

**P:** Ela cria os recursos que está estimando?
**R:** Não, só calcula a estimativa.

**P:** Qual a palavra-chave que leva a ela?
**R:** "Estimar" (antes de implantar).

**P:** Qual a diferença para o Cost Explorer?
**R:** Calculator estima o que ainda não existe; Explorer analisa o que já foi gasto.

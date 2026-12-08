# Regras de ouro do domínio 4: as 20 pegadinhas que mais caem

> Domínio 4 · Tarefas 4.1, 4.2 e 4.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Resume centenas de questões do banco do domínio
> Busca: modelo de compra, Budgets, Cost Explorer, Pricing Calculator, CUR, Organizations, planos de suporte, TAM, Trusted Advisor

## Em uma frase
O domínio 4 se resolve com palavras-chave: o enunciado quase sempre entrega a resposta se você souber quais armadilhas procurar.

## Explicando como se fosse para um amigo
Um pouco como jogar detetive: a pista está na frase ("sem compromisso", "alertar", "TAM"), e o erro é se apressar e marcar a primeira alternativa que parece boa. As 20 regras abaixo são os atalhos para não cair.

## Como funciona
**Modelos de compra (4.1)**
1. **"Sem compromisso", "teste", "piloto", "imprevisível" = On-Demand**, e não Spot.
2. **"Pode ser interrompido", "lote", "stateless" = Spot** (até 90%). "Não pode ser interrompido" elimina o Spot.
3. **"Stateful por 3 anos" = Reserved Instances**, não Spot nem Dedicated Instances.
4. **"Compromisso em US$/hora", flexibilidade de família/Região, cobre Lambda/Fargate = Compute Savings Plans.**
5. **Reserved: Standard dá mais desconto, Convertible troca a família; All Upfront é o mais barato.** Standard que sobra se vende no **Reserved Instance Marketplace**.
6. **Licença por soquete ou núcleo, BYOL = Dedicated Host.** Dedicated Instance só isola.
7. **Garantir vaga numa AZ sem contrato = On-Demand Capacity Reservation** (sem desconto).
8. **Entrada de dados é grátis; saída para a internet e entre Regiões é cobrada;** mesma AZ por IP privado é grátis.
9. **Preço varia por Região.**
10. **Free Tier:** limite mensal que não expira = sempre gratuito; prazo contado da ativação = teste gratuito; passou do limite = cobrança normal.

**Ferramentas de custo (4.2)**
11. **"Estimar antes" = Pricing Calculator** (sem conta AWS). Não confunda com Cost Explorer.
12. **"Alertar quando passar do limite" = Budgets** (real ou previsto). Ele avisa; só age se tiver Budget Action.
13. **"Histórico, previsão, gráficos, redimensionamento" = Cost Explorer.**
14. **"Relatório mais detalhado, no S3, para o Athena" = CUR.**
15. **"Várias contas, fatura única, desconto por volume, RIs compartilhadas" = faturamento consolidado do Organizations.**
16. **"Custo por projeto" = tags de alocação de custos, e é preciso ativá-las** (não retroativo).

**Suporte (4.3)**
17. **Trusted Advisor completo e 24x7 = a partir do Business.** Produção com menor custo = Business. Basic só dá conta e cobrança.
18. **TAM só no Enterprise On-Ramp e no Enterprise.** O Business não tem. Benefício adicional Business → Enterprise = TAM. SLA: 60, 30, 15 minutos.
19. **Trusted Advisor recomenda sobre a sua conta; Health Dashboard avisa eventos da AWS; Professional Services é da AWS; APN é parceiro.**
20. **A prova atual cobra os planos clássicos;** Business Support+ e Unified Operations (dez/2025) são os novos.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "sem compromisso", "piloto" | On-Demand |
| "lote", "tolera interrupção" | Spot |
| "3 anos", "estável" | Reserved / Savings Plans |
| "licença por soquete" | Dedicated Host |
| "estimar" | Pricing Calculator |
| "alertar", "limite" | Budgets |
| "histórico", "projeção" | Cost Explorer |
| "mais detalhado", "S3" | CUR |
| "fatura única" | Organizations |
| "TAM" | Enterprise On-Ramp / Enterprise |
| "24x7", "produção" | Business |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Budgets x Cost Explorer | Alerta x análise |
| Calculator x Cost Explorer | Futuro x passado |
| Reserved x Savings Plans | Configuração fixa x compromisso de gasto |
| Host x Instance dedicada | Visibilidade do servidor x isolamento |
| Business x Enterprise | O TAM |
| TA x Health | Sua conta x eventos da AWS |

## Preço e custo
- Para qualquer pergunta de custo, pergunte-se: **o cenário aceita risco, aceita compromisso, precisa de garantia?** Isso escolhe o modelo.
- **Desconto sobe com compromisso e cai com flexibilidade.** Reserve só o que usa sempre.
- Revisite os tópicos 03 a 08 (modelos), 13 a 18 (ferramentas) e 20 a 23 (suporte) para o detalhe.

## O que o professor falou
🎓 **Aula 4:** "**Todo modelo é comparado com o On-Demand**"; "**Basic nem água**"; "**SLA divide por dois**"; "**Spot não serve para teste de 12 horas ininterruptas**"; "**quem vê 'mais econômico' e marca Spot sem ler erra**"; "**Simulados, simulados, simulados**: leia a pergunta inteira, destaque as palavras-chave". Dica de ouro do Free Tier: limite mensal que não expira = sempre gratuito. Na prova em português os termos aparecem traduzidos (ex.: "AWS Orçamentos"); dá para alternar para o inglês.

## Como a prova cobra
- **E-mail ao chegar a 80% do gasto** → Budgets (Simulado 1).
- **Várias contas, uma fatura, desconto por volume** → cobrança consolidada do Organizations (Simulado 3).
- **Licença por soquetes e núcleos físicos** → Dedicated Hosts (Simulado 2).
- **TAM** → Enterprise e On-Ramp (Simulado 06).
- **Business para Enterprise: benefício adicional** → TAM (Simulado 01).
- ⚠️ Pegadinha geral: marcar a primeira alternativa que "parece barata" sem ler o cenário.

## Para explicar em voz alta (30 a 60 segundos)
"No domínio 4 eu leio as palavras-chave. Sem compromisso, On-Demand; aguenta interrupção, Spot; estável por anos, Reserved ou Savings Plans; licença por soquete, Dedicated Host. Para custo: estimar é Calculator, alertar é Budgets, analisar é Cost Explorer, detalhe máximo é CUR. Fatura única é Organizations. Em suporte: 24x7 e Trusted Advisor completo é Business, e TAM só nos dois mais caros."

## Teste-se
**P:** "Não pode ser interrompida" elimina qual modelo?
**R:** Spot.

**P:** Estimar antes de criar ou alertar ao passar do limite: quais ferramentas?
**R:** Pricing Calculator e Budgets, respectivamente.

**P:** O que o Enterprise tem a mais que o Business?
**R:** O TAM (e Concierge, SLA menor).

**P:** Entrada de dados na AWS custa?
**R:** Em geral não.

**P:** Tags de alocação funcionam sem ativação?
**R:** Não, é preciso ativá-las no console de cobrança.

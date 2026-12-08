# Benefícios econômicos da nuvem, custos fixos x variáveis e como argumentar a migração

> Domínio 1 · Tarefa 1.4 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 19 questões do banco (termos custos fixos/variáveis, economias de escala, TCO)
> Busca: custos fixos, custos variáveis, rightsizing, BYOL, licença incluída, automação, Pricing Calculator, Migration Evaluator, TCO

## Em uma frase
A nuvem melhora a economia ao **trocar custo fixo antecipado por custo variável**, ao **ajustar o tamanho e a quantidade dos recursos à demanda**, ao **automatizar** e ao **tirar custos invisíveis** do data center; e o argumento de migração deve ser montado com **TCO e dados**, não só com o preço do servidor.

## Explicando como se fosse para um amigo
Pense em morar de aluguel versus comprar apartamento. Comprar exige a entrada e o condomínio, o IPTU e a reforma pagos todo mês, mesmo que você viaje (custo fixo). Alugar por temporada é pagar só pelas noites usadas (custo variável). Para convencer a diretoria de que alugar compensa, você não mostra só o preço da diária: mostra a soma de tudo que se paga hoje (entrada, reformas, manutenção, tempo parado) contra o que se pagaria no novo modelo. É o argumento do TCO.

## Como funciona
**Custos fixos x variáveis:**
- **Fixo:** não muda com o uso: hardware comprado, aluguel do espaço, equipe de operação, contratos.
- **Variável:** acompanha o consumo: instâncias EC2 On-Demand por hora, GB no S3, requisições.

**Fontes de economia na nuvem:**
- **Economia de escala:** preços menores pelo volume da AWS (veja: CapEx x OpEx, economia de escala e TCO).
- **Rightsizing:** ajustar o tamanho do recurso ao uso real (instância grande com CPU baixa). Ferramentas: **AWS Compute Optimizer** e **AWS Cost Explorer** (recomendações de redimensionamento sem custo adicional).
- **Elasticidade e Auto Scaling:** mudam a **quantidade** de instâncias com a demanda, por exemplo na Black Friday.
- **Automação:** infraestrutura como código (**AWS CloudFormation**), menos erro humano, ambientes repetíveis e desligamento automático do que está parado.
- **Licenciamento:** **BYOL** (traga sua própria licença, quando você já possui o direito de uso na nuvem) ou **licença incluída** (paga a licença junto com o uso da instância).
- **Custos que a AWS assume:** energia, refrigeração, espaço físico, hardware e sua renovação.

**Como argumentar a migração:**
1. Calcular o **TCO** atual (hardware, energia, espaço, equipe, licenças, manutenção, risco de falha).
2. **Estimar o custo na AWS:** Migration Evaluator (parte do consumo atual dos servidores) ou AWS Pricing Calculator (carga nova).
3. Mostrar os ganhos **não financeiros**: agilidade, alcance global, menos manutenção, mais foco no negócio.
4. Considerar custos da própria migração (treinamento, período de convivência) e usar o CAF para tratar pessoas e governança.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "substitui compra de servidores por cobrança por uso" | Custo fixo vira variável (CapEx para OpEx) |
| "exemplo de custo variável" | Pagar por hora de EC2 On-Demand |
| "instâncias que nunca passam de 15% de uso" | Rightsizing (Compute Optimizer) |
| "já possui licenças", "reaproveitar licenças" | BYOL |
| "licença no preço da instância" | Licença incluída |
| "reduzir erro humano, ambientes repetíveis" | Automação (CloudFormation) |
| "estimar custos da migração do ambiente atual" | Migration Evaluator |
| "estimar custo de uma arquitetura nova" | AWS Pricing Calculator |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Rightsizing x Auto Scaling | Rightsizing muda o **tamanho**; Auto Scaling muda a **quantidade**. |
| BYOL x licença incluída | BYOL: você traz a licença. Incluída: já está no preço. |
| Custo variável x custo "menor" | Variável não significa sempre mais barato; significa que acompanha o uso. |
| Migration Evaluator x Pricing Calculator | Evaluator: base no ambiente atual. Calculator: carga nova ou planejada. |
| Economia de escala x desconto por compromisso | Escala vale para todos; Savings Plans e Reserved Instances exigem compromisso (Domínio 4). |

## Preço e custo
Cargas variáveis ganham mais com a nuvem; cargas estáveis e previsíveis exigem atenção e podem usar modelos de compromisso (Domínio 4). A nuvem não elimina todos os custos de TI: muda o tipo. Custos de transferência de dados, suporte e treinamento também entram na conta.

## Segurança e responsabilidade compartilhada
Não se aplica diretamente. Lembre que o custo da segurança **na** nuvem (monitoramento, criptografia, suporte) é do cliente, enquanto o custo da segurança física e da infraestrutura **da** nuvem está embutido no preço da AWS.

## O que o professor falou
🎓 **Aula 1:** o exemplo do concorrente do WhatsApp (servidores, cabos, ar-condicionado, aluguel, energia e equipe antes de a aplicação funcionar) contra "só pago o que utilizar"; o servidor de R$ 30 mil sem pronta entrega contra o EC2 em minutos; Black Friday com Auto Scaling. Também observou que a Região de São Paulo é mais cara que a N. Virgínia por impostos, e que "nuvem barata" sem estratégia pode dar fatura cara (a história do aluno que voltou ao on-premises). **Aula 4:** questão ao vivo de estimar o custo mensal de EC2 e armazenamento para migração = Pricing Calculator; Cost Explorer dá recomendações de redimensionamento sem custo adicional.

## Como a prova cobra
- Compra de servidores físicos trocada por recursos cobrados por uso → capital fixo vira despesa operacional **variável**.
- Exemplo de custo variável → pagar por hora pelas instâncias EC2 On-Demand efetivamente executadas.
- Como a AWS ajuda a reduzir custos (escolha duas) → capacidade ajustada sob demanda e **eliminação de custos de construção e manutenção de data centers**; distratores: "não cobra pela saída de dados para a internet", "desconto para EC2 ociosa".
- Business case com base no consumo atual → **Migration Evaluator**.
- Pegadinha: "pagar adiantado pela capacidade de pico do ano" descreve o on-premises, não a nuvem.

## Para explicar em voz alta (30 a 60 segundos)
"A nuvem muda o tipo de custo: em vez de comprar servidores e pagar fixo, eu pago pelo uso, que é custo variável. Ainda ganho com a economia de escala da AWS, com o rightsizing, que ajusta o tamanho das máquinas, com o Auto Scaling no pico e com a automação, que reduz erro. Para convencer a empresa a migrar, eu comparo o TCO atual, incluindo energia, espaço e equipe, com a estimativa na AWS, feita com o Migration Evaluator ou a Calculadora de Preços, e mostro também os ganhos de agilidade."

## Teste-se
**P:** Cite um custo fixo e um custo variável. / **R:** Fixo: servidor comprado. Variável: hora de EC2 On-Demand.
**P:** Instância sempre com baixa CPU: qual ação? / **R:** Rightsizing, para um tipo menor.
**P:** O que é BYOL? / **R:** Usar na AWS uma licença que a empresa já possui.
**P:** Como montar o argumento de migração? / **R:** Comparar o TCO atual com a estimativa na AWS e somar os ganhos de agilidade.
**P:** A nuvem elimina todos os custos de TI? / **R:** Não, ela muda o tipo de custo.

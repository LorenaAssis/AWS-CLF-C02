# TCO, AWS Migration Evaluator e como estimar a economia da migração

> Domínio 4 · Tarefa 4.2 (também Domínio 1, benefícios da nuvem) · Prioridade: ⭐⭐ (cai bastante) · Aparece em 6 questões (TCO) e 8 (Migration Evaluator) do banco
> Busca: TCO, custo total de propriedade, AWS Migration Evaluator, TSO Logic, business case, CapEx, OpEx, on-premises

## Em uma frase
TCO é o custo total de ter e operar uma infraestrutura ao longo do tempo (direto e indireto); o AWS Migration Evaluator monta o business case de migração a partir do consumo real do seu ambiente.

## Explicando como se fosse para um amigo
Comprar um carro não é só o preço da concessionária: tem IPVA, seguro, gasolina, revisão, garagem. O **TCO** é a conta completa. No data center próprio, o "carro" é servidor mais energia, refrigeração, espaço, rede, pessoal e renovação de hardware. O **Migration Evaluator** (antigo **TSO Logic**) olha o consumo real dos seus servidores e mostra quanto custaria rodar o mesmo na AWS, com argumentos para convencer a diretoria.

## Como funciona
**Itens que compõem o TCO on-premises**
- Aquisição e renovação periódica de **hardware**; **licenças**;
- **Energia, refrigeração e espaço físico**;
- **Rede e segurança física**;
- **Pessoal** de operação e manutenção;
- Capacidade ociosa, comprada para o pico.

**Ao migrar:** a AWS elimina custos como energia, refrigeração e espaço do data center e troca **CapEx** (investimento inicial) por **OpEx** (pague pelo uso). Mas **nem tudo some**: licenças, equipe de nuvem e o próprio consumo AWS entram no novo TCO.

**AWS Migration Evaluator**
- Coleta dados do **ambiente on-premises** (por um coletor sem agente, ou por importação de inventário).
- Gera **business case** com o **custo atual**, o **dimensionamento ideal** na AWS e o **custo projetado**, com cenários de licença e modelo de compra.
- Entrega um relatório/ recomendação para planejamento da migração.
- Gratuito: a AWS descreve a avaliação como "complimentary" (sem cobrança).

**Pricing Calculator** estima o custo AWS com premissas suas (veja também: AWS Pricing Calculator). A antiga **calculadora de TCO** da AWS foi substituída por essas ferramentas (conferir: a página do Migration Evaluator não fala da calculadora de TCO e não achei um aviso oficial de descontinuação).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "custo total de propriedade", "custos diretos e indiretos" | TCO |
| "business case com o consumo atual dos servidores on-premises" | Migration Evaluator |
| "avaliação personalizada do ambiente local, custos projetados na AWS" | Migration Evaluator |
| "energia, refrigeração, espaço físico deixam de existir" | Redução de TCO ao migrar |
| "estimar custos mensais de EC2 e armazenamento" | Pricing Calculator |

## Não confunda com
| Termo | Diferença que decide |
|---|---|
| Migration Evaluator x Pricing Calculator | Evaluator parte do **consumo real** do on-premises; Calculator do que **você informa** |
| Migration Evaluator x Application Discovery Service | O Discovery mapeia servidores e dependências; o Evaluator foca no business case de custo |
| TCO x preço de compra | TCO inclui custos indiretos ao longo do tempo |
| Migration Evaluator x AWS Migration Hub / DMS | Hub e DMS **executam e acompanham** a migração; o Evaluator **justifica** a decisão |

## Preço e custo
- A economia da migração costuma vir de: **eliminar CapEx**, **pagar só pelo uso**, **dimensionamento correto** (rightsizing), **modelos de compra** (RI, Savings Plans, Spot), **economia de escala** da AWS e **menos trabalho operacional** com serviços gerenciados.
- Para estimar: use o Migration Evaluator (partindo do real) e depois a Pricing Calculator para refinar cenários.
- ⚠️ Não esqueça custos de migração e de treinamento no comparativo.

## O que o professor falou
🎓 **Aula 4:** questão da live sobre **estimar TCO/custo mensal de EC2 e armazenamento na migração → Pricing Calculator**. O Migration Evaluator não foi citado nas aulas 1, 2 e 4.

## Como a prova cobra
- **O que o TCO leva em conta?** → custos diretos e indiretos ao longo do tempo: hardware, energia, instalações, mão de obra (Simulado 1).
- **Itens do TCO on-premises (duas)** → energia e refrigeração do datacenter; aquisição e renovação de hardware (Simulado 4).
- **Business case com base no consumo atual de servidores on-premises** → AWS Migration Evaluator (Simulado 4, Simulado 06).
- **Como a AWS reduz o TCO (duas)** → troca despesas de capital por pagamento por uso; economia de escala reduz preços continuamente.
- ⚠️ Pegadinha: Pricing Calculator como distrator quando o enunciado fala em "consumo atual".

## Para explicar em voz alta (30 a 60 segundos)
"TCO é a conta completa de ter infraestrutura: hardware, energia, refrigeração, espaço, rede e gente, e não só o preço do servidor. Na AWS, parte disso some e o investimento adiantado vira pagamento por uso. Para convencer a diretoria, o Migration Evaluator pega o consumo real dos meus servidores e monta o business case com o custo na AWS."

## Teste-se
**P:** O que é TCO?
**R:** O custo total de propriedade: custos diretos e indiretos ao longo do tempo.

**P:** Que custos do data center deixam de existir ao migrar?
**R:** Energia, refrigeração e espaço físico (entre outros).

**P:** Qual serviço monta o business case com o consumo atual do on-premises?
**R:** AWS Migration Evaluator.

**P:** Qual o antigo nome do Migration Evaluator?
**R:** TSO Logic.

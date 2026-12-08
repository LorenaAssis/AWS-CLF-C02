# CapEx x OpEx, economia de escala e TCO

> Domínio 1 · Tarefa 1.4 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 14 questões do banco (CapEx/OpEx/TCO) e em 12 de economias de escala
> Busca: CapEx, OpEx, despesa de capital, despesa variável, economias de escala, TCO, custo total de propriedade, custos fixos

## Em uma frase
**CapEx** é gasto fixo antecipado em ativos (servidores); **OpEx** é gasto variável pelo uso (nuvem); **economia de escala** é o preço menor que a AWS consegue pelo volume; **TCO** é a soma de **todos** os custos de manter uma solução ao longo do tempo.

## Explicando como se fosse para um amigo
Comprar um carro é CapEx: você paga tudo antes, e ele fica parado na garagem quando você não usa. Usar aplicativo de transporte é OpEx: paga só a corrida. A AWS é a frota gigante: como atende milhares de clientes, compra em volume e abaixa o preço da corrida (economia de escala).

O TCO é a pegadinha do "carro barato": o preço da compra é só uma parte. Tem seguro, combustível, estacionamento, revisão e o dia em que ele quebra. No data center é igual: servidor, energia, refrigeração, espaço, rede, segurança física e equipe.

## Como funciona
- **CapEx (despesa de capital):** investimento inicial em bens duráveis. No on-premises: comprar servidores, equipamentos de rede, montar a sala.
- **OpEx (despesa operacional):** gasto recorrente ligado ao uso. Na nuvem: paga por hora, por GB, por requisição. Sem custo inicial, sem compromisso por padrão.
- **Custo fixo x variável:** fixo não muda com o uso (aluguel, hardware comprado); variável sobe e desce com o consumo (instâncias On-Demand).
- **Economias de escala:** o uso agregado de milhares de clientes permite à AWS operar com custo unitário menor e **reduzir preços** com o tempo.
- **TCO (Total Cost of Ownership, custo total de propriedade):** direto + indireto, ao longo do tempo. No lado on-premises entram hardware e renovação periódica, energia, refrigeração, espaço físico, licenças, mão de obra, manutenção e segurança física.
- Para comparar bem, use a **AWS Pricing Calculator** (custo de uma carga nova) ou o **Migration Evaluator** (base no consumo atual dos servidores locais).

| | CapEx | OpEx |
|---|---|---|
| Quando paga | Antes | Conforme o uso |
| Típico de | On-premises | Nuvem |
| Risco | Comprar demais ou de menos | Quase nenhum no início |
| Exemplo | Comprar servidores | Pagar EC2 por hora |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "investimento antecipado em hardware" | CapEx |
| "paga conforme o consumo, sem investimento inicial" | OpEx (despesa variável) |
| "troca despesa fixa por variável" | Primeira vantagem da nuvem |
| "milhares de clientes", "agregado", "preços menores" | Economia de escala |
| "energia, refrigeração, espaço, hardware, mão de obra" | Componentes do TCO on-premises |
| "custos diretos e indiretos ao longo do tempo" | TCO |
| "business case a partir do consumo atual dos servidores" | Migration Evaluator |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| CapEx x OpEx | CapEx = antes, fixo, on-premises. OpEx = depois, variável, nuvem. A opção que inverte está errada. |
| Economia de escala x despesa variável | Escala = preço menor. Variável = forma de pagar. |
| TCO x preço do servidor | TCO soma tudo; olhar só a compra subestima o custo real. |
| Economia de escala x desconto por compromisso | Escala vale para todos. Reserved Instances e Savings Plans são do Domínio 4. |
| Nuvem x "elimina todos os custos" | A nuvem muda o tipo de custo, não zera. |

## Preço e custo
OpEx significa pagar pelo que usa, mas não significa "sempre mais barato": uma carga ligada 24 horas por dia por anos pode ter custo parecido com o on-premises, e aí entram modelos como Reserved Instances (Domínio 4). Os ganhos aparecem em cargas variáveis, no fim do capital parado e em custos indiretos que a AWS assume (energia, espaço, hardware). Veja também: Benefícios econômicos e como argumentar a migração.

## Segurança e responsabilidade compartilhada
Não se aplica diretamente. Lembre só que o cliente ainda paga pelos controles que ele configura (criptografia, monitoramento, suporte).

## O que o professor falou
🎓 **Aula 1:** CapEx vira OpEx com o exemplo do concorrente do WhatsApp (servidores, cabos, ar-condicionado, aluguel, energia e equipe antes de a aplicação funcionar) contra "me cadastro na AWS e só pago pelo que utilizar". Economias de escala: a AWS atende milhares de clientes e **repassa a economia** como preço menor. **Aula 4:** a questão ao vivo de estimar o TCO e o custo mensal de EC2 e armazenamento para uma migração tinha como resposta a **AWS Pricing Calculator**.

## Como a prova cobra
- Qual opção descreve CapEx → investimento antecipado em ativos físicos, como servidores e rede.
- O TCO leva em conta o quê → custos diretos e indiretos ao longo do tempo (hardware, energia, instalações, mão de obra). Distrator: "somente o custo inicial de compra".
- Substituir compra de servidores por recursos cobrados por uso → capital fixo vira despesa operacional variável.
- Pegada: "AWS substitui despesas de capital por custos pré-pagos" aparece como alternativa certa numa questão de TCO do banco (no banco o texto é "despesas de capital iniciais por custos pré-pagos", estranho; a AWS fala em trocar despesa de capital por despesa variável); o que vale é a ideia CapEx para OpEx.
- Por que a AWS cobra menos por uso → uso agregado de milhares de clientes gera economia de escala.

## Para explicar em voz alta (30 a 60 segundos)
"CapEx é quando eu pago antes por algo físico, como comprar servidores. OpEx é quando eu pago conforme uso, que é a nuvem. Por isso dizemos que a nuvem troca despesa de capital por despesa variável. A AWS ainda consegue preço menor porque atende milhares de clientes e compra em volume: isso é economia de escala. E quando comparo custos uso o TCO, que soma tudo: hardware, energia, refrigeração, espaço, equipe, não só o preço do servidor."

## Teste-se
**P:** Comprar servidores é CapEx ou OpEx? / **R:** CapEx.
**P:** O que a economia de escala gera para o cliente? / **R:** Preços menores, pelo volume de milhares de clientes.
**P:** Cite dois itens do TCO on-premises que a AWS assume. / **R:** Energia e refrigeração do data center, espaço físico e renovação de hardware.
**P:** Que ferramenta estima custos a partir do consumo dos servidores locais? / **R:** AWS Migration Evaluator.
**P:** "A nuvem elimina todos os custos de TI": certo? / **R:** Errado. Ela muda o tipo de custo, de fixo para variável.

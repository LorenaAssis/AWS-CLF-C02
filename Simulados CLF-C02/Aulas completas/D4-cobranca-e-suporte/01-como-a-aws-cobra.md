# Como a AWS cobra: pague pelo que usa, pague menos ao reservar, pague menos ao usar mais

> Domínio 4 · Tarefa 4.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em cerca de 25 questões do banco
> Busca: pague pelo que usar, despesa variável, OpEx, economia de escala, desconto por volume, modelo de preços

## Em uma frase
A AWS não vende máquina, vende uso: você paga pelo que consome, ganha desconto se se comprometer (reservar) e ganha mais desconto quanto mais consumir (volume).

## Explicando como se fosse para um amigo
Pense na conta de luz. Ninguém compra uma usina para acender a lâmpada: você paga os quilowatts que gastou. Se assinar um plano anual com a distribuidora, ela te dá desconto porque sabe que você vai ficar. E, se a sua empresa consome muito, ela negocia uma tarifa melhor, porque o cliente grande sai mais barato por unidade.

A AWS faz o mesmo com computação, armazenamento e rede. Isso resolve o problema do data center próprio: comprar servidor para o pico, pagar adiantado (CapEx) e deixar máquina parada. Na nuvem, o gasto vira despesa variável (OpEx), que acompanha o uso.

## Como funciona
Os **três princípios de preço** (a prova adora pedir "quais são"):

1. **Pague pelo que usar** (pay-as-you-go): sem contrato mínimo, sem pagamento adiantado, desliga e para de pagar. É o modelo do EC2 On-Demand.
2. **Pague menos ao reservar**: você se compromete por 1 ou 3 anos e recebe desconto. É o modelo das Reserved Instances e dos Savings Plans.
3. **Pague menos ao usar mais**: preços escalonados (tiered pricing). Quanto maior o volume, menor o preço por unidade. Exemplo: S3 e transferência de dados ficam mais baratos por GB nas faixas altas. Também vale para o faturamento consolidado do AWS Organizations (veja também: AWS Organizations e faturamento consolidado).

E um quarto item que o guia cita: **a AWS reduz preços ao longo do tempo** graças à **economia de escala** (milhares de clientes somados geram compras em volume).

Regra de ouro: **quanto mais liberdade ou garantia você abre mão, maior o desconto.**

| Você abre mão de... | Ganha... |
|---|---|
| Nada (liberdade total) | On-Demand, o mais caro por hora |
| Flexibilidade (1 ou 3 anos) | Reserved Instances / Savings Plans |
| Garantia de continuidade | Spot, até 90% de desconto |
| Compartilhar o servidor | Paga mais (Dedicated Host) |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "pague apenas pelo que usar", "sem compromisso" | Pay-as-you-go / On-Demand |
| "compromisso de 1 ou 3 anos", "uso previsível" | Reserved Instances ou Savings Plans |
| "descontos por volume", "uso agregado" | Preço escalonado ou faturamento consolidado |
| "trocar CapEx por OpEx", "despesa variável" | Vantagem econômica da nuvem |
| "preços menores que a empresa conseguiria sozinha" | Economia de escala |

## Não confunda com
| Termo | Diferença que decide |
|---|---|
| CapEx x OpEx | CapEx é comprar hardware adiantado; OpEx é pagar conforme usa. A nuvem é OpEx |
| Desconto por reserva x desconto por volume | Reserva exige compromisso de tempo; volume vem de consumir mais (e do Organizations) |
| Economia de escala x desconto por volume | Escala é o ganho da AWS (preço cai para todos); volume é o seu consumo ficar em faixa mais barata |

## Preço e custo
- A AWS cobra, em geral, por **computação (tempo ou capacidade)**, **armazenamento (GB por mês)** e **transferência de dados de saída**. Entrada na AWS costuma ser gratuita.
- Muitos serviços não têm taxa de licença nem mínimo mensal. Cada serviço tem a sua unidade (hora, segundo, GB, requisição, GB processado), tratadas nos tópicos seguintes.
- O preço varia **por Região**: a mesma instância custa valores diferentes em São Paulo e na Virgínia (veja também: Cobrança de armazenamento e transferência de dados).
- Dá para começar de graça com o nível gratuito (veja também: AWS Free Tier).

## O que o professor falou
🎓 **Aula 4:** o domínio 4 é "de menor peso, mas com grande potência". Ele repetiu que **todo modelo do EC2 é comparado com o On-Demand** e que **a prova traz cenário** (uma historinha) perguntando o melhor modelo de compra. Também avisou: quem vê "mais econômico" e marca Spot sem ler o cenário erra, "acontece muito".

## Como a prova cobra
- **Por que a AWS consegue preço menor que a empresa sozinha?** → economia de escala: o uso agregado de milhares de clientes (Simulado 1).
- **Como a AWS reduz o TCO?** (duas) → troca CapEx por pagamento por uso e usa economia de escala para baixar preços continuamente.
- **Várias contas, fatura única e desconto por volume** → cobrança consolidada do Organizations.
- ⚠️ Distratores comuns: "taxa fixa mensal", "contrato mínimo de 3 anos obrigatório", "pagar o hardware adiantado".

## Para explicar em voz alta (30 a 60 segundos)
"Na AWS eu pago como na conta de luz: pelo que consumo. Se eu me comprometer por um ou três anos, ganho desconto, e quanto mais eu uso, mais barato fica cada unidade. Por isso a nuvem troca o gasto grande e adiantado de comprar servidor por uma despesa que acompanha o negócio. E como a AWS atende milhões de clientes, ela compra em escala e vai baixando os preços."

## Teste-se
**P:** Quais são os três princípios de preço da AWS?
**R:** Pagar pelo que usa, pagar menos ao reservar e pagar menos ao usar mais.

**P:** A nuvem troca qual tipo de gasto por qual?
**R:** CapEx (despesa de capital) por OpEx (despesa variável).

**P:** Entrada de dados na AWS costuma ser cobrada?
**R:** Não, em geral é gratuita; a saída para a internet é que é cobrada.

**P:** Qual a regra de ouro dos descontos?
**R:** Quanto mais liberdade ou garantia você abre mão, maior o desconto.

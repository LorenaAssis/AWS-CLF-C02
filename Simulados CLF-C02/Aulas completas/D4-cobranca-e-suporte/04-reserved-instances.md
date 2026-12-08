# Reserved Instances (Instâncias Reservadas): Standard x Convertible, formas de pagamento e Marketplace

> Domínio 4 · Tarefa 4.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 10 questões do banco
> Busca: Reserved Instances, Instâncias Reservadas, RI, Standard, Convertible, All Upfront, Partial Upfront, No Upfront, Reserved Instance Marketplace

## Em uma frase
Reserved Instance é o desconto que a AWS dá se você se comprometer a usar uma configuração de instância por 1 ou 3 anos, indicada para carga estável e previsível.

## Explicando como se fosse para um amigo
É o **aluguel anual** de um apartamento: se você fecha 12 ou 36 meses, o preço mensal cai bem em relação à diária de hotel (On-Demand). Você paga mesmo se não usar, então só vale quando tem certeza de que vai morar ali. O problema que resolve: baixar o custo de servidor que fica ligado o ano todo (por exemplo, banco de dados de produção).

## Como funciona
- Compromisso de **1 ou 3 anos**. Desconto de **até 72%** sobre o On-Demand.
- Na verdade é um **desconto na fatura**, não uma máquina separada: a instância com atributos iguais aos reservados recebe o preço menor.
- **Standard x Convertible:**

| | Standard | Convertible |
|---|---|---|
| Desconto | Maior (até 72%) | Menor (até 66%) |
| Flexibilidade | Pouca: não troca a família livremente | Pode **trocar** família, SO e tenancy por outra reserva de valor igual ou maior |
| Revenda | Pode ser vendida no **Reserved Instance Marketplace** | Não pode ser vendida no Marketplace (a página oficial só cita Standard RIs para venda) |

- **Formas de pagamento:** **No Upfront** (nada adiantado, desconto menor), **Partial Upfront** (parte adiantada) e **All Upfront** (tudo adiantado, **maior desconto**). Macete do professor: "No, Partial, All".
- **Reserved Instance Marketplace:** mercado onde você **vende** Standard RIs que não precisa mais (por exemplo, trocou de família).
- Escopo: regional (flexível entre AZs) ou zonal (reserva capacidade em uma AZ).
- Também existem reservas para RDS, ElastiCache, Redshift e OpenSearch.
- No **AWS Organizations**, o desconto de uma RI sem uso numa conta pode ser aproveitado por outra conta da organização (veja também: AWS Organizations e faturamento consolidado).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "carga estável", "24x7", "previsível", "banco de dados de produção" | Reserved Instances |
| "1 ou 3 anos", "3 anos", "stateful" | Reserved Instances |
| "trocar a família no meio do contrato" | Convertible |
| "maior economia", "pagar tudo adiantado" | All Upfront |
| "vender RIs que não preciso mais" | Reserved Instance Marketplace |

## Não confunda com
| Termo | Diferença que decide |
|---|---|
| RI x Savings Plans | RI é presa a uma configuração; Savings Plans é compromisso em US$/hora, mais flexível (veja também: Savings Plans) |
| RI x Capacity Reservation | A reserva de capacidade garante a vaga numa AZ sem contrato; a RI dá desconto |
| Standard x Convertible | Standard rende mais desconto; Convertible troca atributos |
| RI Marketplace x AWS Marketplace | O primeiro revende RIs; o segundo é a loja de software de terceiros |

## Preço e custo
- Cobra-se a **tarifa horária reduzida pelo período inteiro**, mesmo com a instância desligada.
- Quanto mais antecipado e mais longo, maior o desconto: **3 anos All Upfront** é o mais barato; 1 ano No Upfront é o mais flexível.
- Mais barato que On-Demand só se a carga **realmente rodar o ano todo**. Para 3 horas por semana, On-Demand ganha.

## O que o professor falou
🎓 **Aula 4:** Reserved é para carga **previsível, já testada**, produção, **banco de dados**, uso constante. **Até 72%** contra On-Demand, contrato de 1 ou 3 anos, três formas de pagamento (No, Partial, All Upfront; All é o de maior desconto). Questão da live: **carga stateful de 3 anos, mais econômico → Reserved**. Aviso: "interprete o cenário", não marque Spot só porque viu "econômico".

## Como a prova cobra
- **Carga stateful por 3 anos** → Reserved Instances (Forms: custos). Distrator: Dedicated Instances e Spot.
- **Standard RIs de família que não uso mais** → vender no Amazon EC2 Reserved Instance Marketplace (Simulado 08). Distratores: pedir ao suporte, vender no AWS Marketplace.
- **Carga de 1 ano contínua sem tolerar interrupção, mais econômico** → All Upfront (Simulado 08).
- **Reduzir custo do EC2 (duas)** → Reserved para cargas sustentadas e Spot para cargas sem estado.
- ⚠️ Pegadinha: laboratório de 3 horas por semana não é Reserved.

## Para explicar em voz alta (30 a 60 segundos)
"Reserved Instance é um acordo: eu me comprometo por um ou três anos e a AWS me dá até 72% de desconto sobre o On-Demand. É para o que roda sempre, como banco de produção. Posso pagar tudo adiantado para ter o maior desconto, parte ou nada. A Standard dá mais desconto; a Convertible deixa trocar a família. E se sobrar Standard, eu vendo no Reserved Instance Marketplace."

## Teste-se
**P:** Qual o desconto máximo e os prazos das RIs?
**R:** Até 72% sobre On-Demand, 1 ou 3 anos.

**P:** Qual forma de pagamento dá o maior desconto?
**R:** All Upfront.

**P:** Qual tipo troca a família de instância?
**R:** Convertible.

**P:** Onde vender uma Standard RI que sobrou?
**R:** No Reserved Instance Marketplace.

**P:** RI vale para carga de poucas horas por semana?
**R:** Não, On-Demand é mais econômico.

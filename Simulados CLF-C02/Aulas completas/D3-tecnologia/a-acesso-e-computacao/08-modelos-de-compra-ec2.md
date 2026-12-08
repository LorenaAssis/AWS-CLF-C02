# Modelos de compra do EC2: visão técnica rápida

> Domínio 3 · Tarefa 3.3 (e Domínio 4 · Tarefa 4.1) · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em ~50 questões do banco (spot, savings plans, reservadas, dedicated)
> Busca: On-Demand, Sob Demanda, Reserved Instances, Instâncias Reservadas, Savings Plans, Spot, Dedicated Hosts, Dedicated Instances, Capacity Reservations

## Em uma frase
O EC2 pode ser comprado de seis formas (On-Demand, Reserved, Savings Plans, Spot, Dedicated Hosts, Dedicated Instances), trocando **flexibilidade** por **desconto** ou por **isolamento**.

## Explicando como se fosse para um amigo
Pense em **como viajar**. Pegar um carro de aplicativo na hora é o **On-Demand**: caro por corrida, zero compromisso. Assinar um plano de 1 ou 3 anos é **Reserved** ou **Savings Plans**: mais barato, mas você se compromete. Pegar as **passagens que sobraram** com desconto enorme é o **Spot**: pode ser cancelada em cima da hora. Alugar um **ônibus só seu** é o **Dedicated Host**.

O problema que resolve: a mesma máquina pode custar muito diferente dependendo de como você a contrata. Aqui o foco é **qual modelo faz sentido tecnicamente**. O preço detalhado e os cálculos estão no Domínio 4.

## Como funciona
| Modelo | Ideia | Quando usar |
|---|---|---|
| **On-Demand** | paga pelo uso, **sem compromisso** | testes, validação, picos imprevisíveis, curto prazo |
| **Reserved Instances (RI)** | **1 ou 3 anos**, até 72% de desconto vs On-Demand; **Standard** ou **Convertible** (permite trocar a família) | carga **previsível, estável, contínua**, banco em produção |
| **Savings Plans** | **compromisso de gasto por hora** (1 ou 3 anos), **mais flexível** que a RI | carga 24x7 em que você quer flexibilidade de família/Região; o **Compute Savings Plans** é o mais flexível |
| **Spot** | capacidade **ociosa**, até **90%** de desconto; a AWS pode **retomar** com aviso de cerca de 2 minutos | carga **tolerante a falhas e sem estado**: lote, análise de dados, testes que podem recomeçar |
| **Dedicated Hosts** | **servidor físico inteiro** só seu, com visibilidade de soquetes e núcleos | **licenças** por soquete/núcleo/VM (BYOL), **compliance** |
| **Dedicated Instances** | instâncias em **hardware dedicado à sua conta** (sem ver o hardware físico) | isolamento de hardware sem controle do host físico |
| **Capacity Reservations** | **reserva capacidade** em uma AZ específica (não é desconto) | garantir que haverá máquina naquela AZ |

- Formas de pagamento da RI e do Savings Plan: **No Upfront, Partial Upfront, All Upfront** (tudo adiantado dá o maior desconto).
- Todos são comparados com o **On-Demand**.
- Spot **não é mais leilão**; o preço varia pouco e o risco é a interrupção.
- Veja também: Domínio 4 (preço) para comparar custos.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "testar", "experimental", "sem compromisso", "3 a 6 meses", "tempo de inatividade não pode" | On-Demand |
| "previsível", "estável", "1 ano", "3 anos", "estado (stateful)" | Reserved Instances |
| "compromisso de uso por hora", "flexibilidade de família e Região", "ininterrupto" | Savings Plans (Compute) |
| "tolera interrupção", "sem estado", "lote", "até 90%" | Spot |
| "licenças por soquete ou núcleo", "visibilidade do servidor físico" | Dedicated Hosts |
| "hardware dedicado a uma única conta" | Dedicated Instances |
| "reservar capacidade em uma AZ" | On-Demand Capacity Reservation |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Reserved x Savings Plans | RI: compromisso com **configuração** de instância. Savings Plans: compromisso de **gasto/hora**, mais flexível |
| Spot x On-Demand | Spot barato mas **pode ser interrompido**. On-Demand caro e estável |
| Dedicated Host x Dedicated Instance | Host: você vê e controla o **servidor físico** (licenças). Instance: só hardware dedicado, sem visibilidade |
| Capacity Reservation x Reserved | Capacity Reservation **garante capacidade**, não dá desconto sozinha. RI dá desconto |
| Modelo de compra x família | Modelo = **como paga**. Família = **que máquina** |

## Preço e custo
Veja o Domínio 4 para valores e comparações. Em resumo: On-Demand é a referência (mais caro por hora), Reserved e Savings Plans descontam pelo compromisso, Spot é o mais barato com risco, Dedicated cobra mais pelo isolamento.

## Segurança e responsabilidade compartilhada
O modelo de compra não muda as responsabilidades: SO e aplicações são do cliente. Dedicated Hosts ajudam a cumprir **requisitos de licença e conformidade**, mas a configuração continua com o cliente.

## O que o professor falou
🎓 **Aula 4:** "todos os modelos são comparados com o On-Demand" e a prova traz **cenários**. Macetes: **On-Demand** para testar, sem compromisso; **Reserved** para carga previsível, até 72%, com "No, Partial, All"; **Savings Plans** para 24x7; **Dedicated Host** quando há **licença própria** ou compliance; **Spot** para carga que tolera falhas e é **stateless**. Pegadinha dele: teste de **12 horas ininterruptas não usa Spot**; leia o cenário antes de marcar "mais econômico".

## Como a prova cobra
- Lote que tolera interrupção, menor custo → **Spot**. Carga stateful de 3 anos → **Reserved**.
- Compromisso por 1 ou 3 anos com flexibilidade de família e Região → **Compute Savings Plans**.
- Licenças por soquete e núcleo físicos → **Dedicated Hosts**.
- Carga estável e ininterrupta, mais econômico (escolha duas) → **Savings Plans e Reserved Instances**.
- Pegadinha: ⚠️ "teste experimental que roda 12 horas **sem parar**" parece Spot, mas Spot pode ser interrompido. Outra: simulações em lote "sem estado e tolerantes a falhas" no Batch indicam Spot (uma questão do banco marca Sob Demanda; o gabarito parece errado: a resposta tecnicamente correta é Spot, indicado para cargas sem estado e tolerantes a falhas). Esse gabarito já foi corrigido no seu banco de questões.

## Para explicar em voz alta (30 a 60 segundos)
"O EC2 tem várias formas de compra. On-Demand: pago pelo uso, sem compromisso, bom para testar. Reserved e Savings Plans: me comprometo por um ou três anos e ganho desconto, ótimo para carga estável; o Savings Plans é mais flexível. Spot: uso capacidade ociosa com até 90% de desconto, mas a AWS pode tomar de volta, então só serve para o que aguenta interrupção. E Dedicated Host é um servidor físico só meu, usado para licenças e conformidade."

## Teste-se
**P:** Qual modelo dá até 90% de desconto mas pode ser interrompido?
**R:** Spot.

**P:** Qual modelo usar para trazer licenças por soquete e núcleo?
**R:** Dedicated Hosts.

**P:** Qual a diferença de flexibilidade entre RI e Savings Plans?
**R:** O Savings Plans compromete um gasto por hora e é mais flexível; a RI amarra a uma configuração de instância.

**P:** Qual modelo para um teste experimental sem compromisso?
**R:** On-Demand.

**P:** Capacity Reservation dá desconto?
**R:** Não, só garante capacidade em uma AZ.

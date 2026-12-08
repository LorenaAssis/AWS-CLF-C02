# Amazon EC2 On-Demand (Instâncias Sob Demanda)

> Domínio 4 · Tarefa 4.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 17 questões do banco
> Busca: On-Demand, Sob Demanda, sem compromisso, pague por segundo, curto prazo, piloto

## Em uma frase
No On-Demand você liga o servidor, paga só pelo tempo que ele ficou ligado e desliga quando quiser, sem contrato e sem pagamento adiantado.

## Explicando como se fosse para um amigo
É o **táxi**: sai quando você chama, paga a corrida e não tem contrato. Funciona para qualquer imprevisto, mas se você vai todo dia no mesmo lugar o táxi sai caro e compensa ter um carro (reservar). O problema que resolve: testar, fazer piloto ou lidar com demanda imprevisível sem se amarrar a nada.

## Como funciona
- **Sem compromisso** e **sem pagamento adiantado** (upfront).
- Cobrança **por segundo** (mínimo de 60 segundos) para Linux, Windows, RHEL e Ubuntu Pro, entre outros, ou **por hora cheia** em alguns casos (o professor citou Windows, mas hoje o Windows também é por segundo; a exceção atual na página de preços é o SUSE Linux Enterprise Server, cobrado por hora cheia).
- Você aumenta e diminui a capacidade na hora; parou a instância, para o custo de computação (o EBS continua cobrando).
- **Não é interrompido** pela AWS (diferente do Spot).
- É o **preço de referência**: todos os outros modelos são comparados com o On-Demand.
- É o **mais caro por hora** de uso contínuo.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "testar", "validar", "experimentar", "piloto" | On-Demand |
| "carga imprevisível", "irregular", "picos" | On-Demand |
| "curto prazo", "por um mês", "3 horas por semana" | On-Demand |
| "não pode ser interrompida" + sem previsibilidade | On-Demand |
| "sem compromisso de longo prazo", "sem pagamento adiantado" | On-Demand |

## Não confunda com
| Modelo | Diferença que decide |
|---|---|
| On-Demand x Spot | Spot é bem mais barato, mas pode ser interrompido. On-Demand nunca é retomado pela AWS |
| On-Demand x Reserved/Savings Plans | Os dois exigem 1 ou 3 anos; On-Demand não exige nada |
| On-Demand x Capacity Reservation | A reserva de capacidade garante a vaga numa AZ (sem desconto); On-Demand não garante vaga em pico (veja também: Comparativo dos modelos de compra do EC2) |
| On-Demand x Free Tier | O nível gratuito é um limite sem custo; On-Demand é pagar pelo uso |

## Preço e custo
- Paga-se **por tempo de execução**: tipo da instância, Região, sistema operacional (Windows e outros com licença custam mais) e armazenamento associado.
- Sem taxa inicial e sem multa para desligar.
- Para uso 24x7 por meses, fica **mais caro** do que Reserved Instances, Savings Plans e, claro, Spot.
- Regra prática: **uso curto, imprevisível ou ainda em teste = On-Demand. Uso estável e longo = reservar.**

## Segurança e responsabilidade compartilhada
Mesmo no On-Demand, a AWS cuida do hardware e do hipervisor; o cliente cuida do sistema operacional, patches, grupos de segurança e dados.

## O que o professor falou
🎓 **Aula 4:** On-Demand é para **testar, validar, experimentar**, pico imprevisível e curto prazo. **Sem compromisso e sem pagamento adiantado.** É o mais caro no longo prazo. Cobrança por segundo no Linux (mínimo de 60 s) e por hora no Windows, que tem licença. Macete dele: "todo modelo é comparado com o On-Demand".

## Como a prova cobra
- **Laboratório que roda 3 horas por semana e não pode ser interrompido** → On-Demand (Simulado 07). Distrator: Compute Savings Plan e Convertible RI, que exigem compromisso.
- **Piloto de um mês de um novo aplicativo** → On-Demand (Forms: custos, suporte e segurança).
- **Carga de curto prazo, irregular e imprevisível que não pode ser interrompida** → On-Demand; Spot é o distrator.
- **Afirmações corretas (duas):** não exigem compromisso de longo prazo; pagam-se apenas pelo tempo em que a instância executa. Distratores: "compromisso de 1 ano" (Reserved) e "maior desconto" (Spot).

## Para explicar em voz alta (30 a 60 segundos)
"O On-Demand é o táxi da nuvem: ligo a instância, uso, pago só o tempo que ficou ligada e desligo. Não tem contrato nem pagamento adiantado. Eu escolho quando estou testando, quando o uso é curto ou imprevisível. Só que, se a carga for contínua por anos, ele fica o mais caro, e aí eu vou para Reserved Instances ou Savings Plans."

## Teste-se
**P:** O On-Demand exige pagamento adiantado?
**R:** Não. Não há compromisso nem upfront.

**P:** A AWS pode interromper uma instância On-Demand?
**R:** Não. Isso é característica do Spot.

**P:** Qual modelo usar para um piloto de um mês?
**R:** On-Demand.

**P:** Instância parada continua gerando custo de quê?
**R:** Dos volumes EBS e outros recursos associados, não da computação.

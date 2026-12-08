# Amazon EC2 Spot Instances (Instâncias Spot)

> Domínio 4 · Tarefa 4.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em cerca de 40 questões do banco (o termo aparece em muitos comparativos)
> Busca: Spot, Spot Instances, capacidade ociosa, interrupção, até 90%, stateless, processamento em lote

## Em uma frase
Spot usa a capacidade ociosa da AWS com até 90% de desconto, mas a AWS pode pedir a máquina de volta a qualquer momento.

## Explicando como se fosse para um amigo
É o **voo com assento sobrando**, ou o último quarto de hotel que ninguém reservou: baratíssimo, porque seria desperdício. A pegadinha: se aparecer um cliente que paga o preço cheio, você é "realocado". Funciona para quem pode **recomeçar a viagem do zero** sem prejuízo. O problema que resolve: processar muito trabalho tolerante a falhas gastando o mínimo.

## Como funciona
- Capacidade EC2 **não usada** pela AWS, oferecida com **até 90% de desconto** sobre o On-Demand.
- A AWS pode **recuperar a capacidade** com aviso curto (cerca de **2 minutos**) quando precisa dela de volta.
- Hoje o preço é estável e atualizado aos poucos; **não é mais o leilão** do modelo antigo (o professor destacou isso).
- A carga deve ser **tolerante a falhas** e **stateless** (sem estado): se a instância cair, outra continua o trabalho.
- Usos típicos: **processamento em lote** (batch), análise de dados e big data, renderização, testes de CI, containers e workloads em Auto Scaling.
- Pode combinar Spot com On-Demand em Auto Scaling para ter uma base estável e picos baratos.
- **Não use** para banco de dados, servidor crítico ou tarefa que não pode ser interrompida (ex.: um teste de 12 horas ininterruptas).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "tolera interrupção", "pode ser interrompido e retomado" | Spot |
| "processamento em lote", "análise genômica", "big data" | Spot |
| "stateless", "sem estado", "flexível" | Spot |
| "menor custo possível" + carga que pode falhar | Spot |
| "até 90% de desconto" | Spot |
| "pode recomeçar do zero" | Spot |

## Não confunda com
| Termo | Diferença que decide |
|---|---|
| Spot x On-Demand | On-Demand não é interrompido, mas é muito mais caro |
| Spot x Reserved | Reserved dá desconto menor, com garantia de uso por 1 ou 3 anos; carga stateful por 3 anos é Reserved |
| Spot x Dedicated Host | Dedicated Host é para compliance e licença; Spot é só preço |
| Spot x Capacity Reservation | Reserva garante a vaga; Spot é capacidade que pode sumir |

## Preço e custo
- Paga-se **por segundo ou hora de uso**, ao preço Spot vigente, sem compromisso.
- É o **modelo mais barato** do EC2 para quem aguenta interrupção.
- Armadilha de custo: reiniciar tarefas perdidas pode custar tempo e retrabalho; vale só quando o desconto compensa a interrupção.
- Para evitar perder trabalho, use checkpoints e Auto Scaling com instâncias de reposição.

## Segurança e responsabilidade compartilhada
Igual ao EC2 comum: a AWS cuida da infraestrutura física e do hipervisor; o cliente cuida do SO, dos dados e da recuperação após interrupção (a aplicação precisa saber se recuperar).

## O que o professor falou
🎓 **Aula 4:** Spot é capacidade **ociosa**, **até 90%** de desconto. A AWS pode pedir a capacidade de volta (aviso de cerca de 2 minutos) ou o preço passar do limite; **não é mais leilão**. **Só para carga que tolera falhas e é stateless**: lote, análise de dados, "pode recomeçar do zero". **Cuidado:** um teste de **12 horas ininterruptas** não pode usar Spot (se a AWS pegar de volta na hora 11,5, perde-se tudo). Ele avisou: "desconto de 90% não torna o Spot essencial; interprete o que está fazendo". Questões da live: otimizar custo de carga sem estado → Spot; lote que aceita interrupção → Spot.

## Como a prova cobra
- **Lote que tolera interrupções, menor custo** → Spot (Simulado 1). Distratores: On-Demand, Reservadas, nível gratuito.
- **Análise genômica em lote que pode ser interrompida e retomada, até 90% de desconto** → Spot (Cloud Quest).
- **Reduzir custo do EC2 (duas)** → Reserved para sustentadas e Spot para sem estado e flexíveis.
- ⚠️ Pegadinha: "carga stateful de 3 anos" parece pedir o mais barato, mas é Reserved. E "não pode ser interrompida" elimina Spot.

## Para explicar em voz alta (30 a 60 segundos)
"Spot é a capacidade que sobra na AWS, vendida com até 90% de desconto. O preço da barganha é que a AWS pode pedir a máquina de volta com poucos minutos de aviso. Então eu uso para trabalho que pode parar e recomeçar, como processamento em lote ou análise de dados. Para um banco ou um teste de 12 horas seguidas, não serve."

## Teste-se
**P:** Qual o desconto máximo do Spot?
**R:** Até 90% sobre o On-Demand.

**P:** O que é preciso aceitar para usar Spot?
**R:** Que a AWS pode interromper a instância (com cerca de 2 minutos de aviso).

**P:** Spot serve para um banco de dados de produção?
**R:** Não. Spot é para carga stateless e tolerante a falhas.

**P:** O Spot ainda é um leilão?
**R:** Não, esse era o modelo antigo.

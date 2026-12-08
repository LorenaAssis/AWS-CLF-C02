# Comparativo dos modelos de compra do EC2 e árvore de decisão por palavra-chave

> Domínio 4 · Tarefa 4.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em mais de 40 questões do banco (é o cenário mais cobrado do domínio)
> Busca: modelo de compra, opções de compra, On-Demand, Reserved, Savings Plans, Spot, Dedicated Host, mais econômico, menor custo

## Em uma frase
A prova conta uma historinha e pergunta qual modelo de compra do EC2 é o melhor: você acerta lendo as palavras-chave do cenário (tempo, previsibilidade, interrupção, licença, compliance).

## Explicando como se fosse para um amigo
Escolher modelo de compra é escolher como se locomover. **Táxi** (On-Demand): sem compromisso, caro. **Aluguel anual de carro** (Reserved e Savings Plans): barato se usa sempre. **Carona de última hora** (Spot): baratíssima, mas pode te deixar na estrada. **Carro blindado só seu** (Dedicated Host): para regra especial. A pergunta nunca é "qual é o mais barato", e sim "qual o mais barato **que ainda atende ao cenário**".

## Como funciona
| Modelo | Compromisso | Desconto máximo (referência) | Interrompido? | Melhor para |
|---|---|---|---|---|
| **On-Demand** | Nenhum | Nenhum (preço base) | Não | Teste, piloto, imprevisível, curto prazo |
| **Reserved Instances** | 1 ou 3 anos, configuração fixa | Até 72% | Não | Carga estável e previsível, banco de produção |
| **Savings Plans** | 1 ou 3 anos, US$/hora | Até 72% (EC2 Instance) ou 66% (Compute) | Não | Carga constante com flexibilidade |
| **Spot** | Nenhum | Até 90% | **Sim** | Lote, stateless, tolerante a falhas |
| **Dedicated Host** | Hora ou 1 a 3 anos | Reserva até ~70% | Não | Licença por soquete, compliance |
| **Dedicated Instances** | Nenhum | Nenhum | Não | Isolamento de hardware por conta |
| **Capacity Reservation** | Nenhum | Nenhum | Não | Garantir vaga numa AZ |

**Árvore de decisão (siga na ordem):**
1. Precisa de **servidor físico, licença por soquete/núcleo ou compliance de hardware**? → **Dedicated Host** (só isolamento: Dedicated Instance).
2. Precisa **garantir vaga em uma AZ sem contrato**? → **Capacity Reservation**.
3. A carga **tolera interrupção e é stateless/lote**? → **Spot**.
4. É **curta, teste, piloto ou imprevisível**? → **On-Demand**.
5. É **estável por 1 ou 3 anos**? → **Reserved** (se quiser trocar família: Convertible) ou **Savings Plans** (se quiser flexibilidade de família/Região, ou cobrir Lambda/Fargate).
6. Se nada acima, comece por **On-Demand**.

⚠️ **Os eliminadores:** "não pode ser interrompida" tira o Spot. "Stateful" tira o Spot. "3 anos" tira On-Demand. "Pouco uso (horas por semana)" tira Reserved e Savings Plans.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "validar", "testar", "piloto", "imprevisível" | On-Demand |
| "previsível", "estável", "3 anos", "banco de dados" | Reserved Instances |
| "compromisso de US$/hora", "flexibilidade" | Savings Plans |
| "lote", "stateless", "pode ser interrompido" | Spot |
| "licença por soquete", "conformidade" | Dedicated Host |
| "garantir capacidade na AZ" | Capacity Reservation |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Reserved x Savings Plans | Configuração fixa x compromisso de gasto flexível |
| Spot x On-Demand | Interrompível e barato x estável e caro |
| Host x Instance (dedicados) | Você vê o servidor x só isolamento |
| Capacity Reservation x Reserved | Garante vaga sem desconto x dá desconto |

## Preço e custo
- Cada modelo é comparado ao On-Demand: maior compromisso e menor flexibilidade geram desconto.
- Reserved, Savings Plans e Dedicated Host reservado aceitam as 3 formas de pagamento (No, Partial, All Upfront); All Upfront é o mais barato.
- O erro de custo mais comum: reservar demais (paga sem usar) ou usar On-Demand para tudo.
- Combinação saudável: Reserved/Savings Plans na base, On-Demand nos picos, Spot nas cargas tolerantes.
- Detalhes: veja também as aulas de cada modelo (03 a 07).

## O que o professor falou
🎓 **Aula 4:** "A prova traz **cenário** e pergunta qual o melhor modelo de compra. **Todos os modelos são comparados com o On-Demand.**" Questões da live: **Spot** (stateless), **Dedicated Host** (licença), **Spot** (lote), **Reserved** (3 anos, stateful). Armadilha: "quem vê 'mais econômico' e marca Spot sem ler a pergunta erra".

## Como a prova cobra
- **Lote que tolera interrupção, menor custo** → Spot (Simulado 1).
- **Laboratório 3 h por semana, não pode ser interrompido** → On-Demand (Simulado 07). Distratores: Convertible RI, Compute Savings Plan, Spot.
- **Carga stateful 3 anos** → Reserved (Forms: custos). Distratores: Dedicated Instances, Spot.
- **Licença por soquete/núcleo com visibilidade** → Dedicated Hosts (Simulado 2).
- **Compromisso 1 ou 3 anos com flexibilidade de família e Região** → Compute Savings Plans.

## Para explicar em voz alta (30 a 60 segundos)
"Eu escolho o modelo olhando o cenário. Se é teste ou imprevisível, On-Demand. Se é estável por um ou três anos, Reserved ou Savings Plans. Se aguenta ser interrompido, Spot. Se tem licença por soquete ou exigência de hardware, Dedicated Host. E sempre confiro se alguma palavra elimina uma opção, como 'não pode ser interrompido', que corta o Spot."

## Teste-se
**P:** Carga imprevisível de um mês, sem compromisso. Qual modelo?
**R:** On-Demand.

**P:** Carga stateful e contínua por 3 anos?
**R:** Reserved Instances (ou Savings Plans se pedir flexibilidade).

**P:** Qual palavra elimina o Spot?
**R:** "Não pode ser interrompido" (e stateful).

**P:** Licença por soquete e núcleo?
**R:** Dedicated Host.

**P:** Garantir capacidade numa AZ sem contrato longo?
**R:** On-Demand Capacity Reservation.

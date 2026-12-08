# Dedicated Hosts x Dedicated Instances e licenças próprias (BYOL)

> Domínio 4 · Tarefa 4.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 13 questões do banco (Dedicated Hosts) e 2 (Dedicated Instances)
> Busca: Dedicated Hosts, Dedicated Instances, Hosts Dedicados, BYOL, Bring Your Own License, licença por soquete, conformidade

## Em uma frase
Dedicated Host é um servidor físico inteiro só seu, que você enxerga (soquetes e núcleos) para usar licenças por servidor; Dedicated Instance só garante que seu hardware não é dividido com outras contas.

## Explicando como se fosse para um amigo
Alugar um andar do prédio. Na **Dedicated Instance**, o andar é só seu, mas a administração do prédio escolhe qual andar e você não vê a planta. No **Dedicated Host**, você recebe a planta: sabe qual servidor é, quantos soquetes e núcleos tem, e pode instalar no mesmo lugar sempre. Isso importa porque algumas licenças (como as da Microsoft) são cobradas **por soquete ou por núcleo físico**.

## Como funciona
**EC2 Dedicated Host**
- **Servidor físico** reservado para você, com **visibilidade de soquetes e núcleos** e controle de posicionamento das instâncias.
- Para **licenças existentes** de software vinculadas a servidor (por socket, núcleo ou VM) e para **compliance** (não pode compartilhar hardware).
- Pode ser comprado **On-Demand (por hora)** ou **reservado por 1 a 3 anos** (descontos de até cerca de 70%, segundo o professor).

**EC2 Dedicated Instances**
- Instâncias em **hardware dedicado a uma única conta**, isolado de outros clientes.
- **Sem visibilidade** do servidor físico, sem controle de posicionamento, **não serve para licença por soquete**.

**BYOL (Bring Your Own License):** trazer licenças que a empresa já tem. A alternativa é **licença incluída**, em que o software vem no preço da instância.

**Reserva de capacidade sob demanda (On-Demand Capacity Reservation):** garante vaga numa AZ, **sem contrato de 1 ou 3 anos**, mas também **sem desconto**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "licença por soquete ou núcleo", "visibilidade dos soquetes/núcleos" | Dedicated Hosts |
| "usar licenças existentes", "BYOL" | Dedicated Hosts |
| "conformidade", "não compartilhar hardware com outra empresa" | Dedicated Host (ou Dedicated Instances se só pedir isolamento) |
| "hardware dedicado a uma única conta", "isolamento" | Dedicated Instances |
| "garantir capacidade numa AZ, sem compromisso longo" | Capacity Reservation |

## Não confunda com
| Termo | Diferença que decide |
|---|---|
| Dedicated Host x Dedicated Instance | Host mostra soquetes/núcleos e serve para licença; Instance só isola |
| Dedicated x On-Demand padrão | Padrão compartilha hardware (multi-tenant); dedicado não |
| BYOL x licença incluída | BYOL = licença que você já tem; incluída = paga junto da instância |
| Dedicated Host x Capacity Reservation | Reserva só garante a vaga; Host é servidor físico |

## Preço e custo
- **Dedicated Host:** paga-se **pelo host inteiro** por hora (On-Demand) ou com reserva de 1 a 3 anos, independente de quantas instâncias rodem nele. É **a opção mais cara**, justificada por compliance ou por economizar licenças já pagas.
- **Dedicated Instances:** paga-se por instância, mais uma **taxa por hora por Região** em que se usam instâncias dedicadas (US$ 2 por hora, uma vez por Região, qualquer que seja o número de instâncias) e valor maior que nas compartilhadas.
- BYOL evita pagar de novo pelo software; mas é preciso respeitar as regras de licença do fornecedor.

## Segurança e responsabilidade compartilhada
Em Dedicated Hosts, a AWS cuida do hardware e do hipervisor; o cliente gerencia as instâncias, o SO, as licenças e o cumprimento das regras de licenciamento.

## O que o professor falou
🎓 **Aula 4:** Dedicated Host é para **compliance** (banco, regras legais; não pode dividir hardware com outra empresa) e **licenças de software existentes** (por socket, núcleo ou máquina virtual, ex.: Microsoft). É **servidor físico** só seu, comprado por hora ou reservado por 1 a 3 anos (até cerca de 70% de desconto). Macete: "vai de Dedicated Host quando trouxer licença". Questão da live: usar licenças existentes por socket/núcleo/VM → **Dedicated Host**.

## Como a prova cobra
- **Licenças vinculadas a soquetes e núcleos físicos, com visibilidade** → Dedicated Hosts (Simulado 2). Distratores: Spot, Savings Plans, On-Demand padrão.
- **Já possui licenças de banco e quer reaproveitar** → BYOL (Simulado 3). Distrator: "licença incluída".
- **Afirmações corretas (duas):** Capacity Reservations reservam capacidade numa AZ; Dedicated Instances rodam em hardware dedicado a uma conta. ⚠️ Armadilhas: "Capacity Reservations exigem 1 ou 3 anos" (falso) e "Dedicated Instances mostram soquetes e núcleos" (falso, isso é do Host).
- **Carga stateful por 3 anos** traz Dedicated Instances como distrator; a resposta é Reserved.

## Para explicar em voz alta (30 a 60 segundos)
"Se minha empresa já comprou licença por soquete ou núcleo, eu preciso saber em qual servidor físico estou, e isso é o Dedicated Host: um servidor inteiro só meu, que eu enxergo. Já a Dedicated Instance só garante que meu hardware não é dividido com outras contas, sem eu ver o servidor. Trazer a licença que já tenho chama BYOL."

## Teste-se
**P:** Qual opção mostra soquetes e núcleos físicos?
**R:** Dedicated Host.

**P:** Dedicated Instance serve para licença por soquete?
**R:** Não. Ela só isola o hardware.

**P:** O que é BYOL?
**R:** Usar na AWS licenças de software que a empresa já possui.

**P:** A On-Demand Capacity Reservation exige contrato de 1 ou 3 anos?
**R:** Não, e também não dá desconto.

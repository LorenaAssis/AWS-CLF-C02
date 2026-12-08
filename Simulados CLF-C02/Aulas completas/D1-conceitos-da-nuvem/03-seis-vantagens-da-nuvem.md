# As 6 vantagens da computação em nuvem

> Domínio 1 · Tarefa 1.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 14 questões do banco (e em dezenas que usam uma delas como resposta)
> Busca: vantagem da nuvem, benefício da nuvem, despesa variável, economias de escala, adivinhar a capacidade, agilidade, global em minutos, data center

## Em uma frase
A AWS resume o valor da nuvem em seis vantagens: **despesa variável, economias de escala, parar de adivinhar a capacidade, velocidade e agilidade, parar de gastar com data centers e ficar global em minutos**.

## Explicando como se fosse para um amigo
Imagine abrir uma padaria. Do jeito antigo você compra forno, aluga o ponto, contrata equipe e só depois descobre se alguém quer pão (data center próprio). Do jeito da nuvem você aluga um forno por hora, pelo tempo que usar, e abre uma filial em outra cidade num fim de semana. As seis vantagens são os seis motivos de isso ser melhor para muita empresa. Decore pela **ideia**, não pela frase: a prova reescreve o texto com outras palavras.

## Como funciona
1. **Trocar despesa de capital (CapEx) por despesa variável (OpEx):** sem investimento inicial, paga só o que usa.
2. **Economias de escala em grande escala:** a AWS agrega o uso de milhares de clientes, compra e opera em volume e repassa o ganho em **preços menores**.
3. **Parar de adivinhar a capacidade:** você não precisa prever a demanda; aumenta e reduz recursos conforme a necessidade (elasticidade).
4. **Aumentar a velocidade e a agilidade:** recursos em minutos, experimentar barato, errar rápido e descartar.
5. **Parar de gastar dinheiro mantendo data centers:** o foco vai do "trabalho pesado sem diferencial" (energia, racks, cabos) para o cliente e o negócio.
6. **Tornar-se global em minutos:** implantar a aplicação em várias Regiões do mundo com poucos cliques, mais perto dos usuários, com menor latência.

| # | Vantagem | Exemplo curto |
|---|---|---|
| 1 | Despesa variável | Startup sem comprar servidores antes de ter clientes |
| 2 | Economias de escala | Preço por hora menor que o de quem compra sozinho |
| 3 | Parar de adivinhar | Pico da Black Friday sem comprar para o ano todo |
| 4 | Agilidade | Ambiente de teste em minutos, não em semanas |
| 5 | Sem data center | Time de TI foca no produto, não no ar-condicionado |
| 6 | Global em minutos | Lançar o app em outro país sem abrir escritório |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "evitar compra antecipada", "pagar só pelo consumo" | Despesa variável |
| "milhares de clientes", "preços menores", "volume" | Economias de escala |
| "superdimensionar ou subdimensionar", "estimar mal a demanda" | Parar de adivinhar a capacidade |
| "semanas esperando servidor", "ambientes em minutos", "experimentar" | Velocidade e agilidade |
| "foco no negócio, não na infraestrutura" | Parar de gastar com data centers |
| "usuários em vários países", "menor latência no mundo" | Global em minutos |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Economias de escala x despesa variável | Escala = **preço menor** pelo volume da AWS. Variável = **quando e como** você paga. |
| Parar de adivinhar x agilidade | Adivinhar = **quantidade** certa de capacidade. Agilidade = **rapidez** de obter e testar. |
| Global em minutos x alta disponibilidade | Global = alcance e latência. Alta disponibilidade = continuar no ar quando algo falha. |
| Agilidade x desempenho | Agilidade não é "o sistema roda mais rápido", é obter recursos rápido. |
| Vantagens x garantias absolutas | "Eliminar a equipe de TI", "garantir 100% sem falhas" e "eliminar a necessidade de segurança" são distratores. |

## Preço e custo
A primeira e a segunda vantagem são as de custo. A nuvem não é "sempre mais barata": ela **muda o tipo de custo** (de fixo para variável) e reduz o custo por unidade pela escala. Veja também: CapEx x OpEx, economia de escala e TCO; Benefícios econômicos e como argumentar a migração.

## Segurança e responsabilidade compartilhada
Parar de gastar com data centers não tira a responsabilidade do cliente: a segurança **na** nuvem (acessos, dados, configuração) continua sendo sua. A AWS cuida da segurança **da** nuvem (instalações e hardware).

## O que o professor falou
🎓 **Aula 1:** disse que as 6 vantagens têm "100% de certeza" de cair e pediu o link da documentação oficial. Exemplos dele: o concorrente do WhatsApp (3 servidores, cabos, ar-condicionado, aluguel, segurança e equipe antes de funcionar, contra "só pago o que utilizar"); o servidor Dell de R$ 30 mil sem pronta entrega contra um EC2 criado em 2 a 3 minutos. Também comentou que a Região de São Paulo é mais cara que a N. Virgínia por causa de **impostos**. Questão ao vivo (escolha duas): vantagens de migrar do on-premises = **implantação global em minutos** e **velocidade e agilidade**; erradas: "eliminar a equipe de TI", "redundância padrão em todos os serviços" e "eliminar a necessidade de segurança".

## Como a prova cobra
- Startup quer evitar compra antecipada de servidores → **trocar despesa de capital por despesa variável**. Distrator: economias de escala.
- Empresa superdimensionava ou subdimensionava a infraestrutura por estimar mal a demanda → **parar de adivinhar a capacidade**.
- Equipe esperava semanas por servidores e agora cria ambientes em minutos → **agilidade**.
- Por que a AWS cobra menos por uso do que a empresa conseguiria sozinha → **economia de escala** pelo uso agregado de milhares de clientes.
- Pegadinha: "benefício das economias de escala" com resposta "redução dos custos variáveis em relação aos fixos" (texto conferido no banco).

## Para explicar em voz alta (30 a 60 segundos)
"A nuvem tem seis grandes vantagens. Primeiro, não preciso comprar servidor antes: pago só o que uso. Segundo, a AWS atende milhares de clientes e por isso consegue preço menor. Terceiro, não preciso adivinhar quanta capacidade vou precisar, porque aumento e reduzo na hora. Quarto, ganho agilidade: crio um ambiente em minutos. Quinto, deixo de gastar com data center e foco no negócio. E sexto, posso lançar minha aplicação em vários países em minutos. O ponto é pagar pelo uso e ganhar rapidez, não eliminar a equipe de TI."

## Teste-se
**P:** Qual vantagem fala de não ter investimento inicial? / **R:** Trocar despesa de capital por despesa variável.
**P:** Qual vantagem explica o preço menor da AWS? / **R:** Economias de escala em grande escala.
**P:** "Estimar mal a demanda" lembra qual vantagem? / **R:** Parar de adivinhar a capacidade.
**P:** Por que "eliminar a equipe de TI" é distrator? / **R:** Alguém ainda configura, protege e opera a nuvem; só muda o trabalho.
**P:** Global em minutos é o mesmo que alta disponibilidade? / **R:** Não. Global é alcance e latência; alta disponibilidade é resistir a falhas.

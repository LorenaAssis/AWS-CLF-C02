# Alta disponibilidade, tolerância a falhas, resiliência, durabilidade e disponibilidade (os "noves")

> Domínio 1 · Tarefa 1.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 60 questões do banco (junto com temas vizinhos de AZ e Multi-AZ)
> Busca: alta disponibilidade, tolerância a falhas, resiliência, durabilidade, disponibilidade, Multi-AZ, ponto único de falha, noves

## Em uma frase
**Alta disponibilidade** mantém o sistema no ar com o mínimo de parada, **tolerância a falhas** continua operando mesmo quando um componente quebra, **resiliência** é se recuperar de problemas, **durabilidade** é não perder dados e **disponibilidade** é o percentual de tempo em que o serviço responde.

## Explicando como se fosse para um amigo
Imagine um restaurante com um único cozinheiro. Se ele adoece, a casa fecha: ponto único de falha. Agora imagine três cozinheiros em turnos e um gerador na cozinha: se um falta, a casa segue servindo. Isso é alta disponibilidade e tolerância a falhas.

Durabilidade é outra pergunta: "se a cozinha pegar fogo, as receitas sobrevivem?". Um cofre com cópias em prédios diferentes responde que sim. Por isso disponibilidade (estou aberto agora?) e durabilidade (os dados existem?) não são a mesma coisa.

## Como funciona
- **Alta disponibilidade (HA):** reduz o tempo de inatividade. Na AWS, o padrão é distribuir em **várias Zonas de Disponibilidade (AZs)** dentro de uma Região, com balanceamento (Elastic Load Balancing) e failover automático (Amazon RDS Multi-AZ).
- **Tolerância a falhas:** o sistema segue funcionando **sem interrupção perceptível** mesmo com falha de componente (redundância total). É um nível mais forte que HA, mas na prova costuma ser usado quase como sinônimo quando se falam de várias AZs.
- **Resiliência:** capacidade de resistir e **se recuperar** de falhas ou interrupções. Faz parte do pilar Confiabilidade.
- **Ponto único de falha:** qualquer componente cuja queda derruba tudo. O objetivo é eliminá-los (Multi-AZ, balanceador, várias instâncias).
- **Disponibilidade e os "noves":** percentual de tempo no ar por ano. 99% permite cerca de 3,65 dias parado; 99,9% cerca de 8,8 horas; 99,99% cerca de 52 minutos; 99,999% cerca de 5 minutos (valores aproximados, conferidos pelo cálculo: 8,76 horas e 52,6 minutos por ano). Mais noves, mais caro e mais complexo.
- **Durabilidade:** probabilidade de **não perder** um dado ao longo do tempo. O Amazon S3 é projetado para 99,999999999% (11 noves) de durabilidade. Disponibilidade do S3 varia por classe de armazenamento.
- **Recuperação de desastres:** quando a falha é da Região inteira, use **várias Regiões** (Multi-Região).

| Conceito | Pergunta | Como obter |
|---|---|---|
| Alta disponibilidade | Fica no ar? | Várias AZs, balanceador, failover |
| Tolerância a falhas | Nem percebe a falha? | Redundância, componentes substituíveis |
| Resiliência | Se recupera? | Backups, testes, recuperação automática |
| Durabilidade | Os dados sobrevivem? | Replicação (S3: 11 noves) |
| Disponibilidade | Quanto tempo no ar? | Medida em % (os "noves") |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "continuar disponível se um data center inteiro falhar" | Várias AZs (alta disponibilidade) |
| "resistir a falhas com tempo de inatividade mínimo" | Alta disponibilidade |
| "continua operando mesmo que um componente falhe" | Tolerância a falhas |
| "failover automático para outra AZ" | RDS Multi-AZ |
| "eliminar pontos únicos de falha" | Multi-AZ e balanceador entre AZs |
| "desastre natural em uma região geográfica" | Várias Regiões |
| "não perder dados", "11 noves" | Durabilidade (S3) |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Alta disponibilidade x elasticidade | HA fala de **falha**; elasticidade fala de **demanda**. |
| Disponibilidade x durabilidade | Disponibilidade: acessar agora. Durabilidade: não perder o dado. |
| Várias AZs x várias Regiões | AZs protegem de falha de data center; Regiões protegem de desastre regional. |
| Alta disponibilidade x global em minutos | Alcance geográfico não é redundância. |
| HA x tolerância a falhas | HA aceita um breve corte e volta rápido; tolerância a falhas busca zero interrupção. |

## Preço e custo
Redundância custa: duas instâncias em duas AZs ou um RDS Multi-AZ cobram por cada recurso adicional. Mais noves, mais custo. Também há cobrança de tráfego entre AZs. O custo é o preço de evitar paradas, e deve ser comparado ao prejuízo de ficar fora do ar.

## Segurança e responsabilidade compartilhada
A AWS entrega Regiões e AZs com energia, rede e refrigeração redundantes. **O cliente decide usar várias AZs**: uma única instância em uma única AZ não é altamente disponível, mesmo na AWS. Projetar a arquitetura resiliente é do cliente.

## O que o professor falou
🎓 **Aula 1:** explicou as AZs como data centers separados por distância significativa, com energia, rede e refrigeração redundantes, para isolar falhas e desastres. Contou o caso do 11 de setembro (backup na outra torre) para justificar a distância. Em Confiabilidade, o professor destacou recuperação automática e testar procedimentos de recuperação. Não detalhou os "noves" (complemento).

## Como a prova cobra
- Aplicação crítica deve continuar disponível mesmo com um data center indisponível → **distribuir por várias AZs**.
- Melhor forma de distribuir instâncias EC2 para alta disponibilidade → várias AZs da **mesma Região**.
- Arquitetura que resiste a falhas com tempo de inatividade mínimo → **alta disponibilidade**; a mesma ideia com "um componente falha" aparece como **tolerância a falhas**.
- Banco RDS com failover automático → **Multi-AZ**.
- Desastre natural numa área geográfica → **várias Regiões**.
- Pegadinha: uma questão do banco (Simulado 08) pergunta qual conceito do Well-Architected representa o sistema permanecer funcional diante de problemas e marca "Durabilidade"; o termo certo para isso é resiliência (ligada ao pilar Confiabilidade); durabilidade é a chance de os dados não se perderem, outro conceito. Nesse caso o gabarito do banco está tecnicamente fraco; para a prova, escolha o termo ligado a confiabilidade/resiliência quando ele existir, e "Durabilidade" só se for a opção que o banco marca.

## Para explicar em voz alta (30 a 60 segundos)
"Alta disponibilidade é fazer o sistema continuar no ar mesmo se algo quebrar. Na AWS isso se faz espalhando a aplicação em várias Zonas de Disponibilidade, com balanceador e failover, como o RDS Multi-AZ. Tolerância a falhas é quando a falha nem é percebida. Resiliência é conseguir se recuperar. Disponibilidade é o percentual de tempo no ar, os noves; durabilidade é não perder os dados, como os 11 noves do S3. E se o desastre for da Região inteira, uso várias Regiões."

## Teste-se
**P:** Como obter alta disponibilidade para EC2 dentro de uma Região? / **R:** Distribuir as instâncias em várias AZs, com balanceador.
**P:** Disponibilidade e durabilidade são a mesma coisa? / **R:** Não. Disponibilidade é estar acessível; durabilidade é não perder dados.
**P:** Que recurso do RDS dá failover automático? / **R:** Implantação Multi-AZ.
**P:** Qual a durabilidade projetada do Amazon S3? / **R:** 99,999999999% (11 noves).
**P:** Para sobreviver a um desastre que atinge uma Região, o que usar? / **R:** Várias Regiões.

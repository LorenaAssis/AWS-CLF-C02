# Amazon Aurora

> Domínio 3 · Tarefa 3.4 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 23 questões do banco
> Busca: Amazon Aurora, Aurora MySQL, Aurora PostgreSQL, Aurora Serverless, Aurora Global Database, compatível com MySQL e PostgreSQL

## Em uma frase
O Amazon Aurora é o **banco relacional criado pela AWS**, compatível com **MySQL e PostgreSQL**, mais rápido e com alta disponibilidade embutida, em que o armazenamento cresce sozinho.

## Explicando como se fosse para um amigo
Se o RDS com MySQL é um **carro popular bem conservado**, o Aurora é o **mesmo carro, mas com motor de corrida e seis pneus de reserva**: você dirige do mesmo jeito (seus apps MySQL e PostgreSQL funcionam sem mudar), só que anda mais rápido e tem mais segurança. A AWS reconstruiu a parte de armazenamento do banco para ser **distribuída e autocurável**.

O problema que resolve: ter o conforto de um banco relacional gerenciado com **desempenho e disponibilidade de banco comercial**, a um custo menor.

## Como funciona
- **Relacional** (SQL, tabelas), **compatível com MySQL e PostgreSQL**: ferramentas e códigos existentes funcionam.
- **Desempenho**: a AWS fala em **até 5x o MySQL e 3x o PostgreSQL** padrão. O professor destacou o "5x". Hoje a documentação da AWS fala em até 6x o desempenho do MySQL e do PostgreSQL padrão; a prova clássica espera 5x e 3x.
- **Armazenamento autoexpansível**: cresce automaticamente em blocos pequenos (até 128 TB). Você não provisiona.
- **Durabilidade**: **6 cópias dos dados em 3 AZs**; tolera perda de AZ sem perder dados. Autorrecuperação.
- **Réplicas de leitura Aurora**: até **15**, com **failover** muito rápido (tipicamente em até 30 segundos, segundo o FAQ do Aurora).
- **Aurora Serverless**: a capacidade **escala automática** (liga, desliga, aumenta) conforme a demanda; paga-se por capacidade usada. Bom para uso imprevisível ou intermitente.
- **Aurora Global Database**: replicação para **outras Regiões** com baixíssima latência; recuperação regional de desastre e leitura local.
- **Backups contínuos** para o S3, com restauração em ponto no tempo.
- É **parte do RDS**: o console e a gestão ficam em "Amazon RDS".

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "relacional **compatível com MySQL e PostgreSQL**, alta disponibilidade, armazenamento que cresce sozinho" | Amazon Aurora |
| "totalmente gerenciado e compatível com MySQL" | Amazon Aurora |
| "alto desempenho", "5x mais rápido que o MySQL" | Amazon Aurora |
| "uso imprevisível, escalar automaticamente a capacidade do banco relacional" | Aurora Serverless |
| "banco relacional global com réplica em outra Região" | Aurora Global Database |
| "migrar de Oracle ou SQL Server para PostgreSQL gerenciado" | Aurora PostgreSQL (com DMS + SCT) |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| **Amazon RDS** | RDS roda motores comuns (MySQL, Oracle...). Aurora é o motor da AWS: mais rápido, 6 cópias em 3 AZs. |
| **Amazon DynamoDB** | NoSQL chave-valor. Aurora é **relacional**. ⚠️ Pegadinha do professor. |
| **Amazon Redshift** | Data warehouse para análise. Aurora é transacional. |
| **Amazon DocumentDB** | Documentos compatíveis com MongoDB. |

## Preço e custo
- **Instâncias** (por hora, On-Demand ou Reservadas) **ou** **capacidade Serverless** (ACUs consumidas); **armazenamento usado** (GB/mês, sem pagar por espaço não usado); **I/O** (por requisição, ou pacote "I/O-Optimized" sem cobrança por I/O); backup além do volume; transferência de dados.
- A AWS afirma custo cerca de **1/10 dos bancos comerciais** (afirmação de marketing da AWS, presente no FAQ do Aurora).
- Costuma custar um pouco mais que o RDS MySQL equivalente, mas entrega mais.

## Segurança e responsabilidade compartilhada
Igual ao RDS: **AWS** cuida de hardware, SO, patches do motor, replicação das 6 cópias, failover. **Cliente** cuida de usuários e permissões do banco, grupos de segurança, criptografia (KMS) a ativar, esquema e consultas.

## O que o professor falou
- 🎓 **Aula 1**: Aurora é relacional **criado pela própria AWS**, compatível com **MySQL e PostgreSQL**, **alto desempenho**, **até 5x mais rápido que o MySQL**; "importantíssimo, **cai muito**".

## Como a prova cobra
- Relacional gerenciado, compatível com **MySQL e PostgreSQL**, alta disponibilidade e armazenamento que cresce sozinho → **Aurora** (distratores: DynamoDB, Redshift, ElastiCache).
- "Qual é um banco totalmente gerenciado e **compatível com MySQL**?" → **Aurora** (distratores: S3, DynamoDB, Redshift).
- Migrar Oracle para Aurora PostgreSQL e converter esquema e código → **AWS SCT** (e DMS para os dados).
- Distrator frequente: marcar Aurora para **NoSQL**; Aurora é sempre relacional.

## Para explicar em voz alta (30 a 60 segundos)
"O Aurora é o banco relacional que a própria AWS criou, compatível com MySQL e PostgreSQL. Então um aplicativo que já usa MySQL funciona nele sem mudar, mas ele é bem mais rápido, o armazenamento cresce sozinho e os dados ficam em seis cópias em três zonas de disponibilidade. Tem versão serverless, que ajusta a capacidade conforme a demanda, e Global Database para outras Regiões. É relacional, não NoSQL."

## Teste-se
**P:** Com quais bancos o Aurora é compatível?
**R:** MySQL e PostgreSQL.

**P:** Quantas cópias dos dados e em quantas AZs o Aurora mantém?
**R:** 6 cópias em 3 AZs.

**P:** Aurora é relacional ou NoSQL?
**R:** Relacional.

**P:** Para qual caso serve o Aurora Serverless?
**R:** Carga imprevisível ou intermitente, com capacidade que escala automaticamente.

**P:** Aurora faz parte de qual serviço de gerenciamento?
**R:** Do Amazon RDS (é um dos motores gerenciados).

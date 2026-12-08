# AWS Database Migration Service (DMS) e AWS Schema Conversion Tool (SCT)

> Domínio 3 · Tarefa 3.4 (também 1.3) · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 17 questões do banco
> Busca: AWS Database Migration Service, AWS DMS, AWS Schema Conversion Tool, SCT, migração de banco de dados, migração heterogênea, mínimo de inatividade

## Em uma frase
O **AWS DMS** move os **dados** de um banco para outro com **mínimo de parada**; o **AWS SCT** converte o **esquema e o código** (tabelas, procedures) quando o motor do banco muda.

## Explicando como se fosse para um amigo
Mudar de casa para outro país: o **DMS é o caminhão de mudança** que leva toda a sua mobília **sem você deixar de morar na casa antiga** até o último dia. O **SCT é o tradutor** que adapta o manual de cada eletrodoméstico para a tomada e a voltagem do outro país: converte a estrutura quando a "língua" (o motor do banco) é diferente.

O problema que resolve: migrar um banco para a AWS **sem desligar a aplicação por horas ou dias**, e converter tudo quando se troca, por exemplo, Oracle por PostgreSQL.

## Como funciona
**AWS DMS**
- Serviço gerenciado que roda uma **instância de replicação** lendo a **origem** e escrevendo no **destino**.
- Origem **continua em operação** durante a migração. O DMS faz **carga inicial** e depois **replicação contínua de mudanças (CDC)** até o corte: **tempo de inatividade mínimo**.
- **Migração homogênea**: mesmo motor (MySQL para RDS MySQL, PostgreSQL para RDS PostgreSQL). Só o DMS.
- **Migração heterogênea**: motores diferentes (Oracle ou SQL Server para Aurora PostgreSQL). **SCT + DMS** juntos.
- Origens e destinos: bancos on-premises, EC2, RDS, Aurora, S3, DynamoDB, Redshift, DocumentDB e outros. Pode alimentar um data lake.
- Também serve para **replicação contínua** (não só migração).

**AWS SCT (Schema Conversion Tool)**
- Ferramenta **instalada no computador** que analisa o banco de origem e **converte esquema, procedures, funções e código** para o motor de destino, com relatório do que precisa de ajuste manual.
- O DMS depois **move os dados** para o esquema já convertido.
- Hoje a AWS também oferece **DMS Schema Conversion** dentro do próprio DMS; é de uso gratuito, paga-se só o S3 usado.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "migrar banco de dados para a AWS com **mínimo de inatividade**, origem continua operando" | AWS DMS |
| "migrar PostgreSQL local para o RDS" | AWS DMS |
| "processo de migração simplificado para bancos gerenciados" | AWS DMS |
| "**converter o esquema** e o código para o novo motor" | AWS SCT |
| "Oracle / SQL Server para Aurora PostgreSQL" | SCT + DMS |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| **AWS DataSync** | Move **arquivos**, não bancos de dados. |
| **AWS Application Migration Service (MGN)** | Migra **servidores inteiros** (lift-and-shift). |
| **AWS Snow Family** | Transporte físico de dados em massa. |
| **DMS** x **SCT** | DMS move **dados**; SCT converte **estrutura e código**. ⚠️ A pegadinha decisiva. |
| **AWS Migration Hub** | Painel para **acompanhar** migrações; não executa a cópia do banco. |
| **AWS Elastic Disaster Recovery** | Replica servidores para recuperação de desastre. |

## Preço e custo
- **DMS**: paga-se pelas **horas da instância de replicação** (ou por capacidade, no DMS Serverless) e pelo armazenamento de logs. O DMS não é gratuito, mas tem Free Tier (750 horas por mês de dms.t3.micro e 50 GB por 1 ano em contas criadas antes de 15/07/2025; contas novas usam o Free Plan com créditos). Não achei na página de preços a oferta antiga de uso gratuito para migrar para RDS ou Aurora.
- **SCT**: **gratuito** (software que você baixa).

## Segurança e responsabilidade compartilhada
- **AWS**: serviço e infraestrutura da instância de replicação.
- **Cliente**: acesso e credenciais da origem e do destino, **conectividade** (VPN/Direct Connect), criptografia e **testar** o resultado da migração.

## O que o professor falou
- 🎓 **Aula 1**: **DMS**, **DataSync** e **Migration Hub** são serviços que **já caíram** nas provas dele. Citou também a classificação de migração: banco no EC2 (IaaS) x RDS (gerenciado). Não detalhou o SCT.

## Como a prova cobra
- Migrar banco com o **mínimo de inatividade**, origem em operação → **AWS DMS** (aparece em 4 simulados do banco).
- Migrar PostgreSQL local para o **Amazon RDS** → **DMS**.
- Oracle para **Aurora PostgreSQL** e **converter o esquema e o código** → **SCT** (distratores: Application Migration Service, Elastic Disaster Recovery, Migration Evaluator).
- ⚠️ Pegadinha: "migrar dados de banco" e marcar DataSync. DataSync é para arquivos; banco é DMS.

## Para explicar em voz alta (30 a 60 segundos)
"Para migrar um banco de dados para a AWS eu uso o DMS: ele copia os dados e continua replicando as mudanças, então o banco antigo segue funcionando e a parada na hora do corte é mínima. Se o motor mudar, por exemplo de Oracle para PostgreSQL, antes uso o SCT para converter tabelas, procedures e código, e depois o DMS leva os dados. DMS move dados, SCT converte a estrutura. DataSync é só para arquivos."

## Teste-se
**P:** Qual serviço migra bancos com mínimo de inatividade?
**R:** AWS DMS.

**P:** Quando preciso do SCT?
**R:** Quando o motor muda (migração heterogênea), para converter esquema e código.

**P:** Migrar MySQL local para RDS MySQL: precisa do SCT?
**R:** Normalmente não: é migração homogênea, só o DMS.

**P:** O DMS exige parar o banco de origem?
**R:** Não, a origem continua operando durante a migração.

**P:** DMS x DataSync?
**R:** DMS migra bancos de dados; DataSync copia arquivos.

# Amazon RDS (Relational Database Service)

> Domínio 3 · Tarefa 3.4 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 52 questões do banco
> Busca: Amazon RDS, Multi-AZ, réplica de leitura, read replica, backup automático, banco relacional gerenciado, MySQL, PostgreSQL, SQL Server, Oracle, MariaDB

## Em uma frase
O Amazon RDS é um serviço de **banco de dados relacional totalmente gerenciado**: você escolhe o motor, e a AWS cuida de servidor, patches, backups e failover.

## Explicando como se fosse para um amigo
Montar um banco no EC2 é **montar a cozinha**: comprar fogão, instalar gás, lavar louça, consertar tudo. O RDS é **pedir a comida pronta**: você só escolhe o prato (motor), define o tamanho da mesa (instância) e come (usa o banco). Quem instala, atualiza e faz o backup é a AWS.

O problema que resolve: ter um banco SQL em produção **sem ser DBA de infraestrutura**: sem aplicar patch, sem montar backup, sem montar alta disponibilidade na mão.

## Como funciona
- **Motores**: **Amazon Aurora**, **MySQL**, **PostgreSQL**, **MariaDB**, **Oracle** e **SQL Server** (e Db2).
- **R de relacional**: tabelas, linhas, SQL, transações (veja banco relacional x NoSQL no tópico 21).
- **Instância de banco (DB instance)** em uma VPC, com armazenamento EBS (que escala).
- **Multi-AZ** (alta disponibilidade): a AWS mantém uma **cópia síncrona (standby) em outra AZ**; se a principal falhar, o RDS faz **failover automático**. É para **disponibilidade**, **não** para ganhar velocidade de leitura. A standby tradicional **não atende leitura**. (O "Multi-AZ DB cluster" tem 2 standbys que leem.)
- **Réplicas de leitura (read replicas)**: cópias **assíncronas** para **escalar leituras** (relatórios, consultas pesadas). Podem estar na mesma Região ou em **outra Região**; podem ser promovidas a banco principal.
- **Backups automáticos**: snapshot diário e logs de transação, com **recuperação para um ponto no tempo (PITR)**; retenção de **1 a 35 dias**. **Snapshots manuais** ficam até você apagar.
- **Janela de manutenção**: a AWS aplica patches do SO e do motor.
- **Escala vertical**: troca o tamanho da instância; o armazenamento cresce automaticamente (autoscaling) se ativado.
- **Sem acesso ao SO** da instância (para isso, banco no EC2 ou RDS Custom).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "banco relacional gerenciado", "MySQL/PostgreSQL/SQL Server/Oracle sem gerenciar hardware" | Amazon RDS |
| "failover automático para outra AZ" | RDS **Multi-AZ** |
| "melhorar leitura", "reduzir carga de leitura", "relatórios" | **Réplica de leitura** |
| "backups automáticos e patches" | RDS |
| "reduzir trabalho operacional" | RDS (e não banco no EC2) |
| "acesso ao sistema operacional do servidor" | Banco no EC2 (não RDS) |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| **Banco no EC2** | Você gerencia SO, patches, backup, replicação. RDS: a AWS. |
| **Amazon Aurora** | Relacional da AWS, mais rápido e com armazenamento distribuído (tópico 15). |
| **Amazon DynamoDB** | NoSQL chave-valor. |
| **Amazon Redshift** | Data warehouse para análise, não transações do dia a dia. |
| **Multi-AZ** x **Read Replica** | Multi-AZ = disponibilidade (failover). Réplica = desempenho de leitura. ⚠️ Pegadinha clássica. |

## Preço e custo
- **Horas da instância** (por classe e tamanho; paga-se a instância ligada), **armazenamento** (GB/mês, tipo e IOPS), **backup** além do tamanho do banco, **transferência de dados** e o motor/licença (Oracle e SQL Server podem ter licença inclusa).
- **Multi-AZ** custa mais (cerca de o dobro da instância, por ter a standby).
- **Instâncias Reservadas** do RDS (1 ou 3 anos) dão desconto sobre o On-Demand; ótimo para banco constante.

## Segurança e responsabilidade compartilhada
| AWS | Cliente |
|---|---|
| Hardware, SO do servidor e **patches do SO**, instalação e patches do motor, backups automáticos, failover Multi-AZ | **Grupos de segurança** (rede), **usuários e permissões do banco**, **otimizar consultas e esquema**, criptografia (ativar), tamanho da instância, rede/VPC |

## O que o professor falou
- 🎓 **Aula 1**: RDS é o banco "core" (junto com EC2 e S3). **"O R é de relacional"**, totalmente gerenciado. Dá para montar banco no EC2, mas **você** tem mais responsabilidade (patches, SO). RDS é **PaaS**; banco no EC2 é **IaaS**. Opções do RDS: **single-AZ, multi-AZ e multi-AZ cluster**. Com banco no EC2 você atualiza SO e banco; no RDS você só configura (single/multi-AZ, usuário, senha, backup).

## Como a prova cobra
- Failover automático para outra AZ → **implantação Multi-AZ**.
- Quem aplica patch no SO do servidor do RDS → **a AWS**. Cliente: **usuários do banco, permissões, grupos de segurança, otimização de consultas e esquema**.
- "Tarefas que o RDS automatiza" → **provisionamento, backups e patches** do software do banco.
- Relacional sem gerenciar hardware, resiliência e replicação → **RDS for MySQL**. Pegadinha: Multi-AZ ≠ leitura.

## Para explicar em voz alta (30 a 60 segundos)
"O RDS é um banco de dados relacional que a AWS gerencia para mim: escolho o motor, como MySQL, PostgreSQL, SQL Server ou Oracle, e ela cuida de servidor, patch e backup. Para alta disponibilidade ligo o Multi-AZ, que mantém uma cópia em outra zona e faz failover sozinho. Para ler mais rápido uso réplicas de leitura. O que continua comigo é configurar usuários, segurança de rede e otimizar as consultas."

## Teste-se
**P:** O que o Multi-AZ do RDS entrega?
**R:** Alta disponibilidade: cópia síncrona em outra AZ com failover automático (não melhora leitura).

**P:** Para escalar leituras, o que usar?
**R:** Réplicas de leitura.

**P:** Quem aplica patches no SO do servidor do RDS?
**R:** A AWS.

**P:** Por quanto tempo os backups automáticos podem ser retidos?
**R:** De 1 a 35 dias, com recuperação em ponto no tempo.

**P:** Quando preferir EC2 em vez de RDS?
**R:** Quando for preciso acesso ao sistema operacional ou a um recurso que o RDS não oferece, aceitando mais trabalho.

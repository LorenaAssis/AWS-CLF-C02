# AWS Backup

> Domínio 3 · Tarefa 3.6 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 7 questões do banco
> Busca: AWS Backup, plano de backup, backup centralizado, política de backup, cofre de backup, Backup Vault, Vault Lock

## Em uma frase
O AWS Backup é o serviço **totalmente gerenciado e centralizado** que automatiza e controla **backups de vários serviços da AWS** (e de cargas híbridas) por meio de **políticas**.

## Explicando como se fosse para um amigo
Sem o AWS Backup, cada serviço tem seu jeito de fazer backup: snapshot do EBS aqui, backup do RDS ali, outro do DynamoDB, cada um com seu agendamento. É como ter cinco "chaves de segurança" diferentes na casa. O AWS Backup é o **painel único de segurança**: você escreve uma regra ("todo dia às 2h, guarde por 35 dias, copie para outra Região") e ela vale para tudo que tiver a etiqueta certa, com um relatório de que tudo foi feito.

O problema que resolve: **proteção de dados padronizada, sem scripts**, e prova de conformidade para auditoria.

## Como funciona
- **Plano de backup (backup plan)**: define **quando** (agendamento), **por quanto tempo** guardar (retenção), **ciclo de vida** (mover para armazenamento frio) e **para onde** copiar (outra Região ou conta).
- **Atribuição de recursos**: por **tags** ou por ID, para incluir automaticamente os recursos.
- **Cofre de backup (backup vault)**: onde ficam os backups, **criptografados** com KMS. O **Vault Lock** deixa os backups **imutáveis (WORM)**.
- Serviços protegidos (exemplos): **Amazon EC2/EBS, S3, RDS, Aurora, DynamoDB, EFS, FSx, Storage Gateway (Volume)**, DocumentDB, Neptune e outros; também **VMware** on-premises.
- **Cópia entre Regiões e entre contas** (com AWS Organizations) para proteção contra desastre e erro de conta.
- **Restauração** com um clique para o ponto no tempo.
- **Backup Audit Manager** e relatórios para **conformidade**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "**centralizar e automatizar** backups de vários serviços (EBS, RDS, DynamoDB, EFS)" | AWS Backup |
| "política central de proteção de dados em computação, armazenamento e banco de dados" | AWS Backup |
| "backup totalmente gerenciado, híbrido" | AWS Backup |
| "retenção, agendamento, cofre", "conformidade de backup" | AWS Backup |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| **Snapshot do EBS / backup automático do RDS** | Recurso **próprio de cada serviço**. O AWS Backup **orquestra todos** em um lugar. |
| **AWS Elastic Disaster Recovery** | **Replica servidores continuamente** para recuperação rápida em desastre; não é backup em pontos no tempo. |
| **S3 Versionamento / Replicação** | Proteção dentro do S3. |
| **AWS Storage Gateway** | Ponte para backup em fita ou local; o AWS Backup é a política de proteção da nuvem. |
| **AWS Application Migration Service** | Migra servidores; não faz backup. |

## Preço e custo
- Sem taxa pelo serviço em si: paga-se o **armazenamento dos backups** (GB por mês, varia por tipo de recurso e se está em armazenamento frio), **restaurações** (algumas cobram), **transferência entre Regiões** e recursos opcionais de auditoria.
- Reter menos tempo e usar armazenamento frio reduz o custo.

## Segurança e responsabilidade compartilhada
- **AWS**: a execução do serviço, a durabilidade do cofre.
- **Cliente**: **definir os planos, a retenção e as cópias**, controlar quem acessa o cofre (IAM), ativar Vault Lock e testar restaurações. Ter backup é do cliente, não "automático".

## Como a prova cobra
- Centralizar e automatizar backups de EBS, RDS, DynamoDB e EFS por **políticas** → **AWS Backup**. Distrator: Elastic Disaster Recovery (replica servidores).
- Política central de proteção de dados em computação, armazenamento e banco de dados → **AWS Backup**.
- Serviço totalmente gerenciado que automatiza proteção de dados em serviços AWS e cargas **híbridas** → **AWS Backup**.
- Replicar continuamente servidores on-premises para recuperação rápida → **Elastic Disaster Recovery**, não AWS Backup.

## Para explicar em voz alta (30 a 60 segundos)
"O AWS Backup é o painel único de backups da AWS. Em vez de configurar snapshot no EBS, backup no RDS e outro no DynamoDB, eu crio um plano com agendamento e retenção, aplico por tags, e ele faz o backup de todos os serviços, pode copiar para outra Região e guarda tudo em um cofre criptografado. É diferente do Elastic Disaster Recovery, que replica servidores continuamente para recuperação rápida."

## Teste-se
**P:** Qual serviço centraliza backups de EBS, RDS, DynamoDB e EFS por política?
**R:** AWS Backup.

**P:** O que um plano de backup define?
**R:** Agendamento, retenção, ciclo de vida e cópias para outra Região ou conta.

**P:** Como o AWS Backup escolhe quais recursos proteger?
**R:** Por tags ou por seleção direta de recursos.

**P:** AWS Backup x Elastic Disaster Recovery?
**R:** Backup guarda pontos no tempo; Elastic Disaster Recovery replica servidores continuamente para failover rápido.

**P:** O que o Vault Lock faz?
**R:** Torna os backups imutáveis (WORM), impedindo exclusão e alteração.

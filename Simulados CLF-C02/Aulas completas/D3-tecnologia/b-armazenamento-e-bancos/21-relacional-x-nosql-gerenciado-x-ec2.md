# Banco relacional x NoSQL e banco gerenciado x autogerenciado no EC2

> Domínio 3 · Tarefa 3.4 (também 2.1) · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 14 questões do banco
> Busca: relacional, NoSQL, não relacional, SQL, chave-valor, banco gerenciado, banco no EC2, responsabilidade compartilhada, IaaS, PaaS

## Em uma frase
**Relacional** guarda dados em tabelas ligadas por regras (SQL); **NoSQL** guarda em formatos flexíveis para escalar muito; e um banco **gerenciado** (RDS) tira da sua mão o trabalho que um banco **no EC2** deixa com você.

## Explicando como se fosse para um amigo
**Relacional x NoSQL**: o relacional é uma **planilha organizada com abas que se conversam** (clientes, pedidos, produtos) e regras rígidas: ótima quando os dados se relacionam e precisam ser consistentes (um banco, um pedido). O NoSQL é um **conjunto de fichas soltas e flexíveis**: cada ficha pode ter campos diferentes, e é espetacular para buscar rápido por um identificador em volume gigante.

**Gerenciado x EC2**: montar o banco no EC2 é **construir a cozinha**; o RDS é **pedir comida pronta**. No primeiro você é responsável por tudo; no segundo, só por escolher o prato e o tempero.

## Como funciona
**Relacional (SQL)**
- Tabelas, linhas, colunas, **chaves e junções (JOIN)**, **esquema fixo** e transações **ACID** (consistência).
- Escala principalmente **para cima** (instância maior) e, para leitura, com réplicas.
- AWS: **RDS, Aurora, Redshift** (relacional para análise).

**NoSQL (não relacional)**
- Esquema **flexível**, sem JOIN. Tipos: **chave-valor** (DynamoDB), **documento** (DocumentDB), **grafo** (Neptune), **colunas largas** (Keyspaces), **série temporal** (Timestream), **em memória** (ElastiCache).
- Escala **para os lados** (horizontal) com facilidade, latência baixa e previsível.

| | Relacional | NoSQL |
|---|---|---|
| Estrutura | Tabelas com esquema fixo | Flexível (chave-valor, documento, grafo...) |
| Consulta | SQL, junções complexas | Por chave / modelo específico |
| Escala | Vertical (+ réplicas de leitura) | Horizontal, quase ilimitada |
| Quando usar | Dados relacionados, transações, relatórios | Volume e velocidade enormes, dado flexível |
| AWS | RDS, Aurora, Redshift | DynamoDB, DocumentDB, Neptune, ElastiCache... |

**Gerenciado (RDS/Aurora/DynamoDB) x autogerenciado (banco no EC2)**
| | **Banco no EC2** (IaaS) | **RDS / Aurora / DynamoDB** (gerenciado) |
|---|---|---|
| SO e patches do SO | **Você** | AWS |
| Instalar e atualizar o banco | **Você** | AWS |
| Backups, replicação, failover | **Você monta** | **Automático** (opções Multi-AZ, backup) |
| Acesso ao SO | **Sim** | Não (no RDS padrão) |
| Esquema, consultas, usuários, segurança de rede | Você | **Você** |
| Quando faz sentido | Precisa de **controle total**, versão/recurso não suportado | Quase sempre: **reduzir trabalho operacional** |

- A **AWS sempre** cuida do hardware e da infraestrutura física (inclusive com banco no EC2). Muda quanto **do software** cabe a você.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "SQL", "tabelas relacionadas", "transações" | Relacional (RDS/Aurora) |
| "NoSQL", "chave-valor", "milissegundos em qualquer escala" | DynamoDB |
| "reduzir **trabalho operacional**", "patches e backups automáticos" | Banco **gerenciado** |
| "**acesso ao SO**" ou "controle total do banco" | Banco **no EC2** |
| "executar NoSQL em instâncias EC2. Qual tarefa é da AWS?" | Patches da **infraestrutura física**, nada de SO ou banco |

## Não confunda com
| Pegadinha | Por quê |
|---|---|
| "Banco no EC2 é PaaS" | Não: **IaaS**. RDS é **PaaS**. |
| "Gerenciado = AWS cuida de tudo" | Não: esquema, consultas, usuários, grupos de segurança e criptografia continuam do cliente. |
| "NoSQL = sem estrutura nenhuma" | Tem estrutura flexível; chave primária é obrigatória no DynamoDB. |
| "Multi-AZ melhora leitura" | Não: é disponibilidade (veja RDS). |

## Preço e custo
- **No EC2**: paga-se instância, EBS e backups; mais o **custo de pessoas** para administrar (patches, DBA). Licenças por sua conta (ou a mais).
- **Gerenciado**: custo da instância/capacidade um pouco maior, compensado por **menos operação**. O custo total (TCO) costuma ser menor.
- O **DynamoDB sob demanda** cobra por requisição.

## Segurança e responsabilidade compartilhada
Em **qualquer** opção: AWS = hardware e instalações físicas. No **EC2**: cliente = SO, banco, patches, firewall do SO, backup, replicação. No **RDS**: AWS = SO e patches do motor, backup automatizado e failover; cliente = **usuários e permissões do banco, security groups, otimização, criptografia a ativar**. No **DynamoDB**: cliente = **IAM e classificação dos dados**.

## O que o professor falou
- 🎓 **Aula 1**: **banco no EC2 = você atualiza patches do SO e do banco; banco no RDS = a AWS faz, você só configura** (single/multi-AZ, usuário, senha, backup). **Banco no EC2 é IaaS; RDS é PaaS.** "O R é de relacional"; DynamoDB é **chave e valor**. Para "usar RDS não gerenciado" ele citou montar no EC2: você terá **mais responsabilidade**. A análise dele: "todos os bancos são IaaS? Não: banco no EC2 sim; RDS é PaaS."

## Como a prova cobra
- Rodar **NoSQL em EC2**, quem faz o quê → **AWS: corrigir a infraestrutura física**; cliente: o resto.
- "Quem aplica patches no SO do servidor do RDS?" → **a AWS**.
- "Responsabilidade do cliente no RDS" → **usuários, permissões, grupos de segurança, otimização de consultas e esquema**.
- "Banco NoSQL que escala a capacidade sozinho" → **DynamoDB**.

## Para explicar em voz alta (30 a 60 segundos)
"Banco relacional guarda dados em tabelas ligadas e uso SQL, bom para pedidos e transações; é RDS ou Aurora. NoSQL guarda em formatos flexíveis, como chave-valor no DynamoDB, e escala muito. Quanto à gestão, se eu monto o banco numa EC2, eu cuido de tudo: SO, patch, backup, failover. No RDS, a AWS cuida disso e eu só configuro, e cuido de usuários, segurança e consultas. Por isso o RDS reduz muito o trabalho operacional."

## Teste-se
**P:** Cite dois bancos relacionais e dois NoSQL da AWS.
**R:** Relacionais: RDS e Aurora. NoSQL: DynamoDB e DocumentDB (ou Neptune).

**P:** Banco instalado no EC2 é IaaS, PaaS ou SaaS?
**R:** IaaS (o RDS é PaaS).

**P:** Em um banco no EC2, quem aplica os patches do SO?
**R:** O cliente.

**P:** Quando escolher banco no EC2 em vez de RDS?
**R:** Quando se precisa de acesso ao SO ou de controle total, aceitando mais trabalho.

**P:** Mesmo com RDS, o que ainda é do cliente?
**R:** Usuários e permissões do banco, grupos de segurança, otimização de consultas e esquema.

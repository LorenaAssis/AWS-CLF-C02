# Amazon DynamoDB (DAX e tabelas globais)

> Domínio 3 · Tarefa 3.4 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 44 questões do banco
> Busca: Amazon DynamoDB, DynamoDB Accelerator, DAX, tabelas globais, Global Tables, NoSQL, chave-valor, key-value

## Em uma frase
O Amazon DynamoDB é um banco **NoSQL chave-valor (e documentos)**, **serverless** e totalmente gerenciado, com latência de **poucos milissegundos em qualquer escala**.

## Explicando como se fosse para um amigo
Pense em um **fichário gigante com gavetas etiquetadas**. Você diz "quero a gaveta do cliente 8472" e recebe a ficha na hora, mesmo que o fichário tenha bilhões de gavetas. Não existe "juntar duas tabelas" como no SQL: cada consulta é pelo identificador, rápida e previsível.

O problema que resolve: aplicações com **milhões de usuários** (carrinho de compras, sessão de login, placar de jogo, IoT) que precisam de **velocidade constante** sem administrar servidor, sem planejar capacidade e sem cair por pico.

## Como funciona
- **NoSQL**: sem esquema fixo (além da chave). Itens com **atributos** diferentes na mesma tabela.
- **Chave primária**: chave de partição (e opcionalmente de classificação). É por ela que se busca rápido.
- **Serverless e totalmente gerenciado**: sem servidores, patches ou instâncias. Replica dados em **3 AZs** da Região.
- **Modos de capacidade**: **sob demanda** (paga por requisição, escala sozinho) ou **provisionado** (define leituras/gravações por segundo, com Auto Scaling).
- **Latência de milissegundos** (um dígito) em qualquer escala.
- **DynamoDB Accelerator (DAX)**: **cache em memória** totalmente gerenciado, na frente do DynamoDB, que baixa a latência de leitura de milissegundos para **microssegundos**, sem mudar o código da aplicação.
- **Tabelas globais (Global Tables)**: replicação **multi-Região e multimestre**: leitura e escrita em várias Regiões, com baixa latência local e resiliência a falha regional.
- **Backups**: sob demanda e **recuperação em ponto no tempo (PITR)**; **TTL** apaga itens expirados automaticamente; **DynamoDB Streams** registra mudanças.
- Segurança: criptografia em repouso (padrão) e controle por **IAM**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "**NoSQL** totalmente gerenciado, latência de poucos milissegundos em qualquer escala" | DynamoDB |
| "**chave-valor**", "carrinho de compras", "sessão", "placar" | DynamoDB |
| "escala automaticamente a capacidade de throughput" | DynamoDB |
| "banco não relacional sem gerenciar hardware nem software" | DynamoDB |
| "cache para o DynamoDB", "microssegundos" para leitura do DynamoDB | DAX |
| "replicar a tabela em várias Regiões, ativo-ativo" | Tabelas globais |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| **Amazon RDS / Aurora** | **Relacionais** (SQL, junções). DynamoDB é NoSQL. |
| **Amazon DocumentDB** | Documentos compatíveis com **MongoDB**. DynamoDB é nativo da AWS, chave-valor. |
| **Amazon ElastiCache** | Cache de propósito geral na frente de qualquer banco. **DAX** é cache **só do DynamoDB**. |
| **Amazon Redshift** | Análise de grandes volumes; DynamoDB é para acessos pontuais rápidos. |
| **Amazon S3** | Arquivos/objetos. DynamoDB: registros pequenos (itens até 400 KB). |

## Preço e custo
- **Sob demanda**: paga **por leitura e escrita** feitas. **Provisionado**: paga pela capacidade reservada (e desconto com capacidade reservada).
- Mais: **armazenamento** (GB/mês), backups, tabelas globais (gravação replicada em cada Região), DAX (por hora dos nós) e transferência de dados.
- Sem pagar por servidor parado; ótimo para carga variável.

## Segurança e responsabilidade compartilhada
- **AWS**: servidores, SO, patches, replicação entre AZs, disponibilidade, hardware.
- **Cliente**: **controlar o acesso às tabelas com IAM**, classificar os dados, escolher criptografia (chaves KMS), definir backups e a modelagem. ⚠️ Cai muito: "acesso às tabelas do DynamoDB" é do cliente.

## O que o professor falou
- 🎓 **Aula 1**: DynamoDB é **NoSQL, chave e valor**. "Qual é o banco chave e valor? DynamoDB." Citado entre os bancos da categoria de alta probabilidade (RDS, DynamoDB, Aurora). Não falou de DAX nem de tabelas globais; esses detalhes são complemento.

## Como a prova cobra
- NoSQL totalmente gerenciado, poucos milissegundos em qualquer escala → **DynamoDB** (distratores: RDS, Redshift, Neptune).
- Migrar banco NoSQL, totalmente gerenciado, dimensiona **sozinho** a capacidade → **DynamoDB** (distratores: Aurora, Redshift, RDS).
- Responsabilidade do cliente no DynamoDB → **acesso às tabelas (IAM) e classificação dos dados**.
- Backup centralizado de EBS, RDS, **DynamoDB** e EFS → AWS Backup.

## Para explicar em voz alta (30 a 60 segundos)
"O DynamoDB é o banco NoSQL da AWS, de chave e valor, totalmente gerenciado e serverless. Eu busco um item pela chave e ele responde em poucos milissegundos, não importa se tenho mil ou um bilhão de itens. Escala sozinho e a AWS cuida de tudo na infraestrutura; eu cuido do acesso por IAM. Para ficar ainda mais rápido, coloco o DAX, um cache em memória, e para usar em várias Regiões, as tabelas globais."

## Teste-se
**P:** DynamoDB é relacional ou NoSQL?
**R:** NoSQL, chave-valor (e documentos).

**P:** O que é o DAX?
**R:** Cache em memória gerenciado para o DynamoDB, que reduz a latência de leitura a microssegundos.

**P:** Para que servem as tabelas globais?
**R:** Replicar a tabela em várias Regiões, com leitura e escrita locais e resiliência regional.

**P:** Preciso provisionar servidores para o DynamoDB?
**R:** Não, é serverless e totalmente gerenciado.

**P:** Quem controla o acesso às tabelas?
**R:** O cliente, via IAM.

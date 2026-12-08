# Amazon Neptune, DocumentDB, Keyspaces, Timestream e QLDB: quando cada um

> Domínio 3 · Tarefa 3.4 · Prioridade: ⭐⭐ (cai bastante: Neptune e DocumentDB; os outros são eventuais) · Aparece em 20 questões do banco
> Busca: Amazon Neptune, grafo, Amazon DocumentDB, MongoDB, Amazon Keyspaces, Cassandra, Amazon Timestream, série temporal, Amazon QLDB, livro-razão

## Em uma frase
São bancos **especializados**: cada um é a melhor ferramenta para um **formato de dado** (grafo, documento, colunas largas, série temporal, livro-razão imutável).

## Explicando como se fosse para um amigo
Uma casa tem ferramentas diferentes: martelo, chave de fenda, serra. Dá para bater prego com a chave de fenda, mas é ruim. Bancos especializados são assim: usar o banco **certo para o formato do dado** é mais rápido e simples do que forçar tudo dentro de tabelas SQL.

## Como funciona
| Serviço | Tipo de dado | Característica | Exemplo clássico |
|---|---|---|---|
| **Amazon Neptune** | **Grafo** (nós e relações) | Totalmente gerenciado; consultas em Gremlin, SPARQL e openCypher; **relacionamentos** em milissegundos | Rede social, **detecção de fraude**, recomendação, grafo de conhecimento |
| **Amazon DocumentDB (compatível com MongoDB)** | **Documentos JSON** | Compatível com as APIs do **MongoDB**; armazenamento distribuído em 3 AZs | Migrar app MongoDB, catálogos, perfis de usuário |
| **Amazon Keyspaces (para Apache Cassandra)** | Colunas largas | **Serverless**, compatível com **Cassandra** (CQL) | Migrar app Cassandra, dados de IoT em grande escala |
| **Amazon Timestream** | **Série temporal** | Serverless, feito para dados **indexados por tempo**; armazenamento em memória e em camada fria | Métricas de IoT, telemetria, DevOps, **trilhões de eventos por dia** |
| **Amazon QLDB** | **Livro-razão (ledger)** | Registro **imutável e verificável criptograficamente**, histórico completo de mudanças | Cadeia de suprimentos, registros financeiros, cadeia de custódia |

- ⚠️ **QLDB**: o QLDB **foi encerrado em 31/07/2025** (lista oficial de serviços desativados da AWS). Para exame, saiba o conceito "livro-razão imutável". Para casos novos, a AWS recomenda Aurora PostgreSQL.
- **Timestream**: a AWS reorganizou o serviço (Timestream for LiveAnalytics, fechado para novos clientes desde 20/06/2025, e Timestream for InfluxDB, que a AWS indica para cargas novas de série temporal).
- O guia de estudos marca **Timestream, Keyspaces, MemoryDB e QLDB como fora do escopo**; mesmo assim o **Timestream aparece** em uma questão do banco, e o professor o citou. Saiba o essencial.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "**relacionamentos** complexos entre milhões de usuários", "grafo", "**fraude**", "rede social" | Neptune |
| "consulta de **gráfico**" para padrões | Neptune |
| "**MongoDB**", "banco de **documentos**", "compatibilidade com o código existente" | DocumentDB |
| "**Cassandra**" | Keyspaces |
| "**série temporal**", "trilhões de eventos por dia", "IoT/telemetria" | Timestream |
| "registro **imutável**, verificável, histórico completo" | QLDB |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| **Neptune** x **DocumentDB** | Relações entre itens (grafo) x documentos JSON independentes. |
| **DocumentDB** x **DynamoDB** | MongoDB-compatível, consulta rica em documentos x chave-valor nativo AWS, escala sem servidor. |
| **Timestream** x **Redshift** | Dados por tempo, ingestão contínua x warehouse analítico geral. |
| **QLDB** x **Blockchain** | QLDB é um **registro central e imutável**; blockchain é descentralizado (Amazon Managed Blockchain). |
| **Keyspaces** x **DynamoDB** | API Cassandra x API do DynamoDB. |

## Preço e custo
- **Neptune e DocumentDB**: por **hora da instância**, armazenamento (GB), I/O e backups (há versões serverless).
- **Keyspaces e Timestream**: **serverless**, paga-se por **leituras, escritas e armazenamento** (Timestream: por dados gravados, consultados e armazenados).
- QLDB: por requisições e armazenamento.
- Em todos, não há servidor para manter.

## Segurança e responsabilidade compartilhada
Todos são **totalmente gerenciados**: a AWS cuida do hardware, patches e disponibilidade. O cliente cuida de **acesso (IAM, usuários do banco), grupos de segurança, criptografia e modelagem dos dados**.

## O que o professor falou
- 🎓 **Aula 1**: citou **DocumentDB** e **Timestream** (junto de Redshift) como outros bancos que "**podem cair**", mas fora do foco principal (RDS, DynamoDB, Aurora).

## Como a prova cobra
- Rede social com relacionamentos entre milhões de usuários → **Neptune** (distratores: DocumentDB, RDS, Redshift).
- Consulta de gráfico para **fraude** com nomes, endereços e transações → **Neptune** (aparece em 2 simulados; distratores: DynamoDB, Timestream, DocumentDB).
- Migrar app que usa **MongoDB** para banco de documentos mantendo o código → **DocumentDB**.
- Banco de **série temporal** com trilhões de eventos/dia → **Timestream** (distratores: Neptune, DocumentDB, Forecast).

## Para explicar em voz alta (30 a 60 segundos)
"Quando o dado tem um formato específico, existe um banco para ele. Se o importante são as relações entre as coisas, como amigos ou fraude, é o Neptune, de grafo. Se é documento JSON e o app usa MongoDB, é o DocumentDB. Para Cassandra, o Keyspaces. Para dados que chegam com carimbo de tempo, como sensores, o Timestream. E para um livro-razão imutável, o QLDB, embora ele já tenha sido encerrado em 2025."

## Teste-se
**P:** Qual banco para redes sociais e detecção de fraude por relacionamentos?
**R:** Amazon Neptune (grafo).

**P:** Qual banco é compatível com o MongoDB?
**R:** Amazon DocumentDB.

**P:** E com o Cassandra?
**R:** Amazon Keyspaces.

**P:** Qual banco para dados de série temporal?
**R:** Amazon Timestream.

**P:** O que o QLDB entrega?
**R:** Um livro-razão imutável e verificável, com histórico completo de alterações.

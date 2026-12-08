# Amazon ElastiCache (Redis, Memcached) e Amazon MemoryDB

> Domínio 3 · Tarefa 3.4 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 13 questões do banco
> Busca: Amazon ElastiCache, Redis, Memcached, Valkey, cache em memória, MemoryDB, in-memory, microssegundos

## Em uma frase
O Amazon ElastiCache é um **cache em memória** gerenciado (Redis ou Memcached) que guarda dados muito acessados na RAM, respondendo em **microssegundos** e aliviando o banco.

## Explicando como se fosse para um amigo
Imagine um garçom que, a cada pedido de água, vai até a cozinha lá no fundo. Fica lento e a cozinha vive atolada. Agora o garçom deixa **uma jarra de água sobre o balcão**: quem pede água é atendido na hora e a cozinha só cuida dos pratos de verdade. O ElastiCache é essa jarra: guarda **na memória** (que é muito mais rápida que o disco) as respostas que se repetem.

O problema que resolve: **leituras repetidas** (manchetes, perfis, sessões, placares) sobrecarregando o banco e deixando a aplicação lenta.

## Como funciona
- Dados guardados em **memória (RAM)**: latência de **microssegundos**.
- Dois motores:

| | **Redis (e Valkey)** | **Memcached** |
|---|---|---|
| Estruturas de dados | Ricas (listas, conjuntos, rankings) | Simples (chave-valor) |
| Persistência e backup | **Sim** | Não |
| Replicação e Multi-AZ com failover | **Sim** | Não |
| Multithread / escalar horizontalmente | Cluster | **Muito simples**, várias threads |
| Uso típico | Sessões, **placares de jogos**, filas, pub/sub | Cache simples e rápido de objetos |

- Padrão de uso: a aplicação **consulta o cache primeiro**; se não achar, consulta o banco e guarda no cache para a próxima vez (cache-aside).
- Totalmente gerenciado: instala, aplica patch, monitora, substitui nós com falha.
- Fica em uma **VPC**; acesso por grupos de segurança.
- **Amazon MemoryDB**: banco **compatível com Redis**, **durável** e em memória (grava em um log multi-AZ). Serve **como banco principal**, não só cache. (Fora do escopo da prova atual segundo o guia de estudos; saiba só que existe.)
- **ElastiCache Serverless** existe: escala sozinho sem escolher nós.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "**cache em memória**", "reduzir a carga no banco", "leituras repetidas" | ElastiCache |
| "**Redis**" ou "**Memcached**" gerenciado | ElastiCache |
| "**microssegundos**", "sessões de usuários", "placar de jogo em memória" | ElastiCache (Redis) |
| "banco **durável** em memória compatível com Redis" | MemoryDB |
| "cache do DynamoDB" | DAX (e não ElastiCache) |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| **CloudFront** | Cache de **conteúdo na borda** (imagens, vídeo, páginas). ElastiCache: cache de **dados do banco**, perto da aplicação. |
| **DAX** | Cache especializado **só para DynamoDB**. |
| **RDS / Aurora / DynamoDB** | Bancos duráveis, com latência maior que a RAM. ElastiCache é camada de **aceleração**. |
| **MemoryDB** | Em memória **e durável**, usado como banco. ElastiCache, em regra, é cache. |

## Preço e custo
- Paga-se **por hora dos nós** (tipo de instância) no modo padrão, ou por **dados armazenados e processamento** no Serverless. Nós reservados dão desconto.
- Mais: backups além do limite e transferência de dados. Cache bem usado **reduz o custo do banco** por tirar leituras dele.

## Segurança e responsabilidade compartilhada
- **AWS**: hardware, SO, patches, instalação do motor, substituição de nós.
- **Cliente**: grupos de segurança, criptografia (em repouso e em trânsito), autenticação (AUTH/IAM), **tamanho e estratégia de cache** (TTL, o que cachear).

## Como a prova cobra
- Jogo que guarda **sessões e placares em memória, microssegundos, Redis** → **ElastiCache** (distratores: DynamoDB, Aurora, DocumentDB).
- Reduzir a latência de **leituras repetidas** em banco relacional guardando em memória → **ElastiCache** (distratores: RDS, Redshift).
- Em outro simulado, o Redis aparece como pista junto com bancos duráveis (Aurora, DocumentDB): são mais lentos, a pista "memória" decide.
- ⚠️ Pegadinha: aliviar leitura de um banco é cache; **réplica de leitura** é a outra resposta possível quando a pergunta fala só de "escalar leituras" sem citar memória.

## Para explicar em voz alta (30 a 60 segundos)
"O ElastiCache é um cache em memória. Em vez de a aplicação consultar o banco toda vez para a mesma coisa, ela guarda a resposta na RAM e entrega em microssegundos, e o banco respira. Tem dois motores: Redis, mais completo, com persistência e replicação, e Memcached, mais simples. É diferente do CloudFront, que faz cache de conteúdo na borda, e do DAX, que é cache só do DynamoDB."

## Teste-se
**P:** Quais os dois motores do ElastiCache?
**R:** Redis (e Valkey) e Memcached.

**P:** Qual a latência típica do ElastiCache?
**R:** Microssegundos, por usar memória.

**P:** ElastiCache x CloudFront?
**R:** ElastiCache faz cache de dados do banco para a aplicação; CloudFront faz cache de conteúdo na borda perto do usuário.

**P:** Qual o cache específico do DynamoDB?
**R:** DAX (DynamoDB Accelerator).

**P:** Qual motor tem persistência e replicação: Redis ou Memcached?
**R:** Redis.

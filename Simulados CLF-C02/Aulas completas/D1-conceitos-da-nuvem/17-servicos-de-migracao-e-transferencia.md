# Serviços de migração e transferência: Migration Hub, Application Discovery Service, MGN, DMS, DataSync, Snow Family, Migration Evaluator e Transfer Family

> Domínio 1 · Tarefa 1.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 54 questões do banco (nos termos combinados; DMS em 16, MGN em 13, Snow em 25, Migration Hub/Discovery em 11, Migration Evaluator em 10, Transfer Family em 2)
> Busca: Migration Hub, Application Discovery Service, Application Migration Service, MGN, Database Migration Service, DMS, Schema Conversion Tool, SCT, DataSync, Snowball, Snow Family, Snowmobile, Migration Evaluator, Transfer Family

## Em uma frase
Cada serviço resolve uma etapa da mudança: **descobrir** o que existe, **estimar** o custo, **acompanhar** o progresso, **mover servidores, bancos e arquivos** e, quando a rede não dá conta, **transportar dados em caixas físicas**.

## Explicando como se fosse para um amigo
Uma mudança de casa com equipe:
- **Application Discovery Service:** quem faz o inventário do que existe na casa antiga.
- **Migration Evaluator:** quem calcula quanto vai custar a casa nova.
- **Migration Hub:** o quadro de avisos onde se vê o andamento de tudo.
- **Application Migration Service (MGN):** a empresa que embala os móveis (servidores) como estão.
- **Database Migration Service (DMS):** o serviço que leva a geladeira cheia sem derreter nada (banco funcionando).
- **DataSync e Transfer Family:** a esteira que leva as caixas de arquivos pela rede.
- **Snow Family:** o caminhão que busca as caixas quando a estrada (internet) é lenta.

## Como funciona
- **AWS Migration Hub:** **único lugar** para **acompanhar o progresso** de migrações de várias aplicações e ferramentas. Não migra nada. (Desde 7 de novembro de 2025 o Migration Hub não aceita novos clientes; a AWS indica o AWS Transform como substituto. A prova clássica ainda cobra o Migration Hub.)
- **AWS Application Discovery Service:** coleta dados de **servidores locais** (nome do host, IP, MAC, configuração, uso, dependências) para planejar a migração. Agentless ou com agente.
- **AWS Migration Evaluator** (antigo TSO Logic): faz uma **avaliação personalizada** do ambiente local e projeta custos na AWS, base do **business case**.
- **AWS Application Migration Service (MGN):** **replica servidores** (físicos, virtuais, outras nuvens) para a AWS e converte para EC2 (**rehost, lift and shift**), com replicação contínua e corte rápido. Sucede o CloudEndure Migration.
- **AWS Database Migration Service (AWS DMS):** migra **bancos de dados** com **tempo de inatividade mínimo**, mantendo a origem operando. Suporta migração homogênea (mesmo motor) e heterogênea (motores diferentes), com replicação contínua (CDC). Para trocar o motor (Oracle para PostgreSQL), usa-se a **AWS Schema Conversion Tool (SCT)** para converter o schema e o código; o **DMS move os dados**.
- **AWS DataSync:** transferência **online** e automatizada de grandes volumes de arquivos entre local e AWS (S3, EFS, FSx), de forma rápida e agendável. Detalhes de armazenamento no Domínio 3.
- **AWS Snow Family:** dispositivos **físicos** para mover muitos dados quando a rede é lenta, cara ou inexistente, e também computação na borda. **Snowcone** (pequeno, até alguns TB), **Snowball Edge** (dezenas de TB a petabytes em vários aparelhos), **Snowmobile** (caminhão para exabytes). (Hoje: o Snowmobile foi encerrado em março de 2024 e o Snowcone foi descontinuado em novembro de 2024; o Snowball Edge não está mais disponível para novos clientes desde novembro de 2025. A prova clássica ainda cobra a Snow Family inteira.)
- **AWS Transfer Family:** transfere arquivos para S3 ou EFS usando protocolos **SFTP, FTPS, FTP e AS2**, como um servidor de transferência gerenciado.
- **Relacionados:** AWS Storage Gateway (híbrido, acesso local com cache), AWS Elastic Disaster Recovery (replica servidores para recuperação de desastre) e AWS Direct Connect (link dedicado). Veja também: tópico 02.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "acompanhar o progresso das migrações em um único local" | AWS Migration Hub |
| "coletar nome do host, IP, MAC, configuração e uso do data center" | Application Discovery Service |
| "business case, custos projetados na AWS a partir do consumo atual" | Migration Evaluator |
| "replicar servidores para EC2, lift and shift" | Application Migration Service (MGN) |
| "migrar banco com mínimo de parada, origem em operação" | AWS DMS |
| "Oracle para Aurora PostgreSQL, converter esquema e código" | AWS SCT (com DMS) |
| "terabytes com internet lenta ou sem conectividade" | Snowball Edge / Snow Family |
| "petabytes ou 50 PB sem usar a internet" | Snowmobile |
| "transferência online automatizada de arquivos" | DataSync |
| "SFTP, FTPS, FTP para S3" | Transfer Family |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| MGN x DMS | MGN: **servidores** (rehost). DMS: **bancos de dados**. |
| DMS x SCT | DMS **move** os dados. SCT **converte** o schema quando o motor muda. |
| Migration Hub x Discovery x Evaluator | Hub **acompanha**; Discovery **inventaria** (técnico); Evaluator **estima custos** (financeiro). |
| DataSync x Snow Family | DataSync: pela **rede** (online). Snow: **físico**, para rede lenta ou ausente. |
| Snowball Edge x Snowmobile | Snowball: dezenas de TB a PB. Snowmobile: **exabytes**, caminhão. |
| Migration Evaluator x Pricing Calculator | Evaluator parte do **ambiente atual**. Pricing Calculator estima uma carga **nova**. |
| Transfer Family x DataSync | Transfer Family dá **protocolos de transferência** (SFTP) a clientes; DataSync move grandes volumes entre armazenamentos. |
| MGN x Elastic Disaster Recovery | MGN migra; Elastic Disaster Recovery replica continuamente para **recuperação**. |

## Preço e custo
Em geral, paga-se pelo uso: DMS cobra pela instância de replicação e armazenamento; DataSync por GB transferido; Snow por dispositivo e por dias de uso mais frete; Transfer Family por hora de endpoint ativo e GB; MGN (agora chamado AWS Transform MGN) é gratuito por servidor por 2.160 horas (90 dias) de replicação, mas os recursos de staging, teste e corte (EC2, EBS) são cobrados; Migration Hub e Application Discovery Service não tinham cobrança (a documentação de preços é antiga, e ambos não aceitam novos clientes desde 7/11/2025). Migration Evaluator tem avaliação sem custo.

## Segurança e responsabilidade compartilhada
Dados em trânsito são protegidos com criptografia (TLS) e os dispositivos Snow criptografam os dados em repouso. A AWS cuida da segurança dos serviços e dos aparelhos; o cliente define o que migrar, as chaves de criptografia (KMS), as permissões (IAM) e a conformidade dos dados.

## O que o professor falou
🎓 **Aula 1:** classificou Family Snow (Snowcone, Snowball, Snowmobile) entre os serviços de armazenamento a conhecer e disse que o Snowmobile foi descontinuado (correto: encerrado em 14 de março de 2024). Listou **DataSync, DMS e Migration Hub** como serviços que "já caíram" nas provas dele, além de Snowmobile, entre os "podem cair". **Aula 4:** a questão ao vivo de estimar TCO e custo mensal para migrar EC2 e armazenamento teve como resposta a Pricing Calculator.

## Como a prova cobra
- Dezenas de aplicações em migração, local central para acompanhar o progresso → **AWS Migration Hub**.
- Coletar nome do host, IP e MAC do local → **Application Discovery Service**.
- Business case a partir do consumo dos servidores on-premises → **Migration Evaluator**; distrator: Cost Explorer (custos já incorridos na AWS).
- Replicar servidores para EC2 (rehost) → **Application Migration Service**.
- Banco com mínimo de parada → **DMS**; Oracle para Aurora PostgreSQL, converter esquema → **SCT**.
- Dezenas de TB com internet lenta → **Snowball Edge**; petabytes sem usar internet → **Snowmobile**.
- Pegadinha: Migration Hub **não migra**: só acompanha.

## Para explicar em voz alta (30 a 60 segundos)
"Para migrar, cada serviço faz uma parte. O Application Discovery Service levanta o que tenho no data center, o Migration Evaluator estima quanto vai custar, o Migration Hub me mostra o progresso, o Application Migration Service leva os servidores como estão, e o DMS leva os bancos com pouca parada, com o SCT convertendo o schema se o motor muda. Para arquivos pela rede uso o DataSync, e se a internet é lenta uso a Snow Family, que são aparelhos físicos."

## Teste-se
**P:** Qual serviço acompanha o progresso de várias migrações? / **R:** AWS Migration Hub.
**P:** Qual serviço migra bancos com o mínimo de parada? / **R:** AWS DMS.
**P:** Quando o motor do banco muda, o que converte o schema? / **R:** AWS Schema Conversion Tool (SCT).
**P:** Que serviço faz lift and shift de servidores para EC2? / **R:** AWS Application Migration Service (MGN).
**P:** Terabytes e internet lenta: o que usar? / **R:** AWS Snow Family (Snowball Edge).

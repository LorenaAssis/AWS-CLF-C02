# AWS DataSync, AWS Transfer Family e como mover dados para a AWS (comparativo)

> Domínio 3 · Tarefa 3.6 (também 1.3) · Prioridade: ⭐⭐ (cai bastante) · Aparece em 16 questões do banco
> Busca: AWS DataSync, AWS Transfer Family, SFTP, mover dados, migração de dados, Direct Connect, Snowball, Storage Gateway

## Em uma frase
O **AWS DataSync** copia dados em **grande volume, pela rede, de forma agendada e rápida**; o **AWS Transfer Family** oferece servidores **SFTP/FTPS/FTP** gerenciados que gravam direto no S3 ou EFS.

## Explicando como se fosse para um amigo
Quatro jeitos de levar suas coisas para uma casa nova:
- **DataSync**: uma **transportadora profissional** que carrega o caminhão pelas estradas (internet ou Direct Connect), rápido e com conferência de tudo.
- **Transfer Family**: um **balcão de recebimento** onde seus parceiros entregam pacotes pelo método antigo que já usam (SFTP), e eles caem direto no depósito.
- **Snow**: o **caminhão que vai até a sua porta** buscar quando a estrada é ruim (offline).
- **Storage Gateway**: uma **ponte permanente** entre a casa velha e a nova.

## Como funciona
**AWS DataSync**
- Serviço **online** de transferência: de **NFS, SMB, HDFS, outros storages** (e outras nuvens) para **S3, EFS, FSx**, e entre serviços AWS.
- Um **agente** instalado no local lê os dados e envia por internet ou **Direct Connect**.
- **Agendamento**, verificação de integridade, preserva metadados e é até **10 vezes mais rápido** que ferramentas comuns (afirmação da AWS `(conferir: não achei o 10x na página atual do DataSync)`).
- Uso: **migração única** de arquivos, replicação periódica, arquivamento de dados frios, mover dados para análise.

**AWS Transfer Family**
- Servidores **SFTP, FTPS, FTP e AS2** **totalmente gerenciados**, ligados a **S3 ou EFS**. Sem servidor para manter.
- Uso: parceiros e clientes que já enviam arquivos por **SFTP** e a empresa quer parar de administrar servidor de FTP.

## Como mover dados para a AWS: escolha pelo cenário
| Cenário | Melhor opção |
|---|---|
| Volume grande, **rede boa**, copiar e manter sincronizado | **DataSync** |
| Parceiros enviam arquivos por **SFTP/FTP** | **Transfer Family** |
| Dezenas de TB a PB, **rede lenta ou inexistente** | **Snow Family** |
| Aplicações locais precisam de acesso contínuo com **cache local** | **Storage Gateway** |
| Upload **de longa distância** para o S3 | **S3 Transfer Acceleration** |
| Conexão **dedicada**, constante e previsível | **Direct Connect** (rede, não ferramenta de cópia) |
| Migrar **banco de dados** | **DMS** (e SCT) |
| Migrar **servidores** (lift-and-shift) | **Application Migration Service** |
| Acompanhar a migração toda | **AWS Migration Hub** |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "transferir online, de forma **agendada**, grandes volumes entre local e AWS" | AWS DataSync |
| "**SFTP**", "FTP gerenciado" | AWS Transfer Family |
| "petabytes", "sem internet" | Snowmobile / Snow Family |
| "como se fosse local", "cache local" | Storage Gateway |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| **DataSync** x **Storage Gateway** | Copia/migra (tarefa) x ponte contínua com cache. |
| **DataSync** x **DMS** | **Arquivos** x **bancos de dados**. ⚠️ Pegadinha do guia. |
| **DataSync** x **Snow** | Online x offline. |
| **DataSync** x **Transfer Family** | Cópia em lote com agente x servidor SFTP para parceiros. |
| **Direct Connect** x **DataSync** | Um é o "cano" dedicado; o outro é a "mudança" que passa pelo cano. |

## Preço e custo
- **DataSync**: paga-se **por GB copiado** (sem taxa de licença nem mínimo).
- **Transfer Family**: paga-se **por hora de endpoint habilitado** e **por GB** transferido.
- Os destinos (S3, EFS, FSx) cobram o armazenamento normalmente.

## Segurança e responsabilidade compartilhada
Dados criptografados em trânsito (TLS) e verificação de integridade no DataSync. **Cliente**: instalar e proteger o agente, permissões IAM, usuários e chaves SSH do Transfer Family.

## O que o professor falou
- 🎓 **Aula 1**: **DataSync**, **DMS** e **Migration Hub** são serviços que "já caíram" nas provas dele ("podem cair"). Sem mais detalhe.

## Como a prova cobra
- Armazenar e recuperar arquivos no S3 com aplicativos locais usando **protocolos de arquivo** padrão → **gateway de arquivos S3** (não DataSync).
- Migrar **petabytes** sem usar a internet → **Snowmobile** (distrator: DataSync, que é online).
- ⚠️ Pegadinha: o enunciado diz "migrar dados" e você marca DataSync, mas pede **banco de dados**: é DMS.
- "Mover grandes volumes online, agendado, rápido" → DataSync.

## Para explicar em voz alta (30 a 60 segundos)
"Para mover dados para a AWS eu pergunto: tenho boa rede? Então o DataSync copia grandes volumes de forma agendada e rápida. Os parceiros me mandam arquivos por SFTP? Transfer Family. Muito dado e rede ruim? Snow. Quero acesso contínuo com cache local? Storage Gateway. E se for um banco de dados, é DMS, não DataSync."

## Teste-se
**P:** Qual serviço copia grandes volumes de arquivos online, de forma agendada, para S3, EFS ou FSx?
**R:** AWS DataSync.

**P:** Qual serviço fornece SFTP gerenciado conectado ao S3?
**R:** AWS Transfer Family.

**P:** DataSync move bancos de dados?
**R:** Não. Para bancos use o AWS DMS.

**P:** Petabytes sem internet?
**R:** Snow Family (Snowmobile).

**P:** DataSync é online ou offline?
**R:** Online (pela rede); Snow é offline.

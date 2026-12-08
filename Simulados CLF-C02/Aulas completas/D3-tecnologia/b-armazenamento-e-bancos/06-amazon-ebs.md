# Amazon EBS (Elastic Block Store): volumes, tipos, snapshots e criptografia

> Domínio 3 · Tarefa 3.6 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 38 questões do banco
> Busca: Amazon EBS, Elastic Block Store, volume, snapshot, SSD, HDD, gp3, io2, instance store, armazenamento em blocos

## Em uma frase
O Amazon EBS é o **disco (HD/SSD) virtual** de uma instância EC2: armazenamento em **blocos**, persistente e dentro de uma única Zona de Disponibilidade.

## Explicando como se fosse para um amigo
O EBS é o **HD externo** do seu computador na nuvem. Você pluga em uma EC2, instala o sistema, guarda dados, e se desligar o computador o HD continua com tudo. Dá para tirar uma "foto" do HD (snapshot) e criar outro HD igualzinho a partir dela, até em outra cidade (Região).

O problema que resolve: a EC2 precisa de um disco que **não suma** quando a instância para. (O disco "de fábrica" colado no servidor, o instance store, some.)

## Como funciona
- **Bloco**: a instância enxerga o volume como um disco; formata, monta e usa como quiser (sistema operacional, banco de dados).
- **Persistente**: sobrevive a parar/iniciar a instância. O volume raiz, por padrão, é apagado ao **terminar** a instância (configurável).
- **Uma AZ**: o volume vive em uma AZ e só se anexa a instâncias da **mesma AZ**. Cada volume é replicado dentro da AZ para durabilidade.
- Normalmente anexado a **uma instância por vez** (Multi-Attach existe só para io1/io2, uso restrito).

**Tipos de volume**
| Família | Tipos | Para quê |
|---|---|---|
| **SSD** | **gp3 / gp2** (uso geral, padrão), **io2 / io1** (IOPS provisionadas, banco de dados críticos) | Boot, bancos, aplicações com muitas operações pequenas (**IOPS**) |
| **HDD** | **st1** (otimizado para taxa de transferência), **sc1** (frio, o mais barato) | Cargas sequenciais grandes: big data, logs, dados raramente acessados. **Não servem de volume de boot.** |

Regra de ouro: **SSD = desempenho em IOPS; HDD = throughput e menor custo por GB**.

**Snapshots**
- Cópia **incremental** do volume (só guarda o que mudou), guardada com durabilidade do **S3** (gerenciada pela AWS, você não vê o bucket).
- Servem para **backup**, criar novos volumes, **mover o volume para outra AZ ou Região** (copiando o snapshot) e recuperar desastres.
- Podem ser automatizados (Amazon Data Lifecycle Manager) ou por AWS Backup.

**Redimensionar (Elastic Volumes)**
- Dá para **aumentar o tamanho, mudar o tipo e as IOPS com o volume em uso**, sem desligar.
- **Reduzir** não é direto: cria-se um volume **menor**, anexa os dois, copia os dados e apaga o antigo.

**Criptografia**
- Usa **AWS KMS**. Criptografa o dado em repouso, o dado em trânsito entre volume e instância, os snapshots e os volumes criados a partir deles. Quase **sem impacto de desempenho**.
- Pode ser ativada por padrão na conta/Região.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "disco de bloco persistente para EC2", "mantido quando a instância parar" | Volume EBS |
| "armazenamento em blocos" | EBS |
| "IOPS altas, banco de dados crítico" | EBS SSD (io2/gp3) |
| "throughput, big data, mais barato" | EBS HDD (st1/sc1) |
| "backup do volume", "mover para outra Região" | Snapshot do EBS |
| "temporário, cache, dados podem ser perdidos" | **Instance store**, não EBS |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| **Instance store** | Disco do próprio host, **some** ao parar ou terminar a instância; altíssimo desempenho, para cache/buffer. |
| **Amazon EFS** | Pasta de rede **compartilhada** por várias instâncias em várias AZs; EBS é de uma instância, uma AZ. |
| **Amazon S3** | Objetos acessados por API; EBS é um disco montado no sistema operacional. |

## Preço e custo
- Cobra-se por **GB provisionado por mês** (você paga o tamanho pedido, mesmo vazio), mais **IOPS e throughput** provisionados acima da base (gp3 e io) e os **snapshots** (GB armazenados, incrementais).
- Volume esquecido sem instância continua sendo cobrado.

## Segurança e responsabilidade compartilhada
- **AWS**: hardware, replicação do volume dentro da AZ, infraestrutura de criptografia.
- **Cliente**: **ativar criptografia**, gerenciar chaves e snapshots, fazer backup, controlar quem acessa (IAM, compartilhamento de snapshot), e o sistema de arquivos dentro do volume.

## O que o professor falou
- 🎓 **Aula 1**: EBS é armazenamento em **blocos** para EC2, "SSD ou HD". Citou que escolher SSD ou HD é exemplo de **controle sobre a infraestrutura**, ou seja, IaaS.
- 🎓 **Aula 4** (errata): **dá para reduzir** um volume EBS. Ex.: volume de 150 GB usando 80 GB, quer 100 GB: criar volume menor, anexar os dois, montar, **sincronizar** os dados e **excluir** o original. Também: os **snapshots do EBS ficam no S3**.

## Como a prova cobra
- EC2 precisa de disco de bloco persistente mesmo com a instância parada → **Volume EBS** (distratores: instance store, Glacier, CloudFront).
- Cache temporário de altíssimo desempenho, pode perder → **instance store**; o distrator é "EBS com snapshots".
- Exemplos de criptografia em repouso (duas) → **volumes EBS criptografados** e **S3 com SSE**.
- Rightsizing: o **Compute Optimizer** recomenda tamanhos para EC2, **volumes EBS** e Lambda.

## Para explicar em voz alta (30 a 60 segundos)
"O EBS é o disco da EC2. Ele é armazenamento em blocos, eu monto como um HD e os dados continuam lá mesmo se eu parar a instância. Fica em uma única zona de disponibilidade. Tem SSD, para desempenho e IOPS, e HDD, para volume grande e barato. Tiro snapshots incrementais como backup e uso para copiar o volume para outra zona ou Região. Posso aumentar o volume sem desligar e criptografar com KMS."

## Teste-se
**P:** O EBS persiste quando a instância é parada?
**R:** Sim. Quem some é o instance store.

**P:** Um volume EBS pode ser anexado a instâncias de qualquer AZ?
**R:** Não, só da mesma AZ do volume (para outra AZ, usa-se snapshot).

**P:** SSD ou HDD para um banco de dados com muitas operações por segundo?
**R:** SSD (gp3 ou io2), por causa das IOPS.

**P:** Onde ficam armazenados os snapshots do EBS?
**R:** Com durabilidade do S3, gerenciado pela AWS; são incrementais.

**P:** Dá para aumentar um volume EBS sem desligar a instância?
**R:** Sim, com Elastic Volumes (reduzir exige criar um volume menor e copiar os dados).

# S3 x EBS x EFS x FSx: a tabela decisiva de armazenamento

> Domínio 3 · Tarefa 3.6 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 30 questões do banco
> Busca: armazenamento de objetos, armazenamento em blocos, sistema de arquivos, instance store, S3, EBS, EFS, FSx

## Em uma frase
Três jeitos de guardar dados na AWS: **objeto** (S3), **bloco** (EBS, instance store) e **arquivo** (EFS, FSx); a pista do enunciado decide qual.

## Explicando como se fosse para um amigo
- **Objeto (S3)** é o **guarda-volumes**: entrega a mala, recebe uma etiqueta, pede de volta pela etiqueta.
- **Bloco (EBS)** é o **HD interno** do seu computador: o sistema operacional usa direto.
- **Arquivo (EFS, FSx)** é a **pasta compartilhada da rede**: todo mundo abre a mesma pasta.
- **Instance store** é a **memória de rascunho** da máquina: some quando desliga.

Quando a questão descreve uma situação, descubra qual desses quatro "jeitos" ela quer.

## Como funciona (a tabela decisiva)
| | **S3** | **EBS** | **EFS** | **FSx** | **Instance store** |
|---|---|---|---|---|---|
| **Tipo** | **Objeto** | **Bloco** | **Arquivo** (NFS) | **Arquivo** (SMB, Lustre, ONTAP, OpenZFS) | Bloco (temporário) |
| **Quem usa** | Qualquer aplicação, via API/URL | **Uma** instância EC2 | **Várias** EC2 (Linux), contêineres, on-premises | Várias EC2/Windows, HPC, on-premises | Só a instância dona |
| **Escopo** | **Região** (dados em várias AZs) | **Uma AZ** | **Região** (várias AZs) | Uma ou várias AZs (depende) | O host da instância |
| **Capacidade** | Ilimitada, elástica | Você define o tamanho | Elástica | Você define | Fixa, por tipo de instância |
| **Persiste ao parar a instância?** | Sim | Sim | Sim | Sim | **Não** |
| **Melhor para** | Arquivos, mídia, backup, data lake, site estático, arquivamento | Boot, banco de dados, disco de EC2 | Pasta compartilhada Linux, conteúdo web, home dirs | Windows (SMB, AD), HPC, NetApp, ZFS | Cache, buffer, dados temporários |
| **Cobrança** | GB usado + requisições + saída | GB **provisionado** + IOPS + snapshots | GB **usado** | GB provisionado + throughput | Incluído no preço da instância |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "objeto", "bucket", "imagens, vídeos, backups", "site estático", "11 noves" | S3 |
| "disco da instância", "bloco", "volume", "persistente", "banco de dados na EC2" | EBS |
| "compartilhado entre várias instâncias", "NFS", "Linux", "pasta de rede" | EFS |
| "Windows", "SMB", "Active Directory", "HPC", "NetApp" | FSx |
| "temporário", "cache", "pode ser perdido", "altíssimo desempenho local" | Instance store |
| "arquivamento", "anos", "frio" | S3 Glacier (classes) |
| "ponte entre data center e AWS" | Storage Gateway |

## Não confunda com (as pegadinhas)
| Pegadinha | Por quê |
|---|---|
| "Compartilhado entre várias instâncias" | **Elimina EBS e instance store.** Fica EFS (Linux) ou FSx (Windows). |
| S3 como "disco do servidor" | S3 é objeto, não se monta como disco para o sistema operacional. |
| EBS em outra AZ | EBS só anexa na mesma AZ. Para mover, use snapshot. |
| EFS x FSx | NFS/Linux x SMB/Windows. |
| "Dados que sobrevivem se a instância for terminada" | S3, EFS, FSx. EBS (volume de dados) também, mas o volume raiz por padrão é apagado. |
| Glacier "outro serviço" | São classes do S3. |

## Preço e custo
- **S3**: paga o que usa; a classe reduz o custo.
- **EBS**: paga o que **provisiona**, usado ou não.
- **EFS**: paga o que usa; sem espaço vazio.
- **FSx**: paga a capacidade e o throughput provisionados.
- **Instance store**: sem custo separado.

## Segurança e responsabilidade compartilhada
Em todos, a AWS cuida do hardware e da durabilidade da infraestrutura; o cliente cuida de **criptografia (ativar), permissões, backup e classificação dos dados**.

## O que o professor falou
- 🎓 **Aula 1**: S3 guarda **objetos**; EBS guarda **blocos** para EC2 (pode ser SSD ou HD); Glacier é o armazenamento frio para **arquivamento**. Citou EBS como IaaS (você escolhe SSD ou HD).
- 🎓 **Aula 4**: S3 é "serviço core"; os snapshots do EBS ficam no S3.

## Como a prova cobra
- Disco de bloco persistente para EC2 → **EBS**; cache temporário que pode ser perdido → **instance store**.
- Sistema de arquivos compartilhado, elástico, NFS, várias EC2 → **EFS**.
- Armazenamento de arquivos gerenciado via **SMB**, Windows → **FSx for Windows File Server**.
- Armazenamento de objetos altamente durável / logs a menor custo → **S3**. O distrator mais comum é escolher EBS porque "armazena" também.

## Para explicar em voz alta (30 a 60 segundos)
"Na AWS eu escolho o armazenamento pelo jeito de usar. Se é arquivo solto, mídia, backup, site estático, uso S3, que é objeto. Se é o disco da minha instância, uso EBS, que é bloco, e ele fica em uma zona só. Se várias máquinas precisam da mesma pasta, uso EFS para Linux ou FSx para Windows. E se o dado é só cache e pode se perder, o instance store basta. A palavra 'compartilhado' já elimina o EBS."

## Teste-se
**P:** Qual serviço guarda objetos, qual guarda blocos e quais guardam arquivos?
**R:** Objetos: S3. Blocos: EBS. Arquivos: EFS e FSx.

**P:** O enunciado diz "compartilhado entre várias instâncias Linux". Qual escolher?
**R:** EFS (EBS e instance store estão eliminados).

**P:** Qual armazenamento some quando a instância é parada?
**R:** O instance store.

**P:** Quem cobra pelo espaço provisionado mesmo vazio: EBS ou EFS?
**R:** EBS. O EFS cobra só pelo que está usado.

**P:** Servidor de arquivos Windows com Active Directory?
**R:** Amazon FSx for Windows File Server.

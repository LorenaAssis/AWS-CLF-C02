# Amazon FSx (Windows File Server, Lustre, NetApp ONTAP, OpenZFS)

> Domínio 3 · Tarefa 3.6 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 9 questões do banco
> Busca: Amazon FSx, FSx for Windows File Server, FSx for Lustre, FSx for NetApp ONTAP, FSx for OpenZFS, SMB, Active Directory, FSx File Gateway

## Em uma frase
O Amazon FSx é uma família de **sistemas de arquivos totalmente gerenciados**, cada um baseado em um software popular (Windows File Server, Lustre, NetApp ONTAP, OpenZFS).

## Explicando como se fosse para um amigo
O EFS é a "pasta de rede genérica para Linux". O FSx é quando você já usa uma **marca específica** de servidor de arquivos e quer a mesma coisa, só que sem montar servidor, aplicar patch ou trocar disco. A AWS entrega o servidor de arquivos pronto e gerenciado: você só usa.

O problema que resolve: empresas com aplicações que **dependem de recursos específicos** (SMB e Active Directory do Windows, computação de alto desempenho com Lustre, recursos de storage corporativo do NetApp) e que querem migrar para a nuvem sem reescrever nada.

## Como funciona
| Sabor | Protocolos / foco | Pense em |
|---|---|---|
| **FSx for Windows File Server** | **SMB**, integração com **Active Directory**, NTFS, DFS | Compartilhamentos de arquivos **Windows**, aplicações .NET, home folders |
| **FSx for Lustre** | Sistema de arquivos paralelo de **alto desempenho**; integra com **S3** | **HPC**, machine learning, processamento de vídeo, simulações (centenas de GB/s, milhões de IOPS) |
| **FSx for NetApp ONTAP** | NFS, SMB, iSCSI; recursos ONTAP (snapshots, clones, replicação, deduplicação) | Quem **já usa NetApp** local e quer o mesmo na AWS |
| **FSx for OpenZFS** | NFS; snapshots e clones ZFS | Migrar servidores ZFS/Linux com baixa latência |

- Todos: **totalmente gerenciados** (hardware, patches, backups, alta disponibilidade Multi-AZ em alguns), criptografia em repouso e em trânsito, backup automático.
- Acessíveis por EC2, contêineres e **on-premises** (Direct Connect ou VPN).
- **Amazon FSx File Gateway**: tipo de AWS Storage Gateway que dá acesso local de baixa latência a compartilhamentos FSx for Windows (veja tópico 10).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "servidor de arquivos Windows totalmente gerenciado" | FSx for Windows File Server |
| "SMB", "Active Directory" | FSx for Windows File Server |
| "HPC", "alto desempenho", "machine learning", processamento de grande volume | FSx for Lustre |
| "já usa NetApp ONTAP" | FSx for NetApp ONTAP |
| "OpenZFS" | FSx for OpenZFS |
| "acesso local aos compartilhamentos Windows na AWS sem infra extra no data center" | FSx File Gateway |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| **Amazon EFS** | NFS, **Linux**, elástico, genérico. FSx: sabores específicos, com **SMB/Windows** e HPC. |
| **Amazon S3** | Objetos. O FSx for Lustre pode usar o S3 como repositório, mas o FSx é sistema de arquivos. |
| **Amazon EBS** | Disco de uma instância. |
| **Storage Gateway** | Ponte híbrida; o FSx é o armazenamento em si na AWS. |

## Preço e custo
- Cobra-se por **GB de armazenamento provisionado por mês**, mais **throughput** (taxa de transferência) provisionado e **backups**. Valores variam por sabor, Região e opção (Single-AZ ou Multi-AZ).
- Diferente do EFS, a capacidade normalmente é **definida por você** (pode aumentar depois).

## Segurança e responsabilidade compartilhada
- **AWS**: servidor, disco, patches do software de arquivos, alta disponibilidade.
- **Cliente**: permissões de acesso, ingresso no Active Directory, grupos de segurança, ativar backup e criptografia conforme necessidade.

## Como a prova cobra
- Armazenamento de arquivos totalmente gerenciado, confiável, escalável, protocolo **SMB** → **FSx for Windows File Server** (distratores: S3, EFS, EBS).
- Carga de trabalho Windows, **SMB e Active Directory** → **FSx**.
- Compartilhamentos Windows na AWS acessados da empresa sem infraestrutura adicional → **Amazon FSx File Gateway**.
- ⚠️ Pegadinha: ver "NFS" → EFS; ver "SMB/Windows" → FSx.

## Para explicar em voz alta (30 a 60 segundos)
"O FSx é uma família de servidores de arquivos prontos e gerenciados pela AWS. O mais cobrado é o FSx for Windows File Server, para quem usa SMB e Active Directory. Tem também o Lustre, para computação de alto desempenho e machine learning, o NetApp ONTAP, para quem já usa NetApp, e o OpenZFS. Em resumo: se o enunciado fala de Windows, SMB ou HPC, é FSx. Se fala de NFS e Linux, é EFS."

## Teste-se
**P:** Qual serviço dá um servidor de arquivos Windows totalmente gerenciado com SMB e Active Directory?
**R:** Amazon FSx for Windows File Server.

**P:** Qual sabor do FSx é voltado para HPC e machine learning?
**R:** FSx for Lustre.

**P:** Quais são os quatro sabores do FSx?
**R:** Windows File Server, Lustre, NetApp ONTAP e OpenZFS.

**P:** FSx x EFS: qual a pista no enunciado?
**R:** SMB/Windows/Active Directory/HPC apontam para FSx; NFS e Linux apontam para EFS.

**P:** Quem cuida de patches e hardware do servidor de arquivos no FSx?
**R:** A AWS (serviço totalmente gerenciado).

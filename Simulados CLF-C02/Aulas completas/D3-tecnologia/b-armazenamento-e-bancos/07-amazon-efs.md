# Amazon EFS (Elastic File System)

> Domínio 3 · Tarefa 3.6 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 18 questões do banco
> Busca: Amazon EFS, Elastic File System, NFS, sistema de arquivos compartilhado, EFS-IA

## Em uma frase
O Amazon EFS é um **sistema de arquivos de rede (NFS)**, elástico e totalmente gerenciado, que **várias instâncias EC2 (Linux) montam ao mesmo tempo**, em várias AZs.

## Explicando como se fosse para um amigo
É a **pasta compartilhada do escritório**. Todo mundo abre a mesma pasta, ao mesmo tempo, e vê as mesmas alterações. Você não decide o tamanho da pasta: ela cresce quando entram arquivos e encolhe quando saem, e você paga só pelo espaço usado.

O problema que resolve: várias máquinas precisam **ler e escrever os mesmos arquivos** (site com vários servidores, repositório de conteúdo, home de usuários). Com EBS, cada máquina teria seu próprio disco e os arquivos ficariam divergentes.

## Como funciona
- Protocolo **NFS** (versão 4). Feito para **Linux**; não é para Windows (para Windows, use FSx for Windows File Server).
- **Compartilhado**: milhares de conexões simultâneas de EC2, contêineres (ECS, EKS), Lambda e até servidores **on-premises** (via Direct Connect ou VPN).
- **Elástico**: cresce e encolhe automaticamente, sem provisionar capacidade. Chega a petabytes.
- **Regional**: os dados ficam em **várias AZs** da Região (alta disponibilidade e durabilidade). Existe também a opção **One Zone** (mais barata, uma AZ).
- **Classes de armazenamento**: Standard, Infrequent Access (IA) e Archive, com **gerenciamento do ciclo de vida** que move arquivos pouco usados para a classe mais barata.
- Modos de desempenho/throughput (geral, elástico, provisionado): detalhe de especialista, não cai.
- **Criptografia** em repouso (KMS) e em trânsito (TLS); permissões POSIX e IAM.
- Backup automático via **AWS Backup**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "sistema de arquivos **compartilhado**, elástico, compatível com **NFS**" | Amazon EFS |
| "várias instâncias EC2 acessando os mesmos arquivos ao mesmo tempo" | Amazon EFS |
| "Linux", "pasta de rede" | Amazon EFS |
| "escala automaticamente, sem provisionar capacidade" | Amazon EFS |
| "múltiplas AZs" com arquivos compartilhados | Amazon EFS |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| **Amazon EBS** | Disco de **uma** instância (uma AZ). EFS é compartilhado por muitas e abrange várias AZs. |
| **Amazon FSx for Windows** | Sistema de arquivos **SMB/Active Directory** para Windows. EFS é NFS/Linux. |
| **Amazon S3** | Objetos por API, não se monta como pasta de rede POSIX. |
| **Instance store** | Disco temporário do host; não compartilha. |

## Preço e custo
- Paga-se **por GB armazenado por mês** (sem provisionar), com preços diferentes por classe (Standard, IA, Archive).
- Pode cobrar acesso a arquivos nas classes IA e throughput provisionado, se usado.
- Como é elástico, você **não paga por espaço vazio**, ao contrário do EBS.
- EFS One Zone é mais barato que EFS regional.

## Segurança e responsabilidade compartilhada
- **AWS**: hardware, replicação entre AZs, disponibilidade do serviço.
- **Cliente**: grupos de segurança (porta NFS 2049), permissões de arquivo, políticas do IAM, ativar criptografia e backup.

## Como a prova cobra
- Sistema de arquivos compartilhado, elástico, NFS, várias instâncias EC2 ao mesmo tempo → **Amazon EFS** (distratores: EBS, Glacier, Redshift).
- Cinco EC2 Linux em AZs diferentes lendo os mesmos arquivos → **EFS**; a pegadinha é marcar EBS (disco de uma instância só).
- Backup centralizado de EBS, RDS, DynamoDB e **EFS** → **AWS Backup**.
- ⚠️ "SMB" e "Active Directory" no enunciado afastam o EFS e levam ao FSx.

## Para explicar em voz alta (30 a 60 segundos)
"O EFS é uma pasta de rede na nuvem. Várias instâncias EC2 Linux montam a mesma pasta ao mesmo tempo, mesmo em zonas de disponibilidade diferentes, e todas veem os mesmos arquivos. Ele cresce e encolhe sozinho, então eu não preciso definir o tamanho e pago só pelo que uso. Diferente do EBS, que é um disco de uma única instância, o EFS é compartilhado. Se fosse Windows com SMB, eu usaria FSx."

## Teste-se
**P:** Qual protocolo o EFS usa?
**R:** NFS (para Linux).

**P:** Quantas instâncias podem usar o mesmo EFS ao mesmo tempo?
**R:** Muitas, inclusive em AZs diferentes (é compartilhado).

**P:** Preciso definir o tamanho do EFS ao criar?
**R:** Não, é elástico: cresce e encolhe sozinho e cobra pelo uso.

**P:** Windows com SMB e Active Directory usa EFS?
**R:** Não, usa Amazon FSx for Windows File Server.

**P:** Qual a diferença entre EFS e EBS em uma frase?
**R:** EFS é pasta compartilhada por várias instâncias e AZs; EBS é o disco de uma instância em uma AZ.

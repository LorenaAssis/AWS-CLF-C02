# AWS Storage Gateway (File, Volume, Tape)

> Domínio 3 · Tarefa 3.6 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 20 questões do banco
> Busca: AWS Storage Gateway, File Gateway, Volume Gateway, Tape Gateway, FSx File Gateway, nuvem híbrida, cache local

## Em uma frase
O AWS Storage Gateway é a **ponte híbrida** que faz o data center da empresa usar o armazenamento da AWS (S3, EBS, Glacier, FSx) como se fosse **armazenamento local**, com **cache local**.

## Explicando como se fosse para um amigo
Imagine que você tem um escritório com um armário de arquivos pequeno, mas um depósito gigante e barato do outro lado da cidade (a AWS). O Storage Gateway é o **estagiário** que fica no escritório: guarda no armário o que você usa muito (cache) e leva o resto ao depósito, e você continua abrindo as pastas como sempre fez, sem mudar seu jeito de trabalhar.

O problema que resolve: a empresa quer **estender o armazenamento para a nuvem** (ou fazer backup lá) **sem mudar** aplicações e fluxos existentes.

## Como funciona
- É um **appliance** (máquina virtual, appliance de hardware ou EC2) instalado **on-premises**, que fala os protocolos que a empresa já usa e envia os dados para a AWS.
- Mantém **cache local** dos dados mais usados (baixa latência) e envia o restante para a nuvem; os dados trafegam **criptografados**.

| Tipo | Para a empresa parece... | Destino na AWS | Protocolo |
|---|---|---|---|
| **S3 File Gateway** | Servidor de **arquivos** (pastas) | **Amazon S3** (cada arquivo vira objeto) | **NFS e SMB** |
| **FSx File Gateway** | Compartilhamento de arquivos **Windows** | **Amazon FSx for Windows File Server** | SMB |
| **Volume Gateway** | Disco de **bloco** (volume) | S3 com **snapshots no EBS**; modos "em cache" ou "armazenados" | **iSCSI** |
| **Tape Gateway** | **Biblioteca de fitas** virtual | S3, **Glacier Flexible Retrieval e Deep Archive** | iSCSI (VTL), compatível com software de backup |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "nuvem **híbrida**", "armazenamento praticamente ilimitado para usuários locais" | Storage Gateway |
| "aplicações locais com **cache local**", "como se fosse local" | Storage Gateway |
| "NFS local usando o S3" | S3 File Gateway |
| "compartilhamentos Windows na AWS acessados do local, sem infraestrutura adicional" | FSx File Gateway |
| "**biblioteca de fitas**", "sem alterar o fluxo de backup existente" | Tape Gateway |
| "iSCSI", "volumes" | Volume Gateway |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| **AWS DataSync** | **Copia/move** dados (agendado, rápido). Não fica de ponte permanente. |
| **AWS Snow Family** | Transporte **físico** de dados, pontual. |
| **AWS Backup** | Política central de backup de serviços AWS. O Tape Gateway é para quem **mantém software de fita local**. |
| **AWS Outposts** | Leva a **infraestrutura AWS inteira** para o data center. O gateway só estende o armazenamento. |
| **Amazon FSx / EFS** | Armazenamento **na** nuvem; o gateway é a ponte para quem está **fora**. |

## Preço e custo
Cobra-se pelo **uso do gateway** (por GB gravado e requisições, conforme o tipo) mais o armazenamento nos serviços de destino (S3, Glacier, EBS snapshots, FSx) e transferência. Detalhes de valores não são cobrados na prova.

## Segurança e responsabilidade compartilhada
- **AWS**: serviço de gateway na nuvem e infraestrutura dos destinos.
- **Cliente**: hospedar e manter o appliance (VM/hardware/rede local), permissões, criptografia (os dados são criptografados por padrão em trânsito e podem usar KMS em repouso).

## O que o professor falou
- 🎓 **Aula 4**: ao falar de S3, citou o **Storage Gateway** como serviço que pode cair na prova. Sem mais detalhes.

## Como a prova cobra
- "Serviço de armazenamento em nuvem híbrida com acesso local praticamente ilimitado" → **Storage Gateway** (distratores: DataSync, EBS, Glacier).
- "Aplicações locais com cache de dados no data center" → **Storage Gateway**. Distrator: CloudFront (cache de conteúdo na borda).
- Migrar carga NFS local para a AWS → **gateway de arquivos S3 (S3 File Gateway)**.
- Backup de 10 TB em biblioteca de fitas sem mudar o fluxo → **Storage Gateway (Tape Gateway)**.

## Para explicar em voz alta (30 a 60 segundos)
"O Storage Gateway conecta o meu data center ao armazenamento da AWS. Instalo um appliance local, as aplicações continuam usando NFS, SMB, iSCSI ou até fitas virtuais, e os dados vão para o S3, EBS ou Glacier, com cache local para ficar rápido. Tem o File Gateway, o Volume Gateway e o Tape Gateway. É a resposta quando o enunciado diz híbrido, cache local ou biblioteca de fitas."

## Teste-se
**P:** Qual serviço dá acesso local ao armazenamento praticamente ilimitado da AWS?
**R:** AWS Storage Gateway.

**P:** Quais os três tipos principais de gateway?
**R:** File, Volume e Tape.

**P:** Qual gateway substitui uma biblioteca de fitas?
**R:** Tape Gateway.

**P:** Storage Gateway x DataSync?
**R:** O Gateway é uma ponte contínua com cache local; o DataSync copia/migra dados de forma agendada.

**P:** Onde ficam os arquivos do S3 File Gateway?
**R:** Como objetos no Amazon S3.

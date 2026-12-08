# Armazenamento e rede da instância EC2: EBS x instance store, Elastic IP, placement groups

> Domínio 3 · Tarefa 3.3 · Prioridade: ⭐⭐ (cai bastante) · Aparece em ~10 questões do banco (EBS x instance store e IP elástico em NAT)
> Busca: EBS, Elastic Block Store, instance store, armazenamento de instância, Elastic IP, IP elástico, placement group, grupo de posicionamento, snapshot

## Em uma frase
A instância EC2 pode usar discos **EBS** (persistentes) ou **instance store** (temporário), ganhar um **Elastic IP** (endereço fixo) e ser posicionada em grupos para melhorar rede ou resistência a falhas.

## Explicando como se fosse para um amigo
- **EBS** é um **HD externo** ligado ao computador: se você desliga o computador, os arquivos continuam no HD.
- **Instance store** é a **memória de rascunho do próprio computador**: muito rápida, mas se o computador for encerrado ou quebrar, o que estava lá se perde.
- **Elastic IP** é o **número de telefone fixo** da instância. Sem ele, o IP público muda toda vez que você para e liga a máquina.
- **Placement group** é **onde você estaciona** as máquinas: todas juntinhas (rápido entre elas) ou espalhadas (se uma vaga cair, as outras ficam de pé).

O problema que resolve: dados que precisam sobreviver, endereço que não pode mudar e controle de proximidade entre servidores.

## Como funciona
**EBS (Amazon Elastic Block Store)**
- Armazenamento em **blocos**, como um disco, ligado à instância pela rede.
- **Persistente**: independe do ciclo de vida da instância. Parar a instância **não apaga** os dados.
- Preso a **uma AZ**: só se liga a instâncias da mesma AZ.
- **Snapshots**: backups incrementais do volume (guardados de forma durável pela AWS); servem para recuperar e para copiar para outra AZ/Região.
- Tipos: **SSD** (uso geral e IOPS alto) e **HDD** (volume grande e barato, throughput). Pode ser **criptografado**.
- Detalhes de armazenamento: veja o tópico de EBS na pasta de armazenamento.

**Instance store**
- Disco **físico no servidor** onde a instância roda. Altíssimo desempenho.
- **Temporário**: os dados somem se a instância for **encerrada**, falhar ou o disco quebrar (e, em geral, ao parar). Uso: **cache, buffer, dados temporários** que podem ser recriados.

**Elastic IP**
- Endereço **IPv4 público estático** da sua conta, que você associa a uma instância (e pode reassociar a outra em caso de falha).
- Sem Elastic IP, o IP público é **liberado ao parar** a instância. O IP **privado** continua.
- ⚠️ A AWS cobra por **todo** endereço IPv4 público, em uso ou ocioso: US$ 0,005 por hora por endereço, segundo a página de preços da VPC. O Elastic IP não associado também gera custo.

**Placement groups** (grupos de posicionamento), só visão geral:
| Tipo | Ideia | Para quê |
|---|---|---|
| **Cluster** | instâncias **juntas** em uma AZ | baixa latência e alta rede entre elas (HPC) |
| **Spread** | cada instância em **hardware separado** | poucas instâncias críticas, reduz falha conjunta |
| **Partition** | grupos em **partições** separadas | sistemas grandes distribuídos (Hadoop, Cassandra) |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "disco persistente", "dados mantidos ao parar a instância", "armazenamento em bloco" | EBS |
| "backup do volume" | Snapshot do EBS |
| "armazenamento temporário de altíssimo desempenho", "cache", "pode perder dados" | Instance store |
| "endereço IP público fixo" | Elastic IP |
| "baixa latência entre instâncias", "HPC" | Placement group cluster |
| "reduzir risco de falha conjunta", "hardware distinto" | Placement group spread |
| "compartilhado entre várias instâncias", "NFS" | Amazon EFS, não EBS |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| EBS x instance store | EBS: **persistente**, em rede, com snapshots. Instance store: **temporário**, no host |
| EBS x S3 | EBS é **bloco** para uma instância. S3 é **objeto**, acessado por HTTP |
| EBS x EFS | EBS: ligado a **uma** instância, uma AZ. EFS: **sistema de arquivos compartilhado** por várias |
| Elastic IP x IP público comum | Comum muda ao parar/iniciar. Elastic IP **permanece** seu |
| Snapshot x AMI | Snapshot: um volume. AMI: instância inteira (usa snapshots) |

## Preço e custo
- **EBS**: pago por **GB provisionado por mês** (e, em alguns tipos, por IOPS/throughput extra). Cobra mesmo com a instância **parada**. Snapshots: por GB guardado.
- **Instance store**: **incluído no preço da instância** (só em tipos que o têm).
- **Elastic IP**: veja o aviso acima sobre IPv4.
- **Placement groups**: sem custo próprio.

## Segurança e responsabilidade compartilhada
AWS: hardware e o serviço EBS. **Cliente**: ativar **criptografia** dos volumes, fazer **backup** (snapshots) e decidir o que guardar onde (nunca dado importante em instance store). Compartilhamento de snapshots exige cuidado.

## O que o professor falou
🎓 **Aula 1:** **EBS** = armazenamento em **blocos** para instâncias EC2 (SSD ou HD), citado junto de EC2, balanceador e Auto Scaling. Instance store, Elastic IP e placement groups não foram tratados.

## Como a prova cobra
- Disco de bloco **persistente**, mantido ao parar → **volume EBS** (distratores: instance store, Glacier, CloudFront).
- Cache temporário que pode se perder → **instance store**.
- "Afirmações corretas sobre EBS": **snapshots** e cada volume **em uma única AZ** (não em qualquer Região; não é armazenamento de objetos).
- Sistema de arquivos **compartilhado e elástico, NFS**, vários EC2 → **EFS**, não EBS.
- Pegadinha: ⚠️ "IP elástico em cada instância" aparece como distrator ao pedir saída para a internet de sub-rede privada: a resposta é **NAT gateway**.

## Para explicar em voz alta (30 a 60 segundos)
"Na EC2 eu tenho dois tipos de disco. O EBS é persistente: se eu parar a instância, os dados ficam, e eu posso tirar snapshots como backup; ele fica numa única AZ. O instance store é temporário, super rápido, mas se a instância acabar, perco tudo, então uso para cache. Se eu preciso de um IP público que não muda, uso Elastic IP. E, para controlar onde as instâncias ficam, uso placement groups: cluster para ficar junto e rápido, spread para ficar separado e seguro."

## Teste-se
**P:** O que acontece com um volume EBS quando a instância é parada?
**R:** Os dados permanecem.

**P:** Para que serve o instance store?
**R:** Dados temporários de alto desempenho, como cache; perde-se ao encerrar a instância.

**P:** Em quantas AZs um volume EBS vive?
**R:** Em uma só.

**P:** Qual recurso dá um IP público fixo a uma instância?
**R:** Elastic IP.

**P:** Qual placement group coloca instâncias juntas para baixa latência?
**R:** Cluster.

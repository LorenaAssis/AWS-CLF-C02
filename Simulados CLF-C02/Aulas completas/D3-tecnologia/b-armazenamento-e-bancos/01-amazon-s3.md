# Amazon S3 (Amazon Simple Storage Service): buckets, objetos e durabilidade

> Domínio 3 · Tarefa 3.6 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 109 questões do banco
> Busca: Amazon S3, S3, bucket, objeto, prefixo, 11 noves, durabilidade, armazenamento de objetos

## Em uma frase
O Amazon S3 é o serviço de **armazenamento de objetos** da AWS: você guarda qualquer arquivo em "baldes" (buckets), com durabilidade altíssima e capacidade praticamente ilimitada.

## Explicando como se fosse para um amigo
Pense em um guarda-volumes gigante. Você entrega um objeto (foto, vídeo, planilha, backup), recebe uma etiqueta com o nome dele e, quando quiser, pede de volta pelo nome. Não importa se o guarda-volumes guarda 10 ou 10 bilhões de itens: ele nunca "enche" para você.

O problema que resolve: guardar muita coisa, barato, sem comprar disco, sem se preocupar com defeito de hardware e acessando de qualquer lugar pela internet. Mas atenção: o S3 não é um "HD" que o sistema operacional monta. Você guarda e busca objetos inteiros por chave.

## Como funciona
- **Objeto**: o arquivo em si, mais metadados (pares chave/valor e ID da versão). O endereço do objeto é a **chave** (o nome completo).
- **Bucket**: o "balde" onde os objetos ficam. O **nome do bucket é único no mundo todo** (entre todas as contas), mas o bucket vive em **uma Região** que você escolhe.
- **Prefixo**: as "pastas" que você vê no console são só **prefixos** no nome do objeto (ex.: `notas/2025/janeiro/nf1.pdf`). Não existe hierarquia real de pastas. ⚠️ Pegadinha clássica.
- **Durabilidade de 11 noves (99,999999999%)**: é a chance de **não perder** o objeto. Os dados são copiados em várias instalações (várias AZs, exceto nas classes One Zone).
- **Tamanho do objeto**: de 0 byte até **5 TB** (limite clássico cobrado na prova). Acima de **5 GB** em um único envio é obrigatório usar upload multiparte (veja tópico 05). O professor citou que a AWS ampliou o máximo para 50 TB, e isso é verdade: o anúncio foi em dezembro de 2025 e a documentação atual diz que cada objeto pode ter até 50 TB, em todas as classes de armazenamento. A prova clássica ainda espera **5 TB**; se a questão trouxer 50 TB, siga o enunciado.
- **Sem limite de quantidade** de objetos e de bytes por bucket.
- **Acesso**: console, CLI, SDK ou HTTP (URL do objeto). Tudo **bloqueado por padrão** ao criar um bucket.
- **Serviço regional, gerenciado e serverless**: você não escolhe servidor nem disco.
- Usos clássicos: arquivos de aplicações, backup e snapshots, **data lake** (dados para análise), site estático, arquivamento (Glacier), distribuição de mídia.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "armazenamento de objetos", "altamente durável" | Amazon S3 |
| "site estático" mais barato e rápido | Bucket S3 com hospedagem de site |
| "data lake", "logs para consultar depois, mais econômico" | S3 (com Athena por cima) |
| "backup", "arquivos de mídia", "capacidade ilimitada" | S3 |
| "11 noves" | Durabilidade do S3 |
| "pasta" dentro do S3 | Prefixo, não pasta real |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| **Amazon EBS** | Disco de **bloco** de uma instância EC2, em uma AZ. S3 é objeto, regional, acessado por chave. |
| **Amazon EFS / FSx** | Sistema de **arquivos** compartilhado, que se monta como pasta. S3 não monta como disco. |
| **S3 Glacier** | Não é serviço separado: são **classes** do S3 para arquivamento (tópico 02). |
| **Amazon CloudFront** | Entrega conteúdo com cache na borda. O S3 só guarda (e pode ser a origem do CloudFront). |

## Preço e custo
- Paga-se **pelo que usa**, sem pagamento antecipado: **GB armazenados por mês** (o preço depende da classe e da Região), **requisições** (PUT, GET etc.), **transferência de dados para fora** da AWS e recursos extras (replicação, análise).
- **Enviar dados para o S3 (entrada) é gratuito**; sair para a internet é cobrado.
- A classe de armazenamento é a principal alavanca de custo (veja tópico 02).

## Segurança e responsabilidade compartilhada
- **AWS**: protege a infraestrutura que sustenta o S3 (hardware, discos, rede, instalações, durabilidade física).
- **Cliente**: decide quem acessa (política de bucket, IAM), se bloqueia acesso público, se criptografa com chaves próprias, se ativa versionamento e define **ciclo de vida**.
- Veja também: S3 segurança (tópico 04).

## O que o professor falou
- 🎓 **Aula 4**: "serviço core". Armazenamento de objetos, "poço sem fundo", **11 noves** de durabilidade, nome do bucket **único globalmente**, pastas são só **prefixos**, tudo **bloqueado por padrão** e **versionamento vem desmarcado**. Mandou entender objeto e prefixo, fazer laboratório e **memorizar o formato da URL**. Citou usos: site estático, snapshots e backups (os snapshots do EBS ficam no S3), conformidade e big data.
- 🎓 **Aula 1**: S3 é um dos três serviços "core" (EC2, S3, RDS) e armazena objetos (arquivo, imagem, vídeo, backup).
- 🎓 **Aula 2**: na responsabilidade compartilhada, proteger a infraestrutura que suporta o S3 é da AWS; política de bucket e ciclo de vida são do cliente.

## Como a prova cobra
- "Qual serviço oferece armazenamento de objetos altamente durável?" → **Amazon S3**. Distratores: EBS e EFS (bloco e arquivo).
- "Logs de servidor para consultar depois, de forma MAIS econômica" → **Amazon S3**.
- "Responsabilidade da AWS com dados no S3" → proteger a **infraestrutura**; criptografar e dar permissões é do cliente.
- "Qual tarefa só o root faz? Criar um bucket?" → não: criar bucket qualquer identidade com permissão faz. ⚠️ O distrator é fechar a conta (só root).

## Para explicar em voz alta (30 a 60 segundos)
"O S3 é o armazenamento de objetos da AWS. Eu crio um bucket, que tem nome único no mundo, e ponho dentro arquivos, que são objetos identificados por uma chave. As pastas que eu vejo são só pedaços do nome, os prefixos. Ele guarda cópias em vários lugares, por isso tem 11 noves de durabilidade, e cresce sem limite, então eu pago só pelo que uso. Não serve como disco de servidor: para isso eu uso EBS."

## Teste-se
**P:** O que significam os "11 noves" do S3?
**R:** Durabilidade de 99,999999999%: probabilidade mínima de perder um objeto.

**P:** As pastas do console do S3 são pastas reais?
**R:** Não, são prefixos no nome (chave) do objeto.

**P:** O nome de um bucket precisa ser único onde?
**R:** Globalmente, entre todas as contas e Regiões.

**P:** Acima de quantos GB de um único envio o upload multiparte é obrigatório?
**R:** 5 GB (a AWS recomenda a partir de 100 MB).

**P:** S3 serve como disco de uma instância EC2?
**R:** Não, isso é o EBS. O S3 guarda objetos acessados por chave.

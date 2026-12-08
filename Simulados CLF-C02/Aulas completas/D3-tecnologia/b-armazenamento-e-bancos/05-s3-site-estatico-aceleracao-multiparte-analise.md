# S3: site estático, Transfer Acceleration, upload multiparte e análise (Storage Lens, Inventory)

> Domínio 3 · Tarefa 3.6 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 7 questões do banco
> Busca: site estático, static website, Transfer Acceleration, multipart upload, upload multiparte, Storage Lens, S3 Inventory, Storage Class Analysis

## Em uma frase
Recursos extras do S3 para **publicar um site sem servidor**, **enviar arquivos mais rápido**, **subir arquivos gigantes** e **enxergar como o armazenamento está sendo usado**.

## Explicando como se fosse para um amigo
Pense no S3 como um depósito. Com a **hospedagem de site estático** o depósito vira uma vitrine: quem passa na rua vê as páginas. O **Transfer Acceleration** é a "pista expressa" para quem mora longe entregar a mercadoria. O **upload multiparte** é cortar um sofá gigante em pedaços que passam pela porta e são remontados lá dentro. E o **Storage Lens** e o **Inventory** são o painel e a planilha do gerente do depósito, mostrando o que tem em cada prateleira.

## Como funciona
**Site estático**
- Habilite "static website hosting" no bucket, indique a página inicial (`index.html`) e libere a leitura pública (consciente, via política).
- Serve só conteúdo **estático** (HTML, CSS, JS, imagens). Código que roda no servidor (PHP, banco) não funciona.
- É a forma **mais rápida e barata** de publicar um site simples. Para HTTPS, domínio e baixa latência global, coloque o **Amazon CloudFront** na frente.

**S3 Transfer Acceleration**
- Envia o arquivo ao **ponto de presença (edge location)** mais próximo, que o leva ao bucket pela **rede backbone da AWS**.
- Para quem envia de **longe** (outro continente) para um bucket distante. Ligado por bucket; usa endpoint especial.

**Upload multiparte (multipart upload)**
- Divide o objeto em partes enviadas **em paralelo**; se uma falhar, reenvia só ela.
- **Recomendado a partir de 100 MB; obrigatório acima de 5 GB** (o limite de um único PUT). Objeto máximo: 5 TB (o professor citou 50 TB, e hoje é isso mesmo: a AWS ampliou o máximo para 50 TB em dezembro de 2025; a prova clássica espera 5 TB).
- Mais rápido, resiliente e pode pausar/retomar.

**Análise e visibilidade**
| Recurso | Para que serve |
|---|---|
| **S3 Storage Lens** | **Painel** com métricas de uso e atividade de armazenamento em **toda a organização, contas e buckets**, com recomendações de custo e proteção de dados. |
| **S3 Inventory** | **Relatório agendado** (diário ou semanal, em CSV, ORC ou Parquet) com a lista de objetos e metadados (tamanho, classe, criptografia, versão). |
| **S3 Storage Class Analysis** | Analisa padrão de acesso e **sugere quando mover** para Standard-IA. |
| **Access Analyzer for S3** | Aponta buckets com acesso público ou compartilhado. |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "hospedar site estático da forma mais rápida e econômica" | Bucket S3 com hospedagem de site |
| "mover arquivos de forma rápida e segura por longas distâncias para o bucket" | S3 Transfer Acceleration |
| "usa a rede backbone e os pontos de presença para reduzir latência ao S3" | S3 Transfer Acceleration |
| "objeto acima de 5 GB", "arquivo grande", "partes em paralelo" | Upload multiparte |
| "visibilidade/tendências de uso de armazenamento da organização" | S3 Storage Lens |
| "lista de objetos e metadados em relatório" | S3 Inventory |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| **Transfer Acceleration** x **CloudFront** | Acelera **envio (upload) ao S3**; CloudFront acelera a **entrega** do conteúdo ao usuário. |
| **Transfer Acceleration** x **Global Accelerator** | O primeiro é só para S3; o segundo dá IPs fixos e roteia tráfego TCP/UDP para vários destinos. |
| **Transfer Acceleration** x **Snow Family** | Rede boa, mas distante x rede ruim ou volume enorme (envio físico). |
| **Site estático no S3** x **EC2** | S3: sem servidor, barato. EC2 exigiria manter um servidor web. |
| **Storage Lens** x **Access Analyzer for S3** | Uso e métricas x acesso público e compartilhado. |

## Preço e custo
- Site estático: paga-se armazenamento, requisições e transferência de saída; sem servidor para manter.
- Transfer Acceleration: **taxa adicional por GB** transferido (só cobra se de fato acelerou).
- Multiparte: sem taxa extra; partes incompletas abandonadas ocupam espaço (use regra de ciclo de vida para limpar).
- Storage Lens: versão básica gratuita; métricas avançadas são pagas. Inventory: cobra por milhão de objetos listados.

## O que o professor falou
- 🎓 **Aula 4**: site estático é um dos usos do S3; **acima de 5 GB o upload obrigatoriamente usa multipart**, e a AWS recomenda multipart **a partir de 100 MB** ("cuidado com TB x GB"). Na questão de rastrear **tags, buckets e prefixos**, ele chutou ACL sem certeza; a resposta tecnicamente correta é **Storage Lens**, que dá visibilidade de uso e atividade por conta, Região, bucket e prefixo; ACL só controla acesso.

## Como a prova cobra
- Site estático feito por um desenvolvedor, forma mais rápida e econômica → **bucket S3 habilitado para site estático** (distratores: EC2, DynamoDB, ElastiCache).
- Mover arquivos rápido e seguro por longa distância para um bucket → **S3 Transfer Acceleration** (distratores: versionamento, Intelligent-Tiering, ACL).
- Recurso que usa a rede backbone e os pontos de presença para reduzir latência ao S3 → **Transfer Acceleration** (distratores: Standard-IA, CRR, Event Notifications).
- IPs estáticos e redirecionamento rápido de tráfego TCP entre Regiões → **Global Accelerator**, não Transfer Acceleration.

## Para explicar em voz alta (30 a 60 segundos)
"Além de guardar arquivos, o S3 pode hospedar um site estático sem servidor, que é a forma mais barata de publicar páginas simples. Se o usuário está longe do bucket, o Transfer Acceleration manda o upload pelo ponto de presença mais próximo e pela rede da AWS. Para arquivos grandes uso multiparte, que divide em partes paralelas, e é obrigatório acima de 5 GB. E para entender o uso do armazenamento, o Storage Lens é o painel e o Inventory é o relatório de objetos."

## Teste-se
**P:** Qual a forma mais simples de hospedar um site estático na AWS?
**R:** Um bucket S3 com hospedagem de site estático (com CloudFront na frente se precisar de HTTPS e baixa latência global).

**P:** Para que serve o S3 Transfer Acceleration?
**R:** Acelerar uploads de longa distância ao S3, usando os pontos de presença e a rede da AWS.

**P:** A partir de quanto o upload multiparte é obrigatório?
**R:** Acima de 5 GB (recomendado a partir de 100 MB).

**P:** Storage Lens ou Inventory: qual é o painel e qual é o relatório de objetos?
**R:** Storage Lens é o painel de métricas; Inventory é o relatório agendado de objetos e metadados.

**P:** Transfer Acceleration acelera envio ou entrega?
**R:** Envio (upload) ao S3. A entrega ao usuário é do CloudFront.

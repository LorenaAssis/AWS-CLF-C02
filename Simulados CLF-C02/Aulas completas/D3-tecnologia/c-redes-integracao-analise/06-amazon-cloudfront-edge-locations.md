# Amazon CloudFront e Edge Locations (pontos de presença)

> Domínio 3 · Tarefa 3.5 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 37 questões do banco
> Busca: CloudFront, CDN, edge location, ponto de presença, locais de borda, cache

## Em uma frase
O Amazon CloudFront é a **CDN** (Content Delivery Network, rede de distribuição de conteúdo) da AWS: guarda cópias do seu conteúdo em **edge locations** perto dos usuários para entregar com baixa latência.

## Explicando como se fosse para um amigo
Pense numa fábrica de biscoitos em São Paulo que vende para o mundo. Se cada cliente de Tóquio tivesse de esperar o caminhão sair de São Paulo, demoraria. Então a fábrica monta **mini-depósitos** em várias cidades. O primeiro cliente de Tóquio pede, o depósito busca na fábrica e **guarda uma cópia**. Os próximos clientes de Tóquio já recebem do depósito local, em segundos. Os mini-depósitos são as **edge locations**; a fábrica é a **origem** (S3, servidor web, balanceador); o CloudFront é o sistema que coordena tudo.

## Como funciona
- **Edge location (ponto de presença / local de borda):** infraestrutura da AWS **perto do usuário final**. **Não faz parte de uma Região** nem de uma AZ, e você **não roda EC2 nela**. É onde fica o cache.
- **Origem:** de onde vem o conteúdo original: bucket S3, Application Load Balancer, instância EC2 ou qualquer servidor HTTP (inclusive fora da AWS).
- **Distribuição (distribution):** a configuração do CloudFront que dá a você um endereço (`xxxx.cloudfront.net`) e liga origens e regras.
- **Cache e TTL:** o conteúdo fica na borda por um tempo (TTL). Se o objeto não está lá (cache miss), o CloudFront busca na origem. Dá para **invalidar** objetos antes do prazo.
- Entrega conteúdo **estático** (imagens, vídeos, PDFs, site) e **dinâmico** (APIs), e streaming de vídeo.
- **Segurança:** HTTPS, integra com o **AWS WAF** (regras de aplicação) e tem proteção contra DDoS com o **AWS Shield Standard** incluído. Pode restringir acesso por país (geo-restriction) e entregar conteúdo privado (URLs assinadas).
- **Origin Access Control:** deixa o bucket S3 privado, acessível só pelo CloudFront.
- O Global Accelerator também usa edge locations, mas como porta de entrada na rede da AWS, **sem cache** (veja AWS Global Accelerator).
- Existem também camadas intermediárias de cache (regional edge caches) e funções de código na borda (Lambda@Edge, CloudFront Functions).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "usuários espalhados pelo mundo", "conteúdo estático", "baixa latência" | CloudFront |
| "entregar imagens e vídeos globalmente de forma econômica" | CloudFront |
| "cache perto do usuário", "ponto de presença", "local de borda" | Edge location (CloudFront) |
| "CDN" | CloudFront |
| "reduzir carga na origem" | CloudFront (cache) |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| AWS Global Accelerator | IP estático e rede global da AWS, **sem cache**; CloudFront **guarda cópias** |
| Amazon Route 53 | Só resolve nomes (DNS); não guarda conteúdo |
| Amazon S3 Transfer Acceleration | Acelera **uploads** ao S3 |
| Amazon ElastiCache | Cache **em memória** para banco de dados, dentro da Região |
| Região / AZ | Edge location não é Região e não tem AZs |
| Amazon S3 replicação entre Regiões | Copia dados entre Regiões; não é CDN e custa mais |

## Preço e custo
- **Pay as you go:** cobra por **transferência de dados para a internet** (por GB, varia por região da borda) e por **número de requisições HTTP/HTTPS**.
- A transferência da **origem AWS para o CloudFront** não tem cobrança.
- Costuma **reduzir custo** de saída da origem (S3, EC2) e carga de servidores. Há camada gratuita.

## Segurança e responsabilidade compartilhada
- **AWS:** infraestrutura global das bordas e Shield Standard.
- **Cliente:** configurar HTTPS, WAF, restrições, políticas de cache e proteger a origem.

## O que o professor falou
🎓 **Aula 1:** CloudFront é a **CDN**, entrega site, PDF, vídeo, foto e documento com a **menor latência**, usando **pontos de presença**. Ele repetiu a pergunta do chat sobre CloudFront. Explicou o ponto de presença com o exemplo do **streaming**: se o filme não está no ponto, busca na origem e **guarda uma cópia**; o próximo recebe da borda. O ponto de presença **não faz parte da Região** (exemplo: ponto no Rio, Região do Brasil em São Paulo).
🎓 **Aula 2:** "CloudFront é o serviço de 3 letras: **CDN**." O **WAF integra com o CloudFront**, e o Shield Advanced protege o CloudFront.

## Como a prova cobra
- "Usuários pelo mundo, conteúdo estático do site, baixa latência" → **CloudFront**. Distratores: EBS, Direct Connect, Storage Gateway.
- "Entregar imagens e vídeos globalmente com custo baixo" → **CloudFront**. ⚠️ Distratores: replicação entre Regiões do S3 e PrivateLink.
- "Quais afirmações sobre edge locations estão corretas?" → CloudFront as usa para cache, e o Global Accelerator como entrada na rede. **Errado:** ser uma Região completa, guardar todos os dados do S3, rodar EC2.
- "Terabytes de dados com internet lenta para o S3" → **Snowball Edge**. CloudFront é distrator: não move grandes volumes.

## Para explicar em voz alta (30 a 60 segundos)
"O CloudFront é a CDN da AWS. Ele guarda cópias do meu conteúdo em pontos de presença espalhados pelo mundo. Quando um usuário pede um vídeo, se o ponto mais próximo já tem, entrega na hora; se não, busca na origem, entrega e guarda. Resultado: menos latência e menos carga no meu servidor. O ponto de presença não é uma Região. E o CloudFront trabalha junto com o WAF e o Shield para proteger."

## Teste-se
**P:** O que é uma edge location?
**R:** Local da AWS perto do usuário que guarda cache. Não é Região nem AZ.

**P:** O que acontece se o objeto não está no cache da borda?
**R:** O CloudFront busca na origem, entrega ao usuário e guarda uma cópia.

**P:** Quais origens o CloudFront aceita?
**R:** S3, ALB, EC2 e servidores HTTP em geral.

**P:** CloudFront ou Global Accelerator para cache de conteúdo?
**R:** CloudFront. O Global Accelerator não faz cache.

**P:** Como o CloudFront é cobrado?
**R:** Por transferência de dados para a internet e por número de requisições.

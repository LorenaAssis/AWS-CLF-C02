# Cobrança de armazenamento e transferência de dados (S3, EBS, entrada, saída, entre Regiões e AZs)

> Domínio 4 · Tarefa 4.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em cerca de 8 questões diretas do banco
> Busca: transferência de dados, data transfer, saída para a internet, entre Regiões, mesma AZ, S3 classes, EBS, preço por Região

## Em uma frase
Guardar dados custa por GB por mês, entrar dados na AWS é grátis, e sair para a internet ou cruzar Regiões e AZs costuma ser cobrado.

## Explicando como se fosse para um amigo
É a **taxa de armazém e frete**. A AWS cobra o aluguel do espaço (GB por mês). Receber mercadoria no armazém é de graça (entrada). Mas entregar para fora (saída para internet) paga frete, e mandar de um armazém para outro (entre Regiões) também. Entre prateleiras do mesmo galpão (AZs) há uma taxinha pequena. Entender isso evita susto na fatura.

## Como funciona
**Armazenamento**
- **Amazon S3:** cobra por **GB armazenado por mês** (varia por classe), por **requisições** e por **recuperação** nas classes frias. Quanto mais fria a classe, mais barato guardar, mas com **tempo mínimo de armazenamento** e recuperação cobrada ou lenta. Classes, do mais caro ao mais barato: Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, Glacier Instant Retrieval, Glacier Flexible Retrieval, Glacier Deep Archive.
- **Amazon EBS:** cobra o **tamanho provisionado** (GB por mês), **usado ou não**, mais IOPS/throughput provisionados em alguns tipos. **Snapshots** cobram pelo espaço que ocupam (guardados no S3).
- Armazenar um volume parado continua custando.

**Transferência de dados**
| Tipo de tráfego | Cobrança |
|---|---|
| **Entrada** (internet para a AWS) | **Grátis** (geral) |
| **Saída** (AWS para a internet) | **Cobrada** por GB (com franquia gratuita de 100 GB por mês, somada entre serviços e Regiões) |
| **Entre Regiões** | **Cobrada** |
| **Entre AZs** da mesma Região | **Cobrança pequena** |
| **Mesma AZ**, por IP privado | **Grátis** |
| De EC2 para S3 na mesma Região | Grátis |
| Origem para o CloudFront | Grátis; o CloudFront cobra a saída dele |

- **Preço por Região:** o mesmo serviço custa valores diferentes em cada Região (impostos, energia, escala). Escolha a Região por latência, compliance e depois custo.
- Dispositivos Snow: a transferência do dispositivo para o S3 é gratuita (como cai no banco).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "dados entrando na AWS" | Grátis |
| "dados saindo para a internet" | Cobrado |
| "mover dados entre duas Regiões" | Cobrado |
| "volume EBS não usado" | Continua cobrando o provisionado |
| "arquivar por anos, menor custo" | S3 Glacier Deep Archive |
| "acesso imprevisível" | S3 Intelligent-Tiering |

## Não confunda com
| Termo | Diferença que decide |
|---|---|
| Entrada x saída | Entrada é grátis; saída é cobrada |
| Entre AZs x mesma AZ | Entre AZs cobra pouco; mesma AZ por IP privado é grátis |
| EBS provisionado x usado | EBS cobra o tamanho **provisionado**, S3 cobra o que está **armazenado** |
| Classe fria x quente | Guardar é barato na fria, recuperar custa e demora |

## Preço e custo
- **Para economizar:** classe de S3 certa para o padrão de acesso (veja também: Amazon S3 classes, no domínio de serviços de armazenamento), regras de ciclo de vida, apagar volumes e snapshots órfãos, usar CloudFront para reduzir saída, manter serviços que conversam muito na mesma Região (e AZ quando possível).
- Replicar dados entre Regiões aumenta o custo (armazenamento duplicado mais transferência).
- Os valores exatos mudam; para a prova, o que importa é saber **o que é gratuito e o que é cobrado**.

## O que o professor falou
🎓 **Aula 4:** tratou o S3 (classes: da mais quente/cara para a mais fria/barata; Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, Glacier Instant Retrieval, Flexible Retrieval e Deep Archive; ciclo de vida de notas fiscais por 5 anos) e fez a **errata do EBS**: dá para reduzir um volume criando um menor, anexando, sincronizando e excluindo o antigo. Sobre transferência de entrada/saída, ele não detalhou na live.

## Como a prova cobra
- **Dados saindo para a internet** → saída cobrada, entrada gratuita (Simulado 3). Distrator: "ambas gratuitas" ou "ambas cobradas".
- **Mover dados entre duas Regiões com frequência** → há cobrança por transferência entre Regiões.
- **Quais afirmações corretas (duas)** → entrada geralmente grátis; saída geralmente cobrada.
- **Snowball Edge:** gratuito é a transferência do dispositivo para o S3.
- ⚠️ Pegadinha: achar que "mesma Região" é sempre grátis.

## Para explicar em voz alta (30 a 60 segundos)
"Na AWS, trazer dados é de graça, mas tirar custa. Entrada é grátis; saída para a internet é cobrada, e entre Regiões também. Entre AZs da mesma Região a cobrança é pequena, e na mesma AZ por IP privado é grátis. O armazenamento cobra por GB por mês: o S3 pelo que guardo e o EBS pelo que provisiono, mesmo que eu não use."

## Teste-se
**P:** Entrada de dados na AWS é cobrada?
**R:** Em geral não, é gratuita.

**P:** E a transferência entre Regiões?
**R:** É cobrada.

**P:** O EBS cobra pelo que usa ou pelo que provisiona?
**R:** Pelo que provisiona.

**P:** O preço de um serviço é igual em todas as Regiões?
**R:** Não, varia por Região.

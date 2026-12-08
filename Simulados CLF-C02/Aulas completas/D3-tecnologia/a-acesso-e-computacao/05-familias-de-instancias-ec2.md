# Famílias de instâncias EC2 e como escolher

> Domínio 3 · Tarefa 3.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em ~8 questões do banco
> Busca: otimizada para computação, otimizada para memória, otimizada para armazenamento, computação acelerada, uso geral, GPU, HPC, IOPS, família de instância

## Em uma frase
As instâncias EC2 são agrupadas em famílias, cada uma com a proporção certa de CPU, memória, disco e rede para um tipo de trabalho.

## Explicando como se fosse para um amigo
É como escolher um veículo. Para o dia a dia, um carro comum (**uso geral**). Para correr, um carro com motor potente (**computação**). Para carregar muita coisa de uma vez, um caminhão com baú enorme (**memória**). Para um depósito com entra e sai o tempo todo, um galpão com muitas portas (**armazenamento**). Para trabalho especial, como renderizar vídeo ou treinar IA, uma máquina com placa de vídeo (**computação acelerada**).

O problema que resolve: escolher o tipo errado ou paga a mais (sobra recurso) ou trava (falta recurso). Você não decora letras, entende **qual recurso o trabalho consome mais**.

## Como funciona
| Família | Recurso em destaque | Letras comuns | Cargas típicas |
|---|---|---|---|
| **Uso geral** | equilíbrio entre CPU, memória e rede | M, T (T = desempenho "em rajada") | servidor web, app, ambiente de teste, banco pequeno |
| **Otimizada para computação** | **CPU** potente | C | processamento em lote, **HPC**, modelagem científica, servidores web de alto desempenho, jogos |
| **Otimizada para memória** | muita **RAM** | R, X | banco de dados **em memória**, grandes caches, análise de big data em RAM |
| **Otimizada para armazenamento** | **disco local rápido, IOPS alto** | I, D | banco **NoSQL** com muita leitura/gravação, data warehouse, sistema de arquivos distribuído |
| **Computação acelerada** | **GPU** e aceleradores | P, G, Inf, Trn | **machine learning**, renderização gráfica, streaming de vídeo, cálculo de alta precisão |

- Lendo o nome `c5.xlarge`: **c** = família (computação), **5** = geração, **xlarge** = tamanho. Gerações mais novas costumam render mais pelo mesmo preço.
- Sufixo **g** (ex.: `m6g`) indica processador **AWS Graviton** (Arm), com boa relação preço-desempenho.
- **Tamanho** (nano até xlarge e maiores) define vCPUs, memória e banda dentro da mesma família.
- O ajuste de tamanho ao uso real chama-se **rightsizing** (dimensionamento correto); o **AWS Compute Optimizer** recomenda isso. Veja 19-savings-plans-compute-optimizer.
- Escalar "para cima" (instância maior) é **vertical**; adicionar mais instâncias é **horizontal** (veja 09-ec2-auto-scaling).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "servidor web de teste", "equilibrado", "uso diverso" | Uso geral |
| "HPC", "alto desempenho", "lote", "modelagem científica", "muita CPU" | Otimizada para computação |
| "banco de dados em memória", "grande quantidade de RAM" | Otimizada para memória |
| "IOPS", "alta taxa de leitura e gravação", "baixa latência de disco", "NoSQL", "data warehouse" | Otimizada para armazenamento |
| "GPU", "unidades de processamento gráfico", "machine learning", "renderização" | Computação acelerada |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Computação x Acelerada | Computação = muita **CPU**. Acelerada = **GPU**. Atenção: o professor classificou GPU em computação; na prova atual o certo é **computação acelerada** (veja "O que o professor falou") |
| Memória x Armazenamento | Memória: dados na **RAM**. Armazenamento: dados no **disco local** com IOPS alto |
| Uso geral x Computação | Uso geral é equilibrado; computação especializa em CPU |
| Família x modelo de compra | Família é **o tipo da máquina**. Modelo de compra (On-Demand, Spot...) é **como se paga** |
| Vertical x horizontal | Trocar para tipo maior = vertical. Mais instâncias = horizontal (Auto Scaling) |

## Preço e custo
O preço depende da família, da geração, do tamanho, do sistema operacional e da Região. Máquinas com GPU ou muita memória custam mais. Pagar por uma família acima da necessidade é desperdício; por isso o rightsizing. Detalhes de preço no Domínio 4.

## Segurança e responsabilidade compartilhada
Não muda por família: no EC2 o cliente cuida do SO e das aplicações, a AWS do hardware.

## O que o professor falou
🎓 **Aula 1:** "conheça as **famílias**, não as letras". Questões dele: servidor web de teste → **uso geral**; data lake com **HPC** → **otimizada para computação**; banco com **alto IOPS** e baixa latência de disco → **otimizada para armazenamento**. Ele incluiu **GPU** em computação. ⚠️ Cuidado: a documentação da AWS e o banco de questões tratam GPU como **computação acelerada**; se as alternativas trouxerem as duas, escolha **acelerada** para GPU e **computação** para HPC e muita CPU. O nome `t2.2xlarge`: família, geração, tamanho.

## Como a prova cobra
- Banco em memória com muita RAM → **otimizada para memória**.
- Lote, modelagem científica, servidor web de alto desempenho, muita CPU → **otimizada para computação**.
- NoSQL com muita leitura e gravação; data warehouse; sistemas de arquivos distribuídos → **otimizada para armazenamento** (duas respostas certas na questão "escolha duas").
- Carga com **GPU** → **computação acelerada** (distratores: armazenamento, computação, uso geral).
- Pegadinha: ⚠️ "intensivo em computação **que usa GPUs**" distrai com "otimizada para computação".

## Para explicar em voz alta (30 a 60 segundos)
"As instâncias EC2 vêm em famílias conforme o recurso principal. Uso geral é o equilibrado, bom para servidor web e teste. Computação é para muita CPU, como processamento em lote. Memória é para muita RAM, como banco em memória. Armazenamento é para disco rápido com IOPS alto, como NoSQL. E computação acelerada tem GPU, para machine learning e renderização. Eu não decoro a letra, eu olho o que a carga consome mais."

## Teste-se
**P:** Qual família para banco de dados em memória?
**R:** Otimizada para memória.

**P:** Qual família para uma carga com GPU?
**R:** Computação acelerada.

**P:** O que o "g" em `m6g` indica?
**R:** Processador Graviton (Arm).

**P:** Banco NoSQL com muita leitura e gravação em disco. Que família?
**R:** Otimizada para armazenamento.

**P:** Qual família é a mais equilibrada para um servidor web de teste?
**R:** Uso geral.

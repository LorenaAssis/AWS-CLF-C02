# SQS x SNS x EventBridge x Step Functions: aplicações desacopladas (acoplamento fraco)

> Domínio 3 · Tarefa 3.8 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 18 questões do banco (termo SQS; SNS em 13, EventBridge em 8, Step Functions em 8)
> Busca: SQS, SNS, EventBridge, Step Functions, desacoplar, acoplamento fraco, pouco acoplada, mensageria

## Em uma frase
Em uma arquitetura **desacoplada**, as partes não dependem umas das outras para funcionar; SQS (enfileirar), SNS (avisar), EventBridge (reagir a evento) e Step Functions (orquestrar etapas) são as ferramentas para isso.

## Explicando como se fosse para um amigo
**Acoplamento forte** é uma **fila de bucket brigade** onde cada pessoa entrega o balde direto para a próxima: se uma para, todas param. **Acoplamento fraco** é colocar **caixas intermediárias** entre as pessoas: quem entrega deixa na caixa e vai embora; quem recebe pega quando puder. Se uma pessoa some, as outras continuam.

Os quatro serviços são tipos de "caixa intermediária", cada um com um verbo:
- **SQS = ENFILEIRAR** (a caixa que guarda).
- **SNS = AVISAR** (o megafone que fala com todos).
- **EventBridge = REAGIR a evento** (o porteiro com lista de regras).
- **Step Functions = ORQUESTRAR etapas** (o maestro).

## Como funciona
**Por que desacoplar**
- Uma parte pode **falhar, ficar lenta ou ser atualizada** sem derrubar as outras.
- Cada parte **escala sozinha**.
- Aguenta **picos** (a fila absorve).
- Alinha-se ao pilar **Confiabilidade** do Well-Architected.

**Resumo de cada um**
- **SQS:** fila, **pull**, guarda as mensagens (padrão 4 dias), Standard ou FIFO.
- **SNS:** pub/sub, **push**, entrega na hora a vários assinantes (e-mail, SMS, Lambda, SQS). Não guarda.
- **EventBridge:** barramento de eventos, **regras** filtram e direcionam eventos de serviços AWS, apps e SaaS. Também agenda.
- **Step Functions:** **fluxo** visual com etapas em ordem, decisões, paralelo e tratamento de erros.

**Combinação clássica (fan-out):** um pedido gera uma mensagem no **SNS**, que entrega a **três filas SQS** (cobrança, estoque, e-mail). Cada fila é processada no seu ritmo.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "fila", "desacoplar", "não perder mensagem", "FIFO" | SQS |
| "notificar", "e-mail ou SMS", "vários assinantes", "pub/sub" | SNS |
| "reagir a um evento", "regra", "agendar", "eventos de SaaS" | EventBridge |
| "orquestrar", "fluxo de trabalho com várias etapas" | Step Functions |
| "arquitetura pouco acoplada" | SQS, SNS, EventBridge, Step Functions (os quatro servem) |

## Não confunda com (comparativo)
| | SQS | SNS | EventBridge | Step Functions |
|---|---|---|---|---|
| Verbo | Enfileirar | Avisar | Reagir | Orquestrar |
| Modelo | **Pull** | **Push** | Push por **regras** | Fluxo controlado |
| Guarda a mensagem? | **Sim** | Não | Não (só replay opcional) | Guarda o estado da execução |
| Destinatários | 1 consumidor por mensagem | **Muitos** assinantes | Muitos alvos por regra | Etapas definidas |
| Ordem | FIFO opcional | Padrão sem ordem | Sem garantia de ordem | **Ordem definida** pelo fluxo |
| Exemplo | Fila de pedidos | Alerta ao time | "EC2 foi encerrada" | Aprovação de crédito em 5 etapas |

**Outros serviços que confundem:**
| Serviço | Diferença |
|---|---|
| Amazon MQ | Mensageria compatível com protocolos antigos (migração de legado) |
| Amazon Kinesis | **Fluxo contínuo** de dados para análise em tempo real |
| Amazon SES | Envio de **e-mail** |
| AWS Batch | Lotes de computação |

## Preço e custo
Todos são **pay as you go** e serverless: SQS e SNS por milhão de requisições/publicações; EventBridge por milhão de eventos personalizados; Step Functions por transição de estado. Nenhum cobra por capacidade ociosa.

## Segurança e responsabilidade compartilhada
A AWS opera a infraestrutura; o cliente controla permissões (IAM, políticas de fila/tópico/barramento), criptografia e o conteúdo das mensagens.

## O que o professor falou
🎓 **Aula 2:** CloudWatch e Config notificam o administrador via **SNS**.
🎓 **Aula 4:** Budgets envia alertas por e-mail ou **SNS**.
Os demais serviços e o conceito de acoplamento fraco não foram tratados nas aulas.

## Como a prova cobra
- "Filas totalmente gerenciadas para desacoplar" → **SQS** (distratores: SNS, Step Functions, EventBridge).
- "Rotear eventos de AWS e SaaS por regras" → **EventBridge**.
- "Notificar assinantes por e-mail/SMS **e** orquestrar fluxo (duas)" → **SNS + Step Functions**.
- "Arquitetura pouco acoplada (duas)" → **SQS + Step Functions** (distratores: WorkSpaces, Connect, Trusted Advisor).
- "Microsserviços desacoplados que escalam de forma independente" → **SQS**. ⚠️ Distratores: Fargate, Lambda, SNS.
- ⚠️ Regra para não errar: a questão com **"enviar/guardar para depois"** é SQS; **"avisar muita gente"** é SNS; **"se acontecer X, faça Y"** é EventBridge; **"etapas em sequência"** é Step Functions.

## Para explicar em voz alta (30 a 60 segundos)
"Desacoplar é fazer as partes de uma aplicação não dependerem umas das outras. Para isso uso um verbo para cada serviço: SQS enfileira, e o consumidor busca no ritmo dele; SNS avisa vários destinos de uma vez; EventBridge reage a eventos com regras; Step Functions orquestra uma sequência de etapas. Combinados, uma parte pode falhar ou ficar lenta sem derrubar as outras."

## Teste-se
**P:** O que é acoplamento fraco?
**R:** Quando os componentes se comunicam por intermediários e não dependem diretamente uns dos outros.

**P:** Qual é o verbo de cada serviço?
**R:** SQS enfileira, SNS avisa, EventBridge reage, Step Functions orquestra.

**P:** Qual guarda as mensagens até alguém buscar?
**R:** SQS.

**P:** Qual entrega a mesma mensagem a vários assinantes na hora?
**R:** SNS.

**P:** O que é fan-out?
**R:** Um tópico SNS entregando para várias filas SQS.

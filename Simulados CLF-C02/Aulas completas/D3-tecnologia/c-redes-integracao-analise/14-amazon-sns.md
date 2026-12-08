# Amazon SNS (Simple Notification Service): notificações pub/sub

> Domínio 3 · Tarefa 3.8 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 13 questões do banco
> Busca: SNS, Simple Notification Service, tópico, notificação, publish subscribe, fan-out, SMS

## Em uma frase
O Amazon SNS é um serviço de **mensagens publicar/assinar (pub/sub)** que **empurra** uma mensagem, na hora, para vários destinos ao mesmo tempo: e-mail, SMS, notificações push, filas SQS, funções Lambda e endpoints HTTP.

## Explicando como se fosse para um amigo
É como um **grupo de avisos** de condomínio. Alguém da portaria escreve **uma vez** ("falta de água amanhã") e a mensagem chega a **todos os moradores inscritos**, cada um pelo canal que escolheu: WhatsApp, SMS, e-mail. Quem escreve não precisa saber quantos moradores há nem como cada um recebe. Se alguém se inscreve depois, recebe os avisos novos (não os antigos).

Resolve o problema de **notificar muitas pessoas ou sistemas** sem ter de chamar um por um.

## Como funciona
- **Tópico (topic):** o "canal" onde a mensagem é publicada.
- **Publisher:** quem publica (um serviço da AWS, seu app, uma pessoa).
- **Subscriber (assinante):** quem recebe. Tipos: **e-mail, SMS, push móvel, SQS, Lambda, HTTP/S, Amazon Data Firehose**.
- **Modelo push (empurrar):** o SNS entrega **na hora** a todos os assinantes.
- **Fan-out:** um tópico SNS entregando a mesma mensagem a **várias filas SQS**, para processamentos paralelos. É um padrão clássico (SNS + SQS).
- **Não guarda mensagens** para consumo posterior: se o assinante não está disponível, há tentativas de reenvio, mas o SNS **não é uma fila**.
- Há tópicos **Standard** e **FIFO**.
- Usado por outros serviços para **alertar**: o **CloudWatch** (alarmes), o **AWS Config**, o **AWS Budgets** e o **EventBridge** podem notificar via SNS.
- Totalmente gerenciado e **serverless**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "notificar vários assinantes por e-mail e SMS" | SNS |
| "enviar mensagens de texto e e-mail de aplicativos distribuídos" | SNS |
| "pub/sub", "tópico", "fan-out" | SNS |
| "alarme do CloudWatch avisa o administrador" | SNS |
| "alerta de orçamento por e-mail ou SNS" | SNS |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Amazon SQS | SQS **guarda** na fila até alguém buscar (pull); SNS **empurra** a todos (push) |
| Amazon SES | SES envia **e-mail** (marketing, transacional) em escala; SNS notifica por vários canais, inclusive SMS |
| Amazon EventBridge | Roteia eventos por **regras** com filtros e agenda; SNS é distribuição simples |
| Amazon Connect | Central de atendimento; já apareceu junto com SNS e SES como distratores |
| AWS Step Functions | Orquestra etapas; não notifica por padrão |

Veja também: SQS x SNS x EventBridge x Step Functions.

## Preço e custo
- **Pay as you go:** por **milhão de publicações** e pelas **entregas** (varia por tipo: e-mail, SMS, HTTP, push).
- **SMS** costuma ser o item mais caro e varia por país.
- Há camada gratuita mensal.

## Segurança e responsabilidade compartilhada
- **AWS:** infraestrutura e entrega.
- **Cliente:** políticas de acesso do tópico (quem publica e assina), criptografia e a lista de assinantes (não enviar dados sensíveis a destinos indevidos).

## O que o professor falou
🎓 **Aula 2:** o **CloudWatch** dispara alarmes que podem **notificar via SNS**; o **AWS Config** também trabalha com **SNS** para notificar o administrador.
🎓 **Aula 4:** o **AWS Budgets** envia alertas por **e-mail** (de vários colegas) ou usa **SNS**.
O professor não detalhou o serviço em si.

## Como a prova cobra
- "Notificar vários assinantes por e-mail e SMS e orquestrar fluxo com várias etapas (duas)" → **SNS e Step Functions**.
- "Qual serviço envia mensagens de texto e e-mail de aplicativos distribuídos?" → **SNS**. ⚠️ O distrator tentador é o SES (só e-mail).
- "Central de atendimento por chamadas e chat" → **Amazon Connect**. SNS e SES são distratores.
- "Alarme de CPU alta que avisa a equipe" → **CloudWatch + SNS**.
- "Fila FIFO entre componentes" → SQS, **não** SNS.

## Para explicar em voz alta (30 a 60 segundos)
"O SNS é um sistema de avisos: eu publico uma mensagem num tópico, e todos os assinantes recebem na hora, cada um pelo seu canal, que pode ser e-mail, SMS, uma fila SQS ou uma função Lambda. Ele empurra a mensagem, não guarda. É usado, por exemplo, pelo CloudWatch para avisar a equipe quando um alarme dispara."

## Teste-se
**P:** SNS é push ou pull?
**R:** Push: empurra a mensagem aos assinantes.

**P:** O que é fan-out?
**R:** Um tópico SNS entregando a mesma mensagem para várias filas SQS, ou outros destinos, ao mesmo tempo.

**P:** Quais destinos o SNS suporta?
**R:** E-mail, SMS, push móvel, SQS, Lambda e HTTP/S.

**P:** O SNS guarda mensagens para alguém buscar depois?
**R:** Não. Para isso existe o SQS.

**P:** Que serviços usam o SNS para avisar?
**R:** CloudWatch, AWS Config, AWS Budgets, entre outros.

# Amazon EventBridge

> Domínio 3 · Tarefa 3.8 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 8 questões do banco
> Busca: EventBridge, CloudWatch Events, barramento de eventos, event bus, regra, evento

## Em uma frase
O Amazon EventBridge (antigo **CloudWatch Events**) é um **barramento de eventos** serverless que recebe eventos de serviços da AWS, de aplicações próprias e de SaaS e os **roteia por regras** para os destinos certos.

## Explicando como se fosse para um amigo
Pense num **porteiro inteligente** que recebe todos os avisos do prédio ("a água acabou", "o elevador parou", "chegou encomenda") e tem uma lista de regras: "se for encomenda, chama o morador do 12; se for elevador, aciona a manutenção". Ninguém precisa avisar cada pessoa: os eventos acontecem e o porteiro **reage**, direcionando cada um.

O problema resolvido: **reagir automaticamente a acontecimentos** (uma instância EC2 foi desligada, um arquivo chegou no S3, um pagamento foi aprovado no sistema de um parceiro) e **agendar tarefas**, sem código de "vigia".

## Como funciona
- **Evento:** um registro de que algo aconteceu (em JSON).
- **Event bus (barramento):** por onde os eventos chegam. Há o barramento **padrão** (eventos dos serviços da AWS), **personalizados** (suas aplicações) e de **parceiros** (aplicações SaaS, como Zendesk ou Datadog).
- **Regra (rule):** filtro que diz "eventos assim vão para tal destino".
- **Alvo (target):** quem recebe: Lambda, SQS, SNS, Step Functions, Kinesis, outro barramento e mais.
- **Agendamento:** regras com **cron** ou intervalo (ex.: "todo dia às 2h, rode esta Lambda"). Existe também o EventBridge Scheduler.
- Característica: arquitetura **orientada a eventos**, com **baixo acoplamento**: quem gera o evento não conhece quem reage.
- Outros recursos: schema registry (catálogo dos formatos de eventos), arquivamento e replay de eventos, e Pipes.
- Totalmente gerenciado e **serverless**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "rotear eventos de serviços da AWS e SaaS para destinos diferentes com base em regras" | EventBridge |
| "identificar quando uma instância EC2 foi encerrada" | EventBridge |
| "reagir a um evento", "regra" | EventBridge |
| "agendar", "cron", "executar toda noite" | EventBridge (agendamento) |
| "eventos de aplicações SaaS" | EventBridge |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Amazon SQS | **Guarda** mensagens numa fila; EventBridge **roteia** eventos por regras |
| Amazon SNS | Distribui a **todos** os assinantes de um tópico; EventBridge **filtra** por conteúdo e liga a muitos serviços e SaaS |
| AWS Step Functions | **Orquestra** etapas em ordem; EventBridge dispara, e a Step Functions executa o fluxo |
| AWS CloudTrail | **Registra** chamadas de API (auditoria); EventBridge **reage** a eventos |
| Amazon CloudWatch | Métricas, logs e alarmes; EventBridge é o antigo "CloudWatch Events" |
| AWS Security Hub | Agrega **achados de segurança** (distrator na prova) |

Veja também: SQS x SNS x EventBridge x Step Functions.

## Preço e custo
- Eventos de **serviços da AWS** no barramento padrão: **gratuitos**.
- Eventos **personalizados, de parceiros SaaS** e de outras contas: cobrança **por milhão de eventos** publicados.
- Replay e arquivamento têm cobrança própria.

## Segurança e responsabilidade compartilhada
- **AWS:** a operação do barramento.
- **Cliente:** as regras, as permissões do IAM para quem publica e para os alvos, e o que cada evento aciona.

## Como a prova cobra
- "Qual serviço roteia eventos de serviços da AWS e de aplicações SaaS com base em regras?" → **EventBridge**. ⚠️ Distratores: Step Functions, SQS, Config.
- "Qual serviço identifica quando uma instância EC2 foi encerrada?" → **EventBridge**. Distratores: IAM, CloudTrail, Compute Optimizer.
- "Agregar alertas de vários serviços e produtos de parceiros num formato padrão" → **Security Hub**; o EventBridge é distrator.
- "Integrar APIs do Salesforce com aplicativos de negócio da forma mais rápida" → **AppFlow**; EventBridge e SNS são distratores. Veja Amazon MQ e Amazon AppFlow.
- ⚠️ "Qual serviço oferece filas...?" traz o EventBridge como opção errada.

## Para explicar em voz alta (30 a 60 segundos)
"O EventBridge é o barramento de eventos da AWS. Quando algo acontece, como uma instância ser desligada ou um evento de um sistema parceiro, ele recebe o evento, olha as regras e manda para o destino certo: uma Lambda, uma fila, um fluxo do Step Functions. Também agenda tarefas, como um cron na nuvem. A vantagem é que quem gera o evento não precisa conhecer quem reage."

## Teste-se
**P:** Qual era o nome antigo do EventBridge?
**R:** Amazon CloudWatch Events.

**P:** O que é uma regra no EventBridge?
**R:** Um filtro que define quais eventos vão para quais destinos.

**P:** Ele recebe eventos de SaaS?
**R:** Sim, por barramentos de parceiros.

**P:** Como agendar uma tarefa diária?
**R:** Com uma regra agendada (cron) do EventBridge.

**P:** EventBridge ou SQS para "guardar para processar depois"?
**R:** SQS.

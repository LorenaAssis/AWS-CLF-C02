# AWS Step Functions

> Domínio 3 · Tarefa 3.8 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 8 questões do banco
> Busca: Step Functions, workflow, fluxo de trabalho, orquestração, máquina de estados

## Em uma frase
O AWS Step Functions é um serviço serverless de **orquestração**: você desenha um fluxo visual com várias etapas, e ele executa uma após a outra, cuidando de erros, esperas e decisões.

## Explicando como se fosse para um amigo
Pense numa **receita de bolo** com ordem: bater ovos, misturar farinha, assar, esperar esfriar, cobrir. Se uma etapa falha (o forno desligou), alguém precisa decidir: tentar de novo ou desistir. O Step Functions é o **cozinheiro-chefe** que acompanha a receita, chama cada ajudante na hora certa e sabe o que fazer se algo dá errado. Cada ajudante pode ser uma função Lambda, um serviço da AWS ou um robô de outro sistema.

Resolve o problema de **coordenar muitas tarefas** (aprovação de pedido, processamento de imagem, fluxo de cadastro) sem escrever código complicado para controlar a sequência.

## Como funciona
- **Máquina de estados (state machine):** a definição do fluxo, escrita em JSON (Amazon States Language) ou montada no **editor visual** (arrastar e soltar).
- **Estados:** cada passo. Tipos comuns: tarefa (task), escolha (choice, if/else), paralelo (parallel), espera (wait), sucesso/falha.
- **Integrações:** liga com AWS Lambda e com **centenas de serviços da AWS** (SQS, SNS, DynamoDB, ECS, Glue, SageMaker e outros) diretamente.
- **Tratamento de erros:** **retentativas** automáticas (retry) e **captura** de falhas (catch).
- **Dois tipos de fluxo:** **Standard** (longa duração, até um ano, execução com garantia "exatamente uma vez") e **Express** (alto volume e curta duração, até 5 minutos, com garantia "pelo menos uma vez").
- **Visual:** mostra o andamento de cada execução em um diagrama, o que facilita descobrir onde parou.
- **Serverless:** sem servidores; escala sozinho.
- **Arquitetura desacoplada:** cada etapa é um componente independente.
- Pode **esperar aprovação humana** (padrão de callback).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "orquestrar um fluxo de trabalho com várias etapas" | Step Functions |
| "workflow", "coordenar funções Lambda em sequência" | Step Functions |
| "lidar com falhas e novas tentativas entre etapas" | Step Functions |
| "arquitetura pouco acoplada" (junto com SQS) | Step Functions e SQS |
| "fluxo visual" | Step Functions |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Amazon SQS | **Guarda** mensagens; não controla a ordem de etapas |
| Amazon SNS | **Avisa** assinantes; não orquestra |
| Amazon EventBridge | **Reage** a eventos e os roteia; Step Functions **executa** o fluxo |
| AWS Batch | Executa **trabalhos em lote** de computação (centenas de milhares de jobs), não um fluxo de etapas |
| AWS CodePipeline | Fluxo de **CI/CD** (entrega de software) |
| AWS Lambda | Uma função só; o Step Functions encadeia várias |

Veja também: SQS x SNS x EventBridge x Step Functions.

## Preço e custo
- **Standard:** cobrança por **transição de estado** (cada passo executado), com camada gratuita mensal.
- **Express:** cobrança por número de execuções, duração e memória.
- Sem custo de infraestrutura parada.

## Segurança e responsabilidade compartilhada
- **AWS:** operação do serviço e disponibilidade.
- **Cliente:** permissões do IAM para o fluxo e para os serviços que ele chama, e a lógica do próprio fluxo.

## Como a prova cobra
- "Notificar vários assinantes por e-mail e SMS e orquestrar um fluxo com várias etapas (duas)" → **SNS e Step Functions**.
- "Quais serviços dão uma arquitetura pouco acoplada? (duas)" → **Step Functions e SQS**. Distratores: WorkSpaces, Connect, Trusted Advisor.
- "Planejar e executar centenas de milhares de trabalhos de computação" → **AWS Batch**. ⚠️ Step Functions e SQS são distratores.
- "Qual serviço oferece **filas** gerenciadas?" → **SQS**; o Step Functions aparece como opção errada.

## Para explicar em voz alta (30 a 60 segundos)
"O Step Functions é o maestro dos meus processos. Eu desenho o fluxo, como validar pedido, cobrar, enviar e avisar, e ele chama cada etapa na ordem, repete se der erro e mostra num diagrama onde cada execução está. Cada etapa pode ser uma Lambda ou outro serviço da AWS. Não cuido de servidor, e as partes ficam independentes."

## Teste-se
**P:** O que o Step Functions faz?
**R:** Orquestra fluxos de trabalho com várias etapas.

**P:** Como o fluxo é definido?
**R:** Em uma máquina de estados, em JSON ou no editor visual.

**P:** Como lida com falhas?
**R:** Com retentativas e captura de erros.

**P:** Como o Standard é cobrado?
**R:** Por transição de estado.

**P:** Step Functions ou SQS para guardar mensagens?
**R:** SQS. O Step Functions coordena a ordem das etapas.

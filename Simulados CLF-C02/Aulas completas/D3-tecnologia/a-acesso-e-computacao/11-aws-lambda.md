# AWS Lambda

> Domínio 3 · Tarefa 3.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em ~36 questões do banco que citam Lambda (muitas como alternativa)
> Busca: Lambda, função Lambda, serverless, sem servidor, sob demanda, evento, 15 minutos

## Em uma frase
O AWS Lambda **executa o seu código em resposta a eventos**, sem você provisionar nem gerenciar servidores, e você paga só pelo tempo de execução.

## Explicando como se fosse para um amigo
EC2 é alugar um carro. Lambda é **pegar um táxi só para a corrida**: você diz o destino (o código), ele chega, faz o trabalho e vai embora. Você paga pela corrida, não pelo carro parado na garagem.

O problema que resolve: muita tarefa pequena (gerar miniatura quando chega uma foto, processar um pedido, responder uma API) não justifica um servidor ligado 24 horas. No Lambda você só sobe a função. A AWS cuida do servidor, do sistema operacional, dos patches e de escalar de 1 para milhares de execuções ao mesmo tempo.

## Como funciona
- **Função**: seu código (Python, Node.js, Java, .NET, Go, Ruby, ou contêiner) com memória e tempo configurados.
- **Gatilhos (triggers)**: o evento que dispara a função, como um arquivo chegar no **S3**, uma requisição no **API Gateway**, uma mensagem no **SQS** ou **SNS**, uma mudança no **DynamoDB**, um agendamento do **EventBridge**.
- **Limite de tempo**: no máximo **15 minutos por execução**. Processo longo e contínuo não é Lambda.
- **Memória**: você escolhe (de 128 MB até cerca de 10 GB); a CPU cresce junto com a memória.
- **Escala automática** e alta disponibilidade já incluídas, em várias AZs.
- **Sem estado (stateless)**: não guarde dados na função entre execuções; use S3, DynamoDB etc.
- **Cold start**: a primeira execução depois de um tempo parado pode demorar um pouco mais.
- **Permissões**: a função usa uma **role do IAM** para acessar outros serviços.
- É um serviço **serverless** (veja 12-computacao-sem-servidor).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "executar código sem provisionar ou gerenciar servidores" | AWS Lambda |
| "em resposta a eventos", "quando um arquivo chegar no S3" | AWS Lambda |
| "pagar apenas pelo tempo de computação usado" | AWS Lambda |
| "função", "API REST que aciona funções" | Lambda + API Gateway |
| "processo que roda 5 horas" | **Não** é Lambda (limite de 15 min): EC2 ou Batch |
| "controle do sistema operacional" | **Não** é Lambda: EC2 |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Lambda x EC2 | Lambda: sem servidor, curta, orientada a evento. EC2: você gerencia, serve para execuções longas e controle total |
| Lambda x Fargate | Lambda roda **funções**. Fargate roda **contêineres** sem servidor |
| Lambda x Elastic Beanstalk | Beanstalk implanta uma **aplicação web inteira** (com EC2 por baixo). Lambda roda **funções** |
| Lambda x API Gateway | API Gateway **expõe a API**; Lambda **executa o código** por trás |
| Lambda x Step Functions | Step Functions **orquestra** vários passos e funções em um fluxo |
| Lambda x Batch | Batch para **grandes lotes demorados**; Lambda para tarefas curtas |

## Preço e custo
Paga-se por **número de requisições** e por **duração da execução** (tempo multiplicado pela memória configurada, medido em milissegundos). **Código parado não custa nada.** Há um nível gratuito mensal permanente ("sempre gratuito"): o professor citou **1 milhão de requisições por mês no Lambda** (Aula 4). Para tráfego contínuo muito alto, o EC2 pode sair mais barato (depende do caso). A página de preços confirma o nível gratuito de 1 milhão de requisições e 400.000 GB-segundos por mês.

## Segurança e responsabilidade compartilhada
| AWS | Cliente |
|---|---|
| Hardware, **sistema operacional, ambiente de execução e patches**, escala | **Código** da função, **permissões IAM**, dados processados, configuração de acesso |
Padrão da prova: em serverless a AWS cuida de **mais** camadas, mas o **código, as permissões e os dados** continuam sendo do cliente.

## O que o professor falou
🎓 **Aula 1:** "computação **sem servidor (serverless)**: executa código **sem administrar servidores**". Listou Lambda como um dos serviços que "caem". 🎓 **Aula 4:** como exemplo de nível gratuito **sempre gratuito**, citou **1 milhão de requisições** no Lambda. 🎓 **Aula 2:** o CloudWatch coleta métricas do Lambda (execução, duração). Analogia de apoio no guia: **EC2 é o carro alugado, Lambda é o táxi**.

## Como a prova cobra
- Responsabilidade da AWS no Lambda → **aplicar patches e gerenciar SO e ambiente de execução**; do cliente → **código e permissões IAM**.
- Quais serviços deixam o cliente **sem gerenciar servidores**? (escolha dois) → **Lambda e Elastic Beanstalk**.
- Quais são **sem servidor**? → **Lambda e Fargate** (EC2, EKS e Outposts não são).
- Processamento semanal de ~5 horas → **EC2**, não Lambda (ou Batch, conforme o enunciado).
- Pegadinha: ⚠️ "Instâncias EC2 sem servidor" não existe; EC2 sempre exige gerenciar a instância.

## Para explicar em voz alta (30 a 60 segundos)
"O Lambda roda meu código quando acontece um evento, sem eu ter servidor nenhum. Se uma foto chega no S3, uma função gera a miniatura e termina. Eu pago só pelas requisições e pelo tempo de execução, e se ninguém chama, não pago nada. Ele escala sozinho. O limite é 15 minutos por execução, então tarefa longa vai para EC2 ou Batch. A AWS cuida do servidor e do sistema operacional, e eu cuido do código e das permissões."

## Teste-se
**P:** Qual o tempo máximo de uma execução do Lambda?
**R:** 15 minutos.

**P:** Como o Lambda é cobrado?
**R:** Por número de requisições e duração da execução (com a memória configurada).

**P:** Quem aplica patches no sistema operacional do Lambda?
**R:** A AWS.

**P:** O que fica com o cliente no Lambda?
**R:** O código da função, as permissões IAM e os dados.

**P:** Uma tarefa de 5 horas semanais cabe no Lambda?
**R:** Não, passa do limite de 15 minutos; use EC2 ou Batch.

# IA e ML na AWS: visão geral (IA x ML x IA generativa) e mapa dos serviços

> Domínio 3 · Tarefa 3.7 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em cerca de 40 questões do banco (somando os serviços de IA)
> Busca: machine learning, ML, inteligência artificial, SageMaker, Rekognition, Polly, Transcribe, Comprehend, Lex, Kendra, Personalize

## Em uma frase
A AWS oferece IA em três camadas: serviços prontos (você só chama pela API), SageMaker (você constrói o seu modelo) e IA generativa (Bedrock e Amazon Q).

## Explicando como se fosse para um amigo
Pense em uma cozinha. Os **serviços de IA prontos** são o restaurante: você pede o prato (reconhecer rosto, traduzir texto) e recebe pronto. O **SageMaker** é a cozinha profissional alugada: você mesma escolhe os ingredientes, cozinha e serve o seu prato. Já a **IA generativa** é o chef que conversa: você descreve o que quer e ele cria texto, imagem ou código na hora.

O problema que isso resolve: treinar um modelo do zero exige dados, especialistas e máquinas caras. A AWS entrega modelos já treinados, e você paga só pelo uso.

## Como funciona
- **IA (inteligência artificial):** guarda-chuva. Qualquer sistema que imita uma tarefa humana (ver, ouvir, conversar, decidir).
- **ML (machine learning, aprendizado de máquina):** parte da IA em que o sistema **aprende com dados**, em vez de seguir regras escritas à mão. Fluxo: dados, treino, modelo, previsão (inferência).
- **IA generativa:** tipo de IA que **cria** conteúdo novo (texto, imagem, código). Usa **modelos de fundação** grandes, treinados em muito dado. Na AWS: Amazon Bedrock e Amazon Q (veja o tópico 08).
- **Três camadas na AWS:**
  1. **Serviços de IA prontos:** Rekognition, Polly, Transcribe, Translate, Comprehend, Textract, Lex, Kendra, Personalize. Não precisa saber ML.
  2. **Plataforma de ML:** Amazon SageMaker (nome atual: SageMaker AI). Para cientistas de dados criarem modelos personalizados.
  3. **IA generativa:** Amazon Bedrock (modelos prontos por API) e Amazon Q (assistente).
- **Treinar x inferir:** treinar é ensinar o modelo (caro, feito uma vez ou de tempos em tempos). Inferir é usar o modelo para responder (acontece a cada pedido).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "imagem", "vídeo", "rosto", "objeto" | Amazon Rekognition |
| "texto em fala", "voz" | Amazon Polly |
| "fala em texto", "gravação de chamada" | Amazon Transcribe |
| "chatbot", "assistente virtual" | Amazon Lex |
| "sentimento", "entidades", "classificar texto" | Amazon Comprehend |
| "documento digitalizado", "formulário", "tabela" | Amazon Textract |
| "recomendação de produtos" | Amazon Personalize |
| "buscar em documentos com linguagem natural" | Amazon Kendra |
| "criar, treinar, implantar modelo personalizado" | Amazon SageMaker |
| "IA generativa", "modelo de fundação" | Amazon Bedrock |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Serviço de IA pronto x SageMaker | Pronto: tarefa comum, sem treinar. SageMaker: modelo **personalizado**, você treina. |
| IA x ML | ML é um jeito de fazer IA, com aprendizado a partir de dados. |
| ML tradicional x IA generativa | Tradicional prevê ou classifica. Generativa **cria** conteúdo novo. |
| S3 Standard-IA x IA | "IA" no S3 é Infrequent Access, não inteligência artificial. ⚠️ |

## Preço e custo
- Serviços prontos: pagamento **por uso** (por imagem, por caractere, por minuto de áudio, por requisição), sem mensalidade fixa.
- SageMaker: paga pelos recursos usados (horas de instância no treino e na hospedagem do modelo).
- Bedrock: paga por uso do modelo (volume de texto processado) (por tokens de entrada e saída; também há capacidade reservada, Provisioned Throughput, e preço menor para processamento em lote).
- Todos seguem a lógica de nuvem: sem investimento inicial em GPU.

## Segurança e responsabilidade compartilhada
Nos serviços prontos (SaaS), a AWS cuida do modelo e da infraestrutura. Você cuida dos **dados** enviados, de quem pode chamar a API (IAM) e da criptografia. No SageMaker você também cuida do código e do modelo que treina.

## Como a prova cobra
- "Treinar e implantar modelos personalizados de ML" → **SageMaker**. Distrator: Rekognition, Polly e Comprehend, que são prontos.
- "Recomendar produtos com base nos dados dos clientes" → **Personalize**.
- "Tarefa comum de IA sem montar equipe de ML" → serviço pronto, não SageMaker. A prova pune quem escolhe SageMaker para tudo.
- Pegadinha: serviços de IA **não** servem para migração, redes ou armazenamento. Aparecem como distrator em questões de outros temas.

## Para explicar em voz alta (30 a 60 segundos)
"A AWS tem IA em três andares. No primeiro estão os serviços prontos, como Rekognition para imagem e Polly para voz: eu chamo pela API e não preciso saber ML. No segundo está o SageMaker, quando eu quero treinar um modelo só meu. No terceiro está a IA generativa, com Bedrock, que cria texto ou imagem a partir de uma instrução. Regra prática: se a tarefa é comum, uso o pronto. Se é muito específica do meu negócio, SageMaker."

## Teste-se
**P:** Qual a diferença entre IA e ML?
**R:** IA é o campo amplo de máquinas que imitam tarefas humanas. ML é a parte em que o sistema aprende com dados.

**P:** Uma equipe precisa treinar um modelo próprio. Qual serviço?
**R:** Amazon SageMaker.

**P:** O que diferencia IA generativa de IA tradicional?
**R:** A generativa cria conteúdo novo (texto, imagem, código); a tradicional classifica ou prevê.

**P:** Preciso detectar objetos em fotos sem treinar nada. O que uso?
**R:** Amazon Rekognition, um serviço pronto.

**P:** "IA" em S3 Standard-IA significa inteligência artificial?
**R:** Não. Significa Infrequent Access (acesso infrequente).

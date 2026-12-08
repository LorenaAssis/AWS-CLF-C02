# Como escolher o serviço de IA pelo verbo do enunciado

> Domínio 3 · Tarefa 3.7 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em cerca de 40 questões do banco (somando os serviços de IA)
> Busca: Rekognition, Polly, Transcribe, Translate, Comprehend, Textract, Lex, Kendra, Personalize, SageMaker

## Em uma frase
Nas questões de IA, o **verbo** do enunciado (ver, ouvir, falar, traduzir, ler, conversar, prever, recomendar) já aponta o serviço.

## Explicando como se fosse para um amigo
Cada serviço de IA da AWS é como um **funcionário com um sentido**: um tem olhos, outro ouvidos, outro boca. A prova descreve uma situação, e você só precisa perguntar: "qual sentido está sendo usado, e o que entra e o que sai?" Entrada e saída resolvem quase tudo.

## Como funciona
Método de três passos:
1. Ache o **verbo** do que a empresa quer fazer.
2. Descubra a **entrada** (foto, áudio, texto, documento) e a **saída** (texto, voz, resposta).
3. Se nada disso é "tarefa comum" e o enunciado diz "modelo personalizado", é **SageMaker**.

## Tabela decisiva
| O enunciado quer... (verbo) | Entrada → saída | Serviço |
|---|---|---|
| **Ver** objetos, rostos, cenas | imagem ou vídeo → rótulos | **Amazon Rekognition** |
| **Ouvir** e escrever | áudio → texto | **Amazon Transcribe** |
| **Falar** em voz alta | texto → áudio | **Amazon Polly** |
| **Traduzir** | texto em um idioma → outro idioma | **Amazon Translate** |
| **Ler documento** escaneado, formulário, tabela | imagem/PDF → campos de dados | **Amazon Textract** |
| **Entender o texto** (sentimento, entidades, assunto) | texto → análise | **Amazon Comprehend** |
| **Conversar** (chatbot, assistente virtual) | fala/texto → resposta | **Amazon Lex** |
| **Atender** clientes (central, chamadas, chat) | telefone/chat → atendimento | **Amazon Connect** |
| **Buscar** respostas em documentos corporativos | pergunta → resposta | **Amazon Kendra** |
| **Recomendar** produtos ou conteúdo | histórico do cliente → sugestões | **Amazon Personalize** |
| **Prever** demanda | série histórica → previsão | **Amazon Forecast** (fechado para novos clientes desde 29/07/2024) |
| **Detectar fraude** | transações → alerta | **Amazon Fraud Detector** (fechado para novos clientes desde 07/11/2025) |
| **Criar, treinar, implantar** modelo próprio | seus dados → seu modelo | **Amazon SageMaker** |
| **Gerar** texto, imagem, código | instrução (prompt) → conteúdo | **Amazon Bedrock / Amazon Q** |
| **Perguntar** a painéis de BI em linguagem natural | pergunta → gráfico | **QuickSight Q** |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "sem experiência em ML", "pronto", "via API" | Serviço de IA pronto |
| "modelo personalizado", "cientistas de dados" | SageMaker |
| "gravações de chamadas em texto" | Transcribe |
| "formulários e tabelas digitalizados" | Textract |
| "chatbot no site" | Lex |
| "linguagem natural em documentos corporativos" | Kendra |

## Não confunda com
| Pares que enganam | Como separar |
|---|---|
| Polly x Transcribe | A direção: texto→voz x voz→texto |
| Textract x Rekognition | Documento (campos) x cena (objetos) |
| Lex x Kendra | Conversa guiada x busca em documentos |
| Lex x Connect | Robô x central inteira |
| Comprehend x Translate | Entender o sentido x trocar o idioma |
| SageMaker x todos os prontos | Você treina x já vem treinado |
| Bedrock x SageMaker | Consome modelo de fundação x constrói o seu |

## Preço e custo
Todos os serviços prontos: **pagamento por uso** (imagem, caractere, minuto de áudio, página, requisição). Sem investimento inicial. Detalhes em cada tópico anterior.

## Segurança e responsabilidade compartilhada
Em todos, a AWS cuida do modelo e da infraestrutura. Você cuida dos **dados**, do acesso (IAM) e do uso responsável. Veja também: tópico 01 (visão geral).

## Como a prova cobra
- Transcrever chamadas → **Transcribe** (distratores: Polly, Comprehend, Translate).
- Formulários e tabelas escaneados → **Textract** (distrator forte: Rekognition).
- Chatbot conversacional → **Lex**.
- Perguntas em linguagem natural em documentos corporativos → **Kendra** (distrator: Lex).
- Recomendar produtos pelos dados de clientes → **Personalize**.
- ⚠️ Regra de ouro: **IA que não precisa ser treinada por você** nunca é SageMaker. E "sem preocupação com servidor" nunca é EC2.

## Para explicar em voz alta (30 a 60 segundos)
"Eu escolho o serviço de IA pelo verbo. Ver foto: Rekognition. Ouvir e escrever: Transcribe. Falar texto: Polly. Traduzir: Translate. Ler documento escaneado: Textract. Entender sentimento de texto: Comprehend. Conversar: Lex. Buscar em documentos: Kendra. Recomendar: Personalize. E quando é um modelo só meu para treinar, SageMaker. Sempre olho a entrada e a saída."

## Teste-se
**P:** Áudio vira texto. Qual serviço?
**R:** Amazon Transcribe.

**P:** Nota fiscal escaneada vira campos de dados. Qual?
**R:** Amazon Textract.

**P:** "Recomendações personalizadas" aponta para qual?
**R:** Amazon Personalize.

**P:** Quando eu escolho SageMaker?
**R:** Quando preciso criar, treinar e implantar um modelo personalizado.

**P:** Chatbot ou busca em documentos: Lex ou Kendra?
**R:** Chatbot é Lex. Busca em documentos é Kendra.

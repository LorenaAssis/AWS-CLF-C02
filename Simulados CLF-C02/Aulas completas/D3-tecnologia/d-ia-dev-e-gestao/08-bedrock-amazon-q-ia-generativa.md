# Amazon Bedrock, Amazon Q e IA generativa na AWS

> Domínio 3 · Tarefa 3.7 · Prioridade: ⭐⭐ (cai bastante; o banco ainda tem poucas questões) · Aparece em 0 questões do banco com o nome Bedrock
> Busca: Bedrock, Amazon Q, IA generativa, modelo de fundação, foundation model, prompt, RAG, Q Business, Q Developer

## Em uma frase
**IA generativa** cria conteúdo novo (texto, imagem, código); na AWS você a usa por **Amazon Bedrock** (modelos de fundação por API) e **Amazon Q** (assistente pronto).

## Explicando como se fosse para um amigo
Pense em um **estagiário superinformado**. Ele leu quase tudo da internet (isso é o **modelo de fundação**). Você dá uma instrução ("resuma este e-mail") e ele escreve na hora (isso é o **prompt**). O **Bedrock** é a agência que aluga vários desses estagiários, de empresas diferentes, por uma única API. O **Amazon Q** é o estagiário já contratado e treinado para ajudar no trabalho: responde dúvidas sobre os dados da empresa ou ajuda a programar.

Problema que resolve: criar um modelo desses do zero custa milhões. Aqui você só usa.

## Como funciona
**Conceitos (nível CLF)**
- **IA generativa:** gera conteúdo novo a partir de instruções.
- **Modelo de fundação (FM):** modelo grande, treinado com enorme volume de dados, reaproveitável em várias tarefas. Inclui os **LLMs** (modelos de linguagem grandes).
- **Prompt:** a instrução que você dá ao modelo. Escrever bem o prompt melhora a resposta (engenharia de prompt).
- **RAG (geração aumentada por recuperação):** o modelo **consulta seus documentos** antes de responder, para usar dados atuais e da empresa sem retreinar. Reduz respostas inventadas ("alucinação").
- **Alucinação:** quando o modelo responde algo errado com muita confiança.

**Amazon Bedrock**
- Serviço **totalmente gerenciado** que dá **acesso por API a vários modelos de fundação** (da Amazon e de outras empresas) para criar aplicações generativas.
- Permite personalizar com os seus dados e aplicar **guardrails** (barreiras de segurança). Sem gerenciar servidor.
- Os dados que você envia **não** são usados para treinar os modelos base `(conferir: não achei a política na página de preços; veja o FAQ de privacidade do Bedrock)`.

**Amazon Q**
- **Assistente de IA generativa**. Duas faces principais: **Q Business** (responde sobre os dados e sistemas da empresa) e **Q Developer** (ajuda a programar e operar na AWS). Hoje os dois estão em transição: o suporte aos plugins de IDE do Q Developer termina em 30/04/2027, com o Kiro como sucessor, e o Q Business está fechado para novos clientes, com o AWS Quick como sucessor.
- Também existe o **QuickSight Q**, que responde em linguagem natural sobre painéis de BI.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "acesso a modelos de fundação via API", "construir aplicação de IA generativa" | Amazon Bedrock |
| "vários modelos de fundação em um só serviço" | Amazon Bedrock |
| "assistente de IA generativa para a empresa ou para desenvolvedores" | Amazon Q |
| "gerar código, resumir, criar texto/imagem" | IA generativa (Bedrock ou Q) |
| "usar dados da empresa sem retreinar o modelo" | RAG |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Bedrock x SageMaker | Bedrock: modelos de fundação **prontos por API**. SageMaker: você **constrói e treina** seu modelo. |
| Bedrock x serviços prontos (Rekognition...) | Esses fazem **uma tarefa específica**. Bedrock gera conteúdo aberto. |
| Amazon Q x Kendra | Q conversa e gera respostas. Kendra **busca** documentos. |
| Amazon Q x Lex | Lex monta chatbot por intenções. Q é assistente generativo pronto. |
| Prompt x treinamento | Prompt guia o modelo **sem alterá-lo**. Treinar muda o modelo. |

## Preço e custo
- **Bedrock:** por uso, normalmente pelo volume de texto processado (entrada e saída) ou por capacidade reservada (tokens ou capacidade reservada, com preço menor em lote).
- **Amazon Q:** assinatura por usuário (o Q Business começa em US$ 3 por usuário por mês, segundo a página oficial) `(conferir: não achei a faixa gratuita do Q Developer)`.
- Nenhum exige comprar GPU: é o ganho de nuvem aplicado à IA.

## Segurança e responsabilidade compartilhada
A AWS protege a plataforma. Você decide **quais dados** enviar (evite dados sensíveis sem necessidade), **quem acessa** (IAM), valida **respostas** do modelo e configura guardrails. A responsabilidade pelo uso ético e pela conformidade é sua.

## Como a prova cobra
O banco ainda não tem questão com Bedrock ou Amazon Q. O que costuma cair (de acordo com o escopo oficial do guia): reconhecer **Bedrock** como "modelos de fundação por API" e **SageMaker** como "construir seu próprio modelo". ⚠️ A pegadinha clássica será usar SageMaker onde o enunciado só quer consumir um modelo pronto.
- Questão do banco de QuickSight Q: "PLN em painéis de BI, perguntar e ver gráficos" → QuickSight Q, não Bedrock.
- Questão de Amazon Personalize: recomendação por dados de clientes é ML, não IA generativa.

## Para explicar em voz alta (30 a 60 segundos)
"IA generativa é a IA que cria: texto, imagem, código. Ela roda em modelos de fundação, que são grandes e já treinados. Na AWS, o Bedrock me dá vários desses modelos por API, sem servidor, e eu escrevo um prompt, que é a instrução. Se quero que o modelo use meus documentos, uso RAG. O Amazon Q é o assistente pronto. Para construir modelo do zero, aí sim SageMaker."

## Teste-se
**P:** Qual serviço dá acesso a modelos de fundação por API?
**R:** Amazon Bedrock.

**P:** O que é um prompt?
**R:** A instrução dada ao modelo de IA generativa.

**P:** O que é RAG?
**R:** O modelo consulta documentos externos antes de responder, para usar dados atuais e da empresa.

**P:** O que é alucinação?
**R:** Resposta errada dada com confiança pelo modelo.

**P:** Bedrock ou SageMaker para consumir um modelo pronto?
**R:** Bedrock. O SageMaker é para construir e treinar o seu.

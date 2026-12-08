# Amazon Comprehend, Amazon Translate e Amazon Textract (texto, tradução e documentos)

> Domínio 3 · Tarefa 3.7 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 5 questões (Comprehend), 3 (Translate) e 4 (Textract) do banco
> Busca: Comprehend, Translate, Textract, processamento de linguagem natural, PLN, NLP, OCR, sentimento, tradução

## Em uma frase
**Comprehend** entende o significado de textos, **Translate** traduz entre idiomas e **Textract** extrai texto, formulários e tabelas de documentos digitalizados.

## Explicando como se fosse para um amigo
Imagine três ajudantes de escritório:
- **Comprehend** é o **leitor atento**: lê milhares de avaliações de clientes e diz "este é elogio, este é reclamação, este fala da cidade de Recife".
- **Translate** é o **tradutor**: pega um texto em português e entrega em inglês, espanhol ou outros idiomas.
- **Textract** é o **digitador com olho clínico**: olha a foto de uma nota fiscal ou formulário e passa os campos e tabelas para dados organizados.

Problema que resolvem: transformar texto e papel em informação útil, em escala, sem montar equipe de ML.

## Como funciona
**Amazon Comprehend (PLN, processamento de linguagem natural)**
- Analisa **texto já escrito**: sentimento (positivo, negativo, neutro), **entidades** (pessoas, lugares, marcas), frases-chave, idioma e **tópicos**.
- Pode detectar dados pessoais (PII) em texto.
- Existe variante para saúde (Comprehend Medical).
- Usos: classificar documentos, analisar avaliações e redes sociais.

**Amazon Translate**
- **Tradução automática neural** entre muitos idiomas, em texto.
- Usos: localizar site e app, traduzir chat de suporte, documentos.

**Amazon Textract**
- É um **OCR avançado**: extrai texto impresso e manuscrito e entende a **estrutura**: **formulários** (campo e valor) e **tabelas**.
- Entrada: imagem ou PDF digitalizado.
- Usos: notas fiscais, contratos, formulários, documentos de identificação.

Os três são serviços de IA **prontos**, via API.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "sentimento", "entidades", "frases-chave" | Comprehend |
| "classificar documentos pelo conteúdo", "organizar livros por tema" | Comprehend |
| "processamento de linguagem natural (PLN)" para analisar texto | Comprehend |
| "traduzir", "idiomas", "localizar o site" | Translate |
| "extrair texto de documentos digitalizados" | Textract |
| "formulários e tabelas", "notas fiscais escaneadas" | Textract |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Textract x Rekognition | Textract: **documentos** (campos e tabelas). Rekognition: **cenas, objetos, rostos**. |
| Comprehend x Transcribe | Transcribe converte **áudio em texto**. Comprehend analisa o texto já pronto. |
| Translate x Comprehend | Translate **muda o idioma**. Comprehend **interpreta o sentido**. |
| Comprehend x Kendra | Kendra é **busca** corporativa. Comprehend classifica e extrai significado. |
| Comprehend x QuickSight Q | QuickSight Q responde perguntas em linguagem natural sobre **dados de BI**, com gráficos. |

## Preço e custo
- **Comprehend:** por **unidades de texto** analisadas (unidade de 100 caracteres, com mínimo de 3 unidades por requisição).
- **Translate:** por **caractere** traduzido.
- **Textract:** por **página** processada (preço varia conforme o tipo de extração).
- Todos: pagamento por uso, sem custo fixo.

## Segurança e responsabilidade compartilhada
A AWS cuida dos modelos e da infraestrutura. Você cuida de **quem chama a API** (IAM) e dos **dados**: documentos e textos podem conter informação sensível (CPF, saúde, contratos). Proteja o S3 e use criptografia.

## Como a prova cobra
- "Extrair automaticamente texto e dados de formulários e tabelas em documentos digitalizados" → **Textract**. Distratores: Rekognition, Polly, Translate. ⚠️ Rekognition parece certo porque "documento digitalizado" é imagem, mas só o Textract entende formulários e tabelas.
- "Automatizar a classificação de livros eletrônicos com base no conteúdo" → **Comprehend**.
- "Central quer transformar gravações em texto": Transcribe. O Comprehend aparece na explicação como o que "analisa sentimento e entidades".
- "Perguntas em linguagem natural sobre documentos" → Kendra. Translate só faz tradução.

## Para explicar em voz alta (30 a 60 segundos)
"São três ajudantes de texto. O Comprehend lê e entende: sentimento, entidades, assunto. O Translate traduz entre idiomas. O Textract olha um documento escaneado, como nota fiscal ou formulário, e tira dali campos e tabelas. Para decidir, olho o que eu tenho na mão: texto para entender é Comprehend, texto para traduzir é Translate, papel digitalizado é Textract. Todos são prontos, sem treinar modelo."

## Teste-se
**P:** Qual serviço extrai dados de formulários e tabelas escaneados?
**R:** Amazon Textract.

**P:** Qual serviço detecta sentimento em avaliações de clientes?
**R:** Amazon Comprehend.

**P:** Qual serviço traduz texto entre idiomas?
**R:** Amazon Translate.

**P:** Qual a diferença entre Textract e Rekognition?
**R:** Textract lê documentos (campos e tabelas). Rekognition analisa objetos, cenas e rostos.

**P:** O que significa PLN?
**R:** Processamento de linguagem natural: entender e analisar linguagem humana escrita. É o campo do Comprehend.

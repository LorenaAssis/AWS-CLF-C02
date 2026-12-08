# Amazon Rekognition (análise de imagem e vídeo)

> Domínio 3 · Tarefa 3.7 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 14 questões do banco (a maioria como distrator)
> Busca: Rekognition, reconhecimento de imagem, rosto, moderação de conteúdo, análise de vídeo

## Em uma frase
O Amazon Rekognition é o serviço pronto da AWS que **enxerga** imagens e vídeos: identifica objetos, pessoas, texto, rostos e conteúdo impróprio.

## Explicando como se fosse para um amigo
Imagine um segurança que olha milhares de fotos por segundo sem cansar. Você entrega a foto e ele diz: "tem um cachorro, duas pessoas sorrindo e uma placa de carro". Rekognition é esse segurança, só que por API. Você não treina nada: manda a imagem e recebe a resposta.

Problema que resolve: analisar imagem à mão é lento, e criar um modelo de visão computacional do zero exige especialistas e muitos dados.

## Como funciona
- Você envia imagem (de preferência no **S3**) ou vídeo e chama a API.
- O que ele faz:
  - **Detectar objetos e cenas** (carro, praia, cachorro).
  - **Análise e comparação facial** (achar um rosto em outro, ver emoções aproximadas).
  - **Moderação de conteúdo** (detectar imagem imprópria).
  - **Texto em imagem** (ler placa, letreiro).
  - **Equipamentos de proteção (EPI)** e **celebridades**, entre outros.
- Funciona para **imagens** e **vídeos** (armazenados ou em transmissão).
- É um serviço **gerenciado e sem servidor** do ponto de vista do cliente: não existe instância para administrar.
- Pode treinar rótulos próprios com **Custom Labels** (o nível da prova é só o serviço pronto).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "reconhecer objetos em imagens" | Rekognition |
| "analisar vídeo", "detectar rostos" | Rekognition |
| "moderar conteúdo impróprio em fotos" | Rekognition |
| "comparar a selfie com o documento de identidade" | Rekognition (comparação facial) |
| "serviço de reconhecimento" (exemplo do professor de SaaS) | Rekognition |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Amazon Textract | Textract **extrai texto, formulários e tabelas de documentos** digitalizados. Rekognition olha cenas e rostos. |
| Amazon Transcribe | Trabalha com **áudio** (fala em texto), não imagem. |
| Amazon Comprehend | Analisa **texto já escrito** (sentimento, entidades). |
| Amazon SageMaker | Para modelo **personalizado** que você treina. Rekognition é pronto. |

## Preço e custo
Cobra **por uso**: por imagem analisada e por minuto de vídeo processado. Há faixa gratuita para testes (1.000 imagens por mês por 12 meses; contas criadas desde 15/07/2025 recebem créditos). Sem custo fixo de servidor.

## Segurança e responsabilidade compartilhada
Como é SaaS, a AWS cuida do modelo e da infraestrutura. Você cuida de **quem acessa a API** (IAM), da proteção das imagens no S3 e do **uso responsável** de reconhecimento facial, que envolve privacidade e legislação (LGPD).

## O que o professor falou
- 🎓 **Aula 1:** usou o Rekognition como exemplo de **SaaS** ("serviço de reconhecimento"): você só usa, a AWS cuida de tudo. Junto com o Amazon Connect, é o exemplo de SaaS que ele deu no quadro de responsabilidades (IaaS, PaaS, SaaS).
- 🎓 **Aula 1:** citou o Rekognition entre os recursos gerenciados, ao lado do RDS.

## Como a prova cobra
- "Extrair texto e dados de formulários e tabelas em documentos digitalizados" → **Textract**, e o Rekognition aparece como distrator. ⚠️ A pegadinha é que "documento escaneado" parece imagem, mas a ferramenta certa é o Textract.
- "Criar, treinar e implantar modelos de ML personalizados" → **SageMaker**; Rekognition, Polly e Comprehend são prontos.
- Em várias questões de outros temas (migração, SQL no S3, CI/CD) o Rekognition aparece só como alternativa errada: "análise de imagens" não tem relação com o tema.
- Questão de modelo de responsabilidade: Rekognition como exemplo de SaaS.

## Para explicar em voz alta (30 a 60 segundos)
"O Rekognition é a visão da AWS. Eu mando uma foto ou um vídeo e ele me diz o que tem ali: objetos, rostos, texto e até se o conteúdo é impróprio. Não preciso treinar modelo nenhum, só chamar a API, e pago por imagem ou por minuto de vídeo. Se o que eu tenho é um formulário escaneado para extrair campos, não é ele: é o Textract."

## Teste-se
**P:** Qual serviço identifica objetos e rostos em imagens e vídeos?
**R:** Amazon Rekognition.

**P:** Preciso extrair campos de uma nota fiscal escaneada. Rekognition ou Textract?
**R:** Textract.

**P:** Rekognition é IaaS, PaaS ou SaaS?
**R:** SaaS, segundo o exemplo do professor na Aula 1.

**P:** Como o Rekognition cobra?
**R:** Por uso: imagens analisadas e minutos de vídeo.

**P:** Preciso treinar um modelo totalmente customizado de ML. Uso Rekognition?
**R:** Não, uso o SageMaker.

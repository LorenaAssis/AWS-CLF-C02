# Amazon SageMaker (SageMaker AI, Ground Truth e JumpStart)

> Domínio 3 · Tarefa 3.7 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 6 questões do banco
> Busca: SageMaker, SageMaker AI, Ground Truth, JumpStart, treinar modelo, machine learning personalizado

## Em uma frase
O Amazon SageMaker (hoje chamado **Amazon SageMaker AI**) é a plataforma gerenciada para **preparar dados, construir, treinar e implantar modelos de machine learning próprios**.

## Explicando como se fosse para um amigo
Os serviços prontos (Rekognition, Polly) são como comprar comida pronta. O SageMaker é uma **cozinha profissional alugada**: já vem com fogão, bancadas e utensílios, mas **você** cria a receita. Ou seja, você escolhe os dados, o algoritmo e treina o modelo.

Problema que resolve: criar ML sozinho exige montar servidores, instalar bibliotecas, treinar, publicar e monitorar. O SageMaker junta tudo isso em um ambiente gerenciado, para o cientista de dados focar no modelo.

## Como funciona
- **Ciclo de ML completo** em um lugar: preparar dados, construir, treinar, ajustar, implantar e monitorar.
- **Você traz** os dados e a lógica. A AWS cuida da infraestrutura (máquinas de treino e de hospedagem do modelo).
- **Ground Truth:** ajuda a **rotular dados** (marcar imagens, textos) para criar conjuntos de treino. Pode usar anotadores humanos e rotulagem automática.
- **JumpStart:** biblioteca com **modelos e soluções pré-treinados** (inclusive modelos de fundação) para começar mais rápido, sem partir do zero.
- Outros recursos (nomes para reconhecer, sem aprofundar): Studio (ambiente de desenvolvimento), Canvas (ML sem código) (o serviço hoje se chama Amazon SageMaker AI, renomeado em 03/12/2024).
- **Nome:** SageMaker virou "SageMaker AI" no fim de 2024. Na prova ainda pode aparecer "Amazon SageMaker".

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "criar, treinar e implantar modelos de ML" | SageMaker |
| "cientistas de dados", "ambiente totalmente gerenciado" | SageMaker |
| "preparar, construir, treinar e implantar" | SageMaker |
| "modelo personalizado" | SageMaker |
| "rotular dados para treinar o modelo" | SageMaker Ground Truth |
| "modelos pré-treinados para começar rápido" | SageMaker JumpStart |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Rekognition, Polly, Comprehend | **Prontos** para uma tarefa. Não treinam modelo do cliente. SageMaker faz o **seu** modelo. |
| Amazon Bedrock | Bedrock dá **acesso por API a modelos de fundação prontos** (IA generativa). SageMaker é para **construir e treinar** (e também hospedar modelos). |
| Amazon Q | Assistente de IA pronto para usar, sem construir modelo. |
| QuickSight | BI e painéis. Usa ML nos bastidores, mas não treina o seu modelo. |

## Preço e custo
Paga-se pelos **recursos usados**: horas de instância no treino, no notebook e na hospedagem do endpoint do modelo, mais armazenamento. Sem custo fixo. O SageMaker é um dos serviços cobertos por **Savings Plans** (SageMaker Savings Plans). O banco traz questão em que SageMaker e EC2 são os serviços aceitos por Savings Plans (veja o Domínio 4).

## Segurança e responsabilidade compartilhada
A AWS cuida da infraestrutura de treino e hospedagem. Você cuida dos **dados de treino** (qualidade, privacidade, criptografia), do **acesso** (IAM), do código e do **modelo** que cria. Também é seu o cuidado com viés no modelo.

## Como a prova cobra
- "Cientistas de dados precisam criar, treinar e implantar modelos de ML personalizados em ambiente totalmente gerenciado" → **SageMaker**. Distratores: Rekognition, Polly, Comprehend (prontos).
- "Preparar, construir, treinar e implantar modelos" (questão comentada) → **ferramentas do SageMaker**.
- "Quais serviços são suportados por Savings Plans?" → **SageMaker** e **EC2**.
- Pegadinha: tarefa **comum** (imagem, voz, tradução) pede serviço pronto, não SageMaker. SageMaker é para modelo **personalizado**.

## Para explicar em voz alta (30 a 60 segundos)
"O SageMaker é a oficina de machine learning da AWS. Se eu tenho dados e quero treinar um modelo meu, é ele: prepara os dados, treina, implanta e monitora, tudo gerenciado. O Ground Truth me ajuda a rotular os dados, e o JumpStart oferece modelos prontos para eu começar mais rápido. Diferente do Rekognition ou do Polly, que são prontos, aqui eu construo o modelo. Pago pelas horas de máquina que uso."

## Teste-se
**P:** Qual serviço treina e implanta modelos de ML personalizados?
**R:** Amazon SageMaker (SageMaker AI).

**P:** Para que serve o Ground Truth?
**R:** Rotular dados para treinar modelos.

**P:** Para que serve o JumpStart?
**R:** Oferecer modelos e soluções pré-treinados para começar rápido.

**P:** Preciso apenas traduzir textos. Uso SageMaker?
**R:** Não, uso o Amazon Translate (serviço pronto).

**P:** O SageMaker é coberto por Savings Plans?
**R:** Sim, o SageMaker aparece entre os serviços suportados.

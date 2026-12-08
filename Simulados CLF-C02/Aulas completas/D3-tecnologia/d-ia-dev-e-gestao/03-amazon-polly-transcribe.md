# Amazon Polly (texto em fala) e Amazon Transcribe (fala em texto)

> Domínio 3 · Tarefa 3.7 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 15 questões (Polly) e 4 (Transcribe) do banco
> Busca: Polly, Transcribe, texto em fala, fala em texto, text-to-speech, speech-to-text, legendas

## Em uma frase
**Polly** transforma texto em voz humana; **Transcribe** transforma áudio em texto escrito. São opostos.

## Explicando como se fosse para um amigo
Polly é o **locutor**: você entrega um texto e ele lê em voz alta, com sotaque e idioma à escolha. Transcribe é o **secretário**: ele ouve uma reunião gravada e entrega a ata digitada.

Truque de memória: **Polly = papagaio** (repete o que você escreve, falando). **Transcribe = transcrever** (copiar o que foi dito para o papel).

Problema que resolvem: criar voz natural e transcrever áudio à mão são tarefas demoradas e caras.

## Como funciona
**Amazon Polly**
- Entrada: **texto**. Saída: **áudio** (voz sintética natural).
- Muitas vozes e idiomas. Dá para ajustar pronúncia, velocidade e pausas (SSML).
- Usos: leitor de notícias, assistente de voz, audiolivros, acessibilidade.

**Amazon Transcribe**
- Entrada: **áudio ou vídeo** (arquivo ou em tempo real). Saída: **texto**.
- Identifica quem está falando (vários falantes), aceita vocabulário personalizado.
- Usos: legendas de vídeo, transcrição de chamadas da central de atendimento, atas de reunião.
- Existe versão para a área médica (Amazon Transcribe Medical, com preço próprio na página de preços do Transcribe).

Os dois são **serviços prontos de IA**: sem treinar modelo, sem servidor.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "converter texto em fala", "voz natural", "ler em voz alta" | Polly |
| "tornar o conteúdo acessível por áudio" | Polly |
| "gravações de chamadas em texto" | Transcribe |
| "legendas automáticas", "transcrever reuniões" | Transcribe |
| "fala em texto" | Transcribe |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Polly x Transcribe | Direções opostas: Polly **texto → voz**, Transcribe **voz → texto**. |
| Transcribe x Comprehend | Transcribe gera o texto a partir do áudio. Comprehend **analisa** o texto (sentimento). Pode usar os dois em sequência. |
| Transcribe x Translate | Translate **traduz** entre idiomas, não escuta áudio. |
| Polly x Lex | Lex conduz a **conversa** (chatbot). Polly só dá a voz. |

## Preço e custo
- **Polly:** por **número de caracteres** convertidos.
- **Transcribe:** por **segundos/minutos de áudio** processados.
- Sem custo fixo. Há faixa gratuita inicial (60 minutos por mês durante 12 meses no Transcribe).

## Segurança e responsabilidade compartilhada
SaaS: a AWS cuida do modelo e da infraestrutura. Você cuida do acesso à API (IAM), da proteção dos áudios e textos no S3 e do tratamento de dados pessoais em gravações (por exemplo, atendimento ao cliente).

## Como a prova cobra
- "Central de atendimento quer transformar gravações de chamadas em texto" → **Transcribe**. Explicação do banco: Polly faz o inverso, Comprehend analisa sentimento, Translate traduz. ⚠️ O distrator Polly é o erro mais comum por trocar a direção.
- "SQL em arquivos CSV no S3", "reduzir latência de leitura" e questões de conformidade: Polly aparece só como alternativa absurda ("gera voz"). Dica: se o enunciado não fala de voz, Polly está errado.
- "Quem recomenda produtos / classifica livros" (Personalize, Comprehend): Polly de novo como distrator.

## Para explicar em voz alta (30 a 60 segundos)
"Os dois trabalham com voz, mas em direções opostas. O Polly pega um texto e fala: é o locutor. O Transcribe pega um áudio e escreve: é o secretário. Se meu enunciado diz 'transformar gravação em texto', é Transcribe. Se diz 'fazer o app ler o texto em voz alta', é Polly. E ambos são prontos: sem treinar modelo, pago por caractere ou por minuto de áudio."

## Teste-se
**P:** Qual serviço converte texto em fala?
**R:** Amazon Polly.

**P:** Qual serviço converte gravações de chamadas em texto?
**R:** Amazon Transcribe.

**P:** Como o Polly cobra?
**R:** Por caracteres convertidos.

**P:** Preciso saber o sentimento de uma chamada gravada. Quais dois serviços em sequência?
**R:** Transcribe (áudio vira texto) e depois Comprehend (analisa sentimento).

**P:** Quem conduz a conversa de um assistente virtual?
**R:** Amazon Lex. O Polly só fornece a voz.

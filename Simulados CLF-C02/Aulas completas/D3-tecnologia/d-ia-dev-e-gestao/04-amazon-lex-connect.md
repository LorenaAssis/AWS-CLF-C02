# Amazon Lex (chatbot) e Amazon Connect (central de atendimento na nuvem)

> Domínio 3 · Tarefa 3.7 e 3.8 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 5 questões (Lex) e 15 (Connect) do banco
> Busca: Amazon Lex, chatbot, assistente virtual, Amazon Connect, central de atendimento, contact center, call center

## Em uma frase
**Lex** cria chatbots que conversam por texto ou voz; **Connect** é uma central de atendimento completa na nuvem (chamadas e chat) que pode usar o Lex.

## Explicando como se fosse para um amigo
Pense em uma loja. O **Connect** é a **central de atendimento inteira**: telefones, filas, atendentes, painel do supervisor. O **Lex** é um **atendente virtual** que fica na linha e responde as perguntas simples ("qual o status do meu pedido?") antes de passar para uma pessoa.

Problema que resolvem: montar uma central física exige comprar equipamento, contratar telefonia e instalar software. Pelo Connect você abre em minutos, paga pelo uso e escala nos picos.

## Como funciona
**Amazon Lex**
- Cria **chatbots e assistentes virtuais** com voz ou texto.
- Usa a mesma tecnologia de reconhecimento de fala e linguagem natural da Alexa (a página oficial diz "mesmo motor conversacional da Alexa").
- Conceitos: **intenção** (o que o usuário quer) e **falas de exemplo**.
- Integra com sites, apps, mensageiros e com o Connect.

**Amazon Connect**
- **Central de contato omnichannel na nuvem**: voz e chat.
- Sem hardware nem contrato de telefonia na ponta do cliente. Atendentes trabalham de qualquer lugar.
- Integra com Lex (autoatendimento por voz ou chat), Transcribe e Comprehend (análise de chamadas) e outros.
- Exemplo clássico de **SaaS**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "chatbot", "assistente virtual", "chatbot conversacional no site" | Amazon Lex |
| "interface de conversa por voz e texto" | Amazon Lex |
| "central de atendimento na nuvem", "chamadas e chat" | Amazon Connect |
| "sem comprar infraestrutura de call center" | Amazon Connect |
| "central de contato omnichannel" | Amazon Connect |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Lex x Connect | Lex é **um chatbot**. Connect é **a central inteira**. Podem funcionar juntos. |
| Lex x Kendra | Kendra **busca** respostas em documentos corporativos. Lex **conversa** seguindo intenções. |
| Connect x SES | SES **envia e-mail** em escala. Connect atende **chamadas e chat**. |
| Connect x SNS | SNS **notifica** (publica mensagens). Connect é atendimento a pessoas. |
| Lex x Polly | Polly só **dá a voz** (texto em fala). Lex entende e responde. |

## Preço e custo
- **Lex:** por requisição de texto ou voz processada. Sem custo fixo.
- **Connect:** **pago por uso** (por minuto de chamada e por mensagem de chat, mais telefonia), **sem mensalidade nem licença por atendente** (a telefonia é cobrada à parte). Modelo de nuvem: sem investimento inicial.

## Segurança e responsabilidade compartilhada
Ambos são serviços gerenciados. A AWS cuida da plataforma. Você cuida de **quem acessa** (IAM), da configuração dos fluxos, da criptografia das gravações e do tratamento de **dados pessoais** dos clientes.

## O que o professor falou
- 🎓 **Aula 1:** citou o **Amazon Connect** como exemplo de **SaaS** (a central de atendimento "é só usar"), ao lado do Rekognition. Frase-chave dele: "central de atendimento" → Connect.
- Sobre o Lex, o professor não falou nas aulas 1, 2 ou 4.

## Como a prova cobra
- "Montar uma central de atendimento na nuvem, com chamadas e chat, sem comprar infraestrutura" → **Connect**. Distratores: SES (e-mail), WorkSpaces (desktops), SNS (notificação).
- "Adicionar um chatbot conversacional ao site" → **Lex**.
- "Funcionários fazem perguntas em linguagem natural e encontram respostas em documentos" → **Kendra**, não Lex. ⚠️ "Linguagem natural" confunde com chatbot, mas aqui é busca.
- Pilar Eficiência de performance: "consumir tecnologia complexa como serviço gerenciado" cabe em Lex e Connect.

## Para explicar em voz alta (30 a 60 segundos)
"O Connect é a central de atendimento na nuvem: telefone, chat, fila e relatórios, sem eu comprar nada e pagando só pelo que uso. O Lex é o robô que conversa. Ele entende o que o cliente quer e responde por texto ou voz. Posso ligar o Lex ao Connect para o robô atender primeiro e passar para uma pessoa se precisar. Palavra-chave: 'central de atendimento' é Connect, 'chatbot' é Lex."

## Teste-se
**P:** Qual serviço cria um chatbot para o site?
**R:** Amazon Lex.

**P:** Qual serviço monta uma central de atendimento na nuvem?
**R:** Amazon Connect.

**P:** Connect é IaaS, PaaS ou SaaS?
**R:** SaaS (exemplo dado pelo professor na Aula 1).

**P:** Funcionários querem perguntar em linguagem natural e achar respostas em documentos internos. Lex?
**R:** Não, Amazon Kendra.

**P:** Como o Connect cobra?
**R:** Por uso (minutos de chamada e mensagens de chat), sem licença fixa por atendente.

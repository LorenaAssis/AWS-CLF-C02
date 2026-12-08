# Amazon SES, Amazon Pinpoint e AWS IoT Core

> Domínio 3 · Tarefa 3.8 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 1 questão (SES), 1 (Pinpoint) e 3 (IoT Core) do banco
> Busca: SES, Simple Email Service, Pinpoint, IoT Core, e-mail transacional, e-mail marketing, sensores, dispositivos IoT

## Em uma frase
**SES** envia e-mails em escala, **Pinpoint** cuida de campanhas multicanal para clientes, e **IoT Core** conecta e gerencia dispositivos (sensores, aparelhos) na nuvem.

## Explicando como se fosse para um amigo
- **SES** é o **carteiro de e-mails**: sua loja precisa mandar milhares de confirmações de pedido e newsletters? O SES entrega, sem você montar servidor de e-mail.
- **Pinpoint** é a **agência de marketing**: planeja campanhas e envia por e-mail, SMS e push, medindo quem abriu.
- **IoT Core** é a **portaria de um prédio de aparelhos**: milhares de sensores e dispositivos conversam com a nuvem de modo seguro pela mesma portaria.

## Como funciona
**Amazon SES (Simple Email Service)**
- Envia e recebe e-mails em grande volume: **transacionais** (confirmação, senha) e de **marketing**.
- Boa entregabilidade (reputação, autenticação do remetente).
- Pode ser acionado por código ou por SMTP.

**Amazon Pinpoint**
- Plataforma de **engajamento de clientes**: campanhas e mensagens por **e-mail, SMS, push e voz**, com segmentação e análises.
- ⚠️ O Pinpoint fechou para novos clientes em 20/05/2025 e o suporte termina em 30/10/2026 (lista oficial de serviços desativados). Os canais de SMS, push e voz seguem como AWS End User Messaging; para campanhas e jornadas a AWS indica o Amazon Connect.

**AWS IoT Core**
- Conecta **dispositivos IoT** (internet das coisas) à nuvem com segurança, usando protocolos como **MQTT**.
- Recebe os dados e os encaminha a outros serviços (Lambda, S3, Kinesis, DynamoDB) por **regras**.
- Suporta **milhões** de dispositivos. Sem servidor para administrar.
- **Fora do escopo** do exame: **IoT Greengrass** (processamento local no dispositivo) nunca é a resposta.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "enviar e-mails transacionais e de marketing em grande volume" | SES |
| "e-mail em escala por serviço gerenciado" | SES |
| "campanhas por e-mail, SMS e push", "engajamento" | Pinpoint |
| "conectar dispositivos IoT", "sensores" | IoT Core |
| "gerenciar milhões de dispositivos conectados" | IoT Core |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| SES x SNS | SNS **notifica** vários assinantes (e-mail, SMS, Lambda) em pub/sub. SES é **e-mail como produto**, em volume, com conteúdo rico. |
| SES x Amazon Connect | Connect atende **chamadas e chat** (central). SES só e-mail. |
| IoT Core x Kinesis | IoT Core **conecta** os dispositivos. Kinesis **analisa o fluxo** de dados. |
| IoT Core x Snowball Edge | Se não há internet no local, o dado é processado no **Snow Edge** e levado depois. IoT Core precisa de conexão. |
| Pinpoint x SES | Pinpoint **planeja campanhas** multicanal. SES **envia** e-mails. |

## Preço e custo
- **SES:** por **e-mail enviado** (por mil mensagens) e anexos (US$ 0,12 por GB de anexos, segundo a página de preços).
- **Pinpoint:** por usuários-alvo e mensagens enviadas.
- **IoT Core:** por **mensagens** trocadas e por conexão.
Todos pagos por uso, sem licença fixa.

## Segurança e responsabilidade compartilhada
A AWS cuida da infraestrutura. Você cuida de **autenticar o remetente** (SPF, DKIM), de **consentimento** dos destinatários (anti-spam, LGPD) e, no IoT Core, de **certificados e políticas** de cada dispositivo.

## Como a prova cobra
- "E-mails transacionais e de marketing em grande volume" → **SES** (distratores: Connect, AppStream, WorkSpaces).
- "Frota de navios com sensores no mar, conectividade intermitente, processar dados no mar e mover depois" → **Snowball Edge**, não IoT Core. ⚠️ "Sensores" tenta puxar IoT Core, mas sem internet a resposta é Snow.
- Questões de CI/CD: IoT Core aparece como distrator ("conecta dispositivos").
- "Notificar gerente por e-mail, comprador por SMS e Lambda ao mesmo tempo" → SNS, não SES.

## Para explicar em voz alta (30 a 60 segundos)
"O SES manda e-mail em volume, tanto transacional quanto de marketing. O Pinpoint organiza campanhas por e-mail, SMS e push. O IoT Core é onde sensores e aparelhos se conectam à AWS com segurança, aos milhões. Se o enunciado diz 'e-mail em escala', SES. Se diz 'dispositivos IoT', IoT Core. E se diz 'notificar vários destinos', não é o SES, é o SNS."

## Teste-se
**P:** Qual serviço envia e-mails em grande escala?
**R:** Amazon SES.

**P:** Qual serviço conecta dispositivos IoT à nuvem?
**R:** AWS IoT Core.

**P:** Qual a diferença entre SES e SNS?
**R:** SES é e-mail em volume; SNS publica mensagens para vários destinos (e-mail, SMS, Lambda).

**P:** Para que serve o Pinpoint?
**R:** Campanhas e engajamento de clientes por e-mail, SMS e push (serviço com fim do suporte em 30/10/2026).

**P:** Sensores sem internet no mar: IoT Core ou Snowball Edge?
**R:** Snowball Edge.

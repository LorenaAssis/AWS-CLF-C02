# AWS Amplify e AWS AppSync (desenvolvimento web e mobile)

> Domínio 3 · Tarefa 3.8 · Prioridade: ⭐ (eventual) · Aparece em 4 questões do banco (como distratores)
> Busca: Amplify, AppSync, GraphQL, aplicativo web, aplicativo mobile, front-end

## Em uma frase
**Amplify** ajuda a criar e publicar aplicativos web e mobile com back-end pronto; **AppSync** é uma API **GraphQL** gerenciada que busca dados de várias fontes.

## Explicando como se fosse para um amigo
Amplify é um **kit de montar casa**: já vem com porta (login), cozinha (banco de dados), armazenamento de fotos e hospedagem do site. Você conecta as peças e publica.

AppSync é o **garçom inteligente**: você pede só os itens que quer ("nome e foto do usuário") e ele busca em várias cozinhas (bancos, APIs, Lambda) e entrega tudo de uma vez. Isso é o GraphQL: o cliente escolhe **exatamente** os campos.

## Como funciona
**AWS Amplify**
- Conjunto de ferramentas para **desenvolvedores front-end** (web e mobile): hospedagem, autenticação, API, armazenamento, tudo integrado.
- Bibliotecas para React, Angular, Vue, iOS, Android, Flutter `(conferir: a página do produto cita Next.js, iOS, Android, Flutter, React Native e JavaScript; React, Angular e Vue não aparecem nela)`.
- **Hospedagem** com **deploy contínuo** a partir do repositório Git.
- Por baixo usa serviços como Cognito (login), S3, Lambda, AppSync.

**AWS AppSync**
- Serviço gerenciado de **GraphQL**. Conecta a aplicação a DynamoDB, Lambda, bancos relacionais e APIs HTTP.
- Tem **dados em tempo real** (assinaturas) e **sincronização offline** para apps móveis.
- Sem servidor para administrar.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "criar e hospedar aplicativo web ou mobile", "front-end", "full stack" | Amplify |
| "deploy contínuo de um site estático/SPA" | Amplify |
| "GraphQL" | AppSync |
| "sincronizar dados em tempo real ou offline no app" | AppSync |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Amplify x Elastic Beanstalk | Amplify: **front-end** web e mobile. Beanstalk: aplicação com servidores gerenciados (back-end). |
| AppSync x API Gateway | API Gateway: APIs **REST, HTTP e WebSocket**. AppSync: **GraphQL**. |
| Amplify x CodePipeline | CodePipeline é a esteira de CI/CD geral. Amplify tem seu deploy embutido. |
| Amplify x Lightsail | Lightsail: servidor virtual simples. Amplify: kit para app front-end. |

## Preço e custo
Pagamento **por uso**: Amplify cobra por minutos de build, armazenamento e transferência de hospedagem. AppSync cobra por **operação** (consultas e mutações) e por tempo de conexão em tempo real. Sem custo fixo.

## Segurança e responsabilidade compartilhada
A AWS cuida da infraestrutura. Você cuida de **autenticação e autorização** da sua API (quem pode ler o quê), da lógica do app e da proteção dos dados.

## Como a prova cobra
- "Visualizar o caminho de requisições entre microsserviços para achar gargalos" → **X-Ray**. Amplify e AppSync aparecem como distratores ("cria apps web e mobile" e "fornece API GraphQL").
- "Implantar app web enviando só o código, AWS cuida de provisionamento e escala" → **Elastic Beanstalk**, não Amplify.
- "Funcionário com laptop leve acessando app pesado" → AppStream 2.0; AppSync é distrator.
- Pegadinha: **AppSync** parece "sync" de arquivos, mas é **API GraphQL**.

## Para explicar em voz alta (30 a 60 segundos)
"Amplify é o kit para construir e publicar app web ou mobile: login, API, armazenamento e hospedagem em um lugar só. AppSync é a API GraphQL gerenciada: o app pede exatamente os campos que quer, e o AppSync busca em várias fontes, até em tempo real. Se vejo 'GraphQL', é AppSync. Se vejo 'app web e mobile full stack', é Amplify. Para API REST, seria o API Gateway."

## Teste-se
**P:** Qual serviço cria uma API GraphQL gerenciada?
**R:** AWS AppSync.

**P:** Qual serviço ajuda a construir e hospedar apps web e mobile?
**R:** AWS Amplify.

**P:** Qual a diferença entre AppSync e API Gateway?
**R:** AppSync é GraphQL; API Gateway é REST, HTTP e WebSocket.

**P:** O que o GraphQL permite?
**R:** O cliente pedir exatamente os campos que precisa, de várias fontes, em uma só chamada.

**P:** Quero só enviar o código e deixar a AWS gerenciar servidores. Amplify ou Beanstalk?
**R:** Elastic Beanstalk.

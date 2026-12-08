# AWS Cloud9, AWS CodeArtifact e AWS X-Ray

> Domínio 3 · Tarefa 3.8 · Prioridade: ⭐⭐ (cai bastante; X-Ray é o mais cobrado) · Aparece em 9 questões do banco (X-Ray e Cloud9)
> Busca: X-Ray, Cloud9, CodeArtifact, rastreamento, rastros, IDE na nuvem, repositório de pacotes

## Em uma frase
**Cloud9** é um editor de código no navegador, **CodeArtifact** guarda pacotes e bibliotecas, e **X-Ray** rastreia o caminho das requisições entre os componentes da aplicação.

## Explicando como se fosse para um amigo
- **Cloud9** é como escrever no **Google Docs, só que para programar**: abre no navegador, sem instalar nada no seu computador.
- **CodeArtifact** é a **despensa de ingredientes** da equipe: guarda as bibliotecas e pacotes que os programas usam (npm, pip, Maven), com versão controlada.
- **X-Ray** é o **rastreador de encomendas**: você vê por onde o pedido do usuário passou (API, função Lambda, banco) e **onde demorou**.

## Como funciona
**AWS Cloud9**
- **IDE na nuvem** (ambiente de desenvolvimento integrado) acessado pelo navegador. Roda em uma instância EC2 sua.
- Tem editor, terminal e depurador. Facilita colaboração. ⚠️ A AWS fechou para novos clientes em 2024; a documentação atual confirma que quem já usa continua normalmente.

**AWS CodeArtifact**
- **Repositório de artefatos** gerenciado: armazena e compartilha **pacotes de software** (dependências).
- Compatível com ferramentas comuns (npm, pip, Maven). Pode trazer pacotes de repositórios públicos de modo controlado.
- Entra no fluxo de CI/CD junto com o CodeBuild.

**AWS X-Ray**
- Coleta **rastros** (traces) de requisições que atravessam a aplicação.
- Gera o **mapa de serviços** com latência e erros de cada pedaço.
- Serve para achar **gargalos** em arquiteturas de **microsserviços**, Lambda, EC2, contêineres.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "rastrear requisições", "mapa de serviços", "gargalos de latência", "microsserviços" | X-Ray |
| "depurar e analisar o desempenho entre componentes" | X-Ray |
| "IDE baseado em navegador", "escrever código na nuvem" | Cloud9 |
| "repositório de pacotes e dependências" | CodeArtifact |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| X-Ray x CloudWatch | CloudWatch: métricas, logs e alarmes. X-Ray: **caminho de uma requisição** entre serviços. |
| X-Ray x CloudTrail | CloudTrail registra **quem chamou qual API** na conta. |
| Cloud9 x CloudShell | CloudShell é um **terminal** pré-autenticado no Console. Cloud9 é um **IDE** completo. ⚠️ |
| Cloud9 x CodeCommit | CodeCommit guarda código (Git). Cloud9 é onde você o escreve. |
| CodeArtifact x S3 | S3 guarda objetos em geral. CodeArtifact entende **pacotes** e versões. |

## Preço e custo
- **X-Ray:** por **rastros** gravados e recuperados, com faixa gratuita mensal `(conferir: não achei confirmação na doc oficial)`.
- **Cloud9:** sem custo pelo IDE; paga a instância EC2 e o armazenamento usados.
- **CodeArtifact:** por armazenamento e por requisições.

## Segurança e responsabilidade compartilhada
A AWS cuida das plataformas. No Cloud9, você cuida da instância EC2 e das credenciais no ambiente; no CodeArtifact, das permissões de acesso aos pacotes; no X-Ray, de não colocar dados sensíveis nos rastros.

## O que o professor falou
- 🎓 **Aula 1:** citou o **Cloud9** na lista de serviços que "podem cair" na prova, junto com Kendra, WorkSpaces e AppStream 2.0.

## Como a prova cobra
- "Visualizar e analisar o caminho de requisições entre microsserviços para achar gargalos de latência" → **X-Ray** (distratores: CodePipeline, Amplify, AppSync).
- "Compilar e testar o código e também analisar o desempenho das requisições entre componentes (duas)" → **CodeBuild e X-Ray**.
- "Serviço pré-autenticado baseado em navegador, iniciado no Console" → **CloudShell**, não Cloud9. ⚠️ Pegadinha de nome parecido: Cloud9 é IDE.
- X-Ray aparece também em questões de CI/CD como distrator.

## Para explicar em voz alta (30 a 60 segundos)
"Três ferramentas de desenvolvedor. O Cloud9 é um editor de código no navegador. O CodeArtifact é o depósito de pacotes e bibliotecas da equipe. E o X-Ray é o rastreador: mostra por onde passou cada requisição e onde ficou lento, ótimo para microsserviços. Se a pergunta fala em achar gargalo entre componentes, é X-Ray. Não confundo com CloudWatch, que olha métricas e logs."

## Teste-se
**P:** Qual serviço rastreia requisições entre microsserviços?
**R:** AWS X-Ray.

**P:** O que é o Cloud9?
**R:** IDE na nuvem, acessado pelo navegador.

**P:** Para que serve o CodeArtifact?
**R:** Guardar e compartilhar pacotes e dependências de software.

**P:** Terminal pré-autenticado no Console: Cloud9 ou CloudShell?
**R:** CloudShell.

**P:** Qual a diferença entre X-Ray e CloudTrail?
**R:** X-Ray rastreia o caminho da requisição na aplicação; CloudTrail registra chamadas de API da conta.

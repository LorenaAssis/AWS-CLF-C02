# AWS CodeCommit, CodeBuild, CodeDeploy e CodePipeline (CI/CD)

> Domínio 3 · Tarefa 3.8 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 28 questões do banco (CodePipeline e CodeBuild dominam)
> Busca: CodePipeline, CodeBuild, CodeCommit, CodeDeploy, CI/CD, integração contínua, entrega contínua, pipeline

## Em uma frase
**CodeCommit** guarda o código, **CodeBuild** compila e testa, **CodeDeploy** implanta e **CodePipeline** liga tudo em uma esteira automática (CI/CD).

## Explicando como se fosse para um amigo
Imagine uma **fábrica de bolo**. O código é a receita (CodeCommit é o caderno onde ela fica guardada). O CodeBuild é a **cozinha** que mistura e assa, e prova se o bolo ficou bom (compila e roda testes). O CodeDeploy é o **entregador** que leva o bolo à loja certa. O CodePipeline é a **esteira da fábrica** que passa o bolo de uma etapa à outra sem ninguém empurrar.

Problema que resolve: sem automação, publicar uma nova versão é manual, lento e cheio de erro.

## Como funciona
- **CI (integração contínua):** a cada alteração no código, compilar e testar automaticamente.
- **CD (entrega/implantação contínua):** levar o resultado aprovado ao ambiente (teste, produção) automaticamente.
- **AWS CodeCommit:** repositório de código **Git** gerenciado. ⚠️ A AWS parou de aceitar novos clientes em 2024; depois houve reversão: o histórico da documentação e o blog oficial de DevOps indicam retorno à disponibilidade geral em novembro de 2025, mas a página de preços ainda exibia o aviso de fechado para novos clientes `(conferir: fontes oficiais divergem)`.
- **AWS CodeBuild:** serviço de **build gerenciado**: compila, roda testes e gera artefatos. Sem servidor de build para manter. Cobra por minuto de build.
- **AWS CodeDeploy:** automatiza a **implantação** em EC2, servidores on-premises, **Lambda** e **ECS**. Suporta estratégias como atualização gradual e **blue/green**.
- **AWS CodePipeline:** **orquestra** as etapas (origem, build, teste, implantação). É a "esteira".
- Outras origens: GitHub, S3. O pipeline também funciona sem CodeCommit.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "compilar código e executar testes" | CodeBuild |
| "automatizar o fluxo completo: compilação, teste e implantação" | CodePipeline |
| "CI/CD", "entrega contínua", "esteira" | CodePipeline |
| "repositório Git gerenciado" | CodeCommit |
| "implantar em instâncias EC2, funções Lambda e contêineres ECS" | CodeDeploy |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| CodePipeline x CodeBuild | Pipeline **orquestra o fluxo**. CodeBuild **só compila e testa**. |
| CodeDeploy x Elastic Beanstalk | CodeDeploy só **implanta**. Beanstalk recebe o código e cuida de provisionamento, balanceamento e escala. |
| CodeDeploy x CloudFormation | CloudFormation cria **infraestrutura** como código. CodeDeploy implanta a **aplicação**. |
| CodePipeline x X-Ray | X-Ray **rastreia requisições** da aplicação em funcionamento. |
| CodePipeline x CloudTrail | CloudTrail **registra chamadas de API** da conta. |

## Preço e custo
- **CodePipeline:** por pipeline ativo por mês (pipelines V1: US$ 1 por pipeline ativo por mês, com 1 pipeline gratuito; V2: por minuto de execução de ação, com 100 minutos gratuitos por mês).
- **CodeBuild:** por **minuto de build**, conforme o tipo de instância.
- **CodeDeploy:** sem custo para EC2 e Lambda; cobra por atualização em servidores on-premises `(conferir: não achei confirmação na doc oficial)`.
- **CodeCommit:** por usuário ativo no mês (5 usuários incluídos, segundo o exemplo da página de preços).

## Segurança e responsabilidade compartilhada
A AWS cuida da plataforma. Você cuida das **permissões** do pipeline (IAM), de não colocar **segredos no código** (use Secrets Manager ou Parameter Store) e da qualidade dos testes.

## Como a prova cobra
- "Compilar e executar testes a cada alteração" → **CodeBuild** (distratores: CodeDeploy, X-Ray, IoT Core).
- "Orquestrar o fluxo completo de compilação, teste e implantação" → **CodePipeline**. ⚠️ CodeBuild é a armadilha: ele não orquestra.
- "Quais fazem parte de CI/CD? (duas)" → **CodePipeline e CodeBuild**; Polly, IoT Core e Rekognition são ruído.
- "Qual serviço implanta em EC2, Lambda e ECS numa esteira de CI/CD?" → **CodeDeploy** (questão comentada). O guia do exame lista só CodeBuild, CodePipeline e X-Ray, mas CodeDeploy aparece em questões.

## Para explicar em voz alta (30 a 60 segundos)
"CI/CD é automatizar o caminho do código até a produção. O CodeCommit guarda o código em Git. O CodeBuild compila e roda os testes. O CodeDeploy implanta nos servidores, funções Lambda ou contêineres. E o CodePipeline é a esteira que encadeia tudo isso sozinha a cada commit. Se a pergunta diz 'compilar e testar', é CodeBuild. Se diz 'fluxo completo', é CodePipeline."

## Teste-se
**P:** Qual serviço compila o código e roda os testes?
**R:** AWS CodeBuild.

**P:** Qual serviço orquestra todo o fluxo CI/CD?
**R:** AWS CodePipeline.

**P:** Qual serviço implanta em EC2, Lambda e ECS?
**R:** AWS CodeDeploy.

**P:** CodeCommit serve para quê?
**R:** Repositório Git gerenciado.

**P:** Qual a diferença entre CodePipeline e Elastic Beanstalk?
**R:** CodePipeline automatiza etapas do fluxo; Beanstalk provisiona e gerencia a infraestrutura da aplicação enviada.

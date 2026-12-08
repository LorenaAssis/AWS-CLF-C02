# AWS Cloud Development Kit (AWS CDK)

> Domínio 3 · Tarefa 3.1 · Prioridade: ⭐⭐ (cai bastante) · Aparece em ~5 questões do banco
> Busca: CDK, Cloud Development Kit, constructs, TypeScript, Python, Java, .NET, Application Composer

## Em uma frase
O AWS CDK é uma estrutura (framework) que permite **definir a infraestrutura usando linguagens de programação** comuns, e que depois gera e implanta um template do CloudFormation.

## Explicando como se fosse para um amigo
Se o CloudFormation é o manual de montagem escrito em um formato próprio (JSON ou YAML), o CDK é você **escrever esse manual em uma língua que já fala**: TypeScript, Python, Java, C#/.NET ou Go. Quem programa já conhece laços de repetição, funções e variáveis, e pode usar tudo isso para descrever a infraestrutura. Em vez de copiar 50 linhas de YAML para criar 5 servidores parecidos, você escreve um laço.

O problema que resolve: templates grandes em YAML ficam repetitivos e difíceis de manter. Com o CDK, desenvolvedores reaproveitam o que já sabem, usam o editor com autocompletar e testam o código.

## Como funciona
- Você escreve o código da infraestrutura em uma linguagem de programação: **TypeScript, JavaScript, Python, Java, C# (.NET)** e **Go** (todas com suporte oficial na documentação do CDK v2).
- Os blocos do CDK se chamam **constructs**: pedaços reutilizáveis que representam um ou mais recursos (um bucket, uma VPC, uma aplicação inteira).
- O CDK faz a **síntese**: transforma o seu código em um **template do CloudFormation**.
- A implantação em si é feita pelo **CloudFormation**, que cria a stack. Ou seja, o CDK **não substitui** o CloudFormation, ele fica por cima.
- Todos os benefícios de IaC continuam: repetível, versionável, consistente.
- Comandos típicos: sintetizar o template e implantar a stack (pela ferramenta de linha de comando do CDK).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "definir recursos de nuvem como código usando linguagens de programação comuns" | AWS CDK |
| "TypeScript, Python, Java e .NET" para provisionar infraestrutura | AWS CDK |
| "estrutura de desenvolvimento de software" que provisiona **por meio do CloudFormation** | AWS CDK |
| "template em JSON ou YAML" | CloudFormation |
| "projetar visualmente aplicativos sem servidor" | AWS Application Composer (não é o CDK) |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| CDK x CloudFormation | CDK: você escreve em **linguagem de programação**. CloudFormation: template em **JSON/YAML**. O CDK gera o CloudFormation |
| CDK x AWS SDK | SDK: o aplicativo **chama serviços** (grava no S3). CDK: **cria a infraestrutura** |
| CDK x AWS CLI | CLI executa comandos. CDK descreve ambientes inteiros em código |
| CDK x AWS Application Composer | Application Composer é um **editor visual** (arrastar e soltar) que gera template. CDK é código |
| CDK x Elastic Beanstalk | Beanstalk implanta sua aplicação sem você descrever a infra. CDK descreve a infra em código |

## Preço e custo
**O CDK é gratuito** (código aberto). Você paga apenas pelos recursos criados pelo CloudFormation, como sempre.

## Segurança e responsabilidade compartilhada
Igual ao CloudFormation: o cliente é responsável pelo que o código cria (portas, permissões, criptografia). Revise o template gerado e use o menor privilégio nas permissões de implantação.

## O que o professor falou
Não foi citado nas aulas 1, 2 e 4.

## Como a prova cobra
- Estrutura para **definir recursos como código e provisioná-los via CloudFormation** → **AWS CDK** (distratores: AWS CLI, Developer Center, CodeStar).
- Provisionar e gerenciar infraestrutura em **TypeScript, Python, Java e .NET** → **AWS CDK** (distratores: CloudFormation, CLI, CodeBuild). Aqui a pegadinha é marcar CloudFormation: ele usa JSON/YAML, não linguagens de programação.
- ⚠️ "Projetar visualmente aplicativos sem servidor" → **Application Composer**, não App Runner nem Lambda.

## Para explicar em voz alta (30 a 60 segundos)
"O CDK é uma maneira de escrever infraestrutura como código usando linguagem de programação normal, como Python ou TypeScript, em vez de YAML. Eu escrevo o código, o CDK transforma em um template do CloudFormation e o CloudFormation cria os recursos. Então o CDK não concorre com o CloudFormation, ele é uma camada mais amigável para quem programa. É gratuito, pago só pelos recursos."

## Teste-se
**P:** Que serviço o CDK usa por baixo para criar os recursos?
**R:** O AWS CloudFormation.

**P:** Em que o CDK difere do CloudFormation puro?
**R:** No CDK a infraestrutura é escrita em linguagens de programação; no CloudFormation, em JSON ou YAML.

**P:** Como se chamam os blocos reutilizáveis do CDK?
**R:** Constructs.

**P:** Uma empresa quer provisionar infraestrutura em Python e TypeScript. Qual ferramenta?
**R:** AWS CDK.

**P:** O CDK tem custo?
**R:** Não, paga-se só pelos recursos criados.

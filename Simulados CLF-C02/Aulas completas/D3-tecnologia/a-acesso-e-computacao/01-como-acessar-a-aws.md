# Como acessar a AWS: Console, CLI, SDKs, AWS CloudShell e a API

> Domínio 3 · Tarefa 3.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em ~15 questões do banco
> Busca: AWS CLI, SDK, Management Console, CloudShell, linha de comando, access keys, API, acesso programático

## Em uma frase
Há três formas de falar com a AWS (Console, CLI e SDK) e as três chegam ao mesmo lugar: a API da AWS.

## Explicando como se fosse para um amigo
Pense na AWS como um restaurante enorme. A **cozinha** é a API: tudo o que existe lá dentro só acontece quando alguém faz um pedido nela. Você pode fazer o pedido de três jeitos:

- **Console**: sentar no salão e escolher no cardápio ilustrado, clicando. Bom para conhecer e para fazer uma coisa só.
- **CLI**: ligar para a cozinha e ditar o pedido por comando. Dá para ditar uma lista inteira (um script) e repetir todo dia.
- **SDK**: o próprio sistema do seu aplicativo pedir à cozinha sozinho, escrito em Python, Java etc., sem ninguém digitando.

O problema que isso resolve: nem todo mundo quer clicar. Quem quer automatizar usa CLI ou SDK.

## Como funciona
- **AWS Management Console** (Console de Gerenciamento): interface web, no navegador. Ideal para aprender, explorar e tarefas pontuais. Login com usuário e senha (e MFA).
- **AWS CLI** (Command Line Interface): programa que você instala e usa no terminal. Um comando por serviço (por exemplo, para listar buckets do S3). Serve para **scripts** e automação.
- **AWS SDKs** (Software Development Kits): bibliotecas para linguagens como Python (Boto3), Java, JavaScript, .NET, Go. O **código da aplicação** chama os serviços.
- **API da AWS**: a porta de entrada de verdade. Console, CLI e SDK só montam e enviam requisições (HTTPS) para ela.
- **Acesso programático** = CLI + SDK + chamadas diretas à API. Exige **chaves de acesso** (access key ID + secret access key) de um usuário IAM, ou credenciais temporárias de uma role.
- **AWS CloudShell**: terminal **dentro do navegador**, aberto direto no Console. Já vem **autenticado** com a sua sessão do Console e com a AWS CLI instalada. Não precisa instalar nada. Há **1 GB** de armazenamento persistente por Região, sem custo (os dados são apagados após 120 dias sem usar o CloudShell naquela Região).
- Boas práticas: não gravar chave de acesso no código; preferir **roles** (credenciais temporárias) para serviços e aplicações; **IAM Identity Center** para pessoas.
- Todas as chamadas, por qualquer caminho, são registradas no **AWS CloudTrail**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "interface web", "navegador", "gerenciar recursos pela interface" | AWS Management Console |
| "scripts de shell", "linha de comando", "automatizar tarefas", "ferramenta unificada" | AWS CLI |
| "a aplicação acessa o serviço por código", "Python", "integrar em um aplicativo" | AWS SDK |
| "terminal pré-autenticado no navegador", "iniciado no Console" | AWS CloudShell |
| "acesso programático", "CLI ou API" | Chaves de acesso (access keys) |
| "recriar o ambiente de forma repetível" | Não é acesso, é infraestrutura como código: veja 02-aws-cloudformation |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| CLI x SDK | CLI: **uma pessoa** digita comandos ou roda um script. SDK: **o código do aplicativo** chama o serviço |
| CLI x CloudShell | CloudShell é um terminal pronto no navegador, com CLI já instalada. A CLI "de verdade" você instala na sua máquina |
| CloudShell x AWS Cloud9 | Cloud9 é um ambiente de desenvolvimento (IDE) na nuvem. CloudShell é só um terminal |
| CLI x CloudFormation | CLI executa comandos. CloudFormation cria ambientes a partir de um template (IaC) |
| Chave de acesso x par de chaves do EC2 | Chave de acesso é para CLI/API. Par de chaves do EC2 é para entrar (SSH) na instância |

## Preço e custo
Console, CLI, SDKs e CloudShell **não têm cobrança própria**. Você paga pelos recursos que criar por eles. O CloudShell usa o mesmo princípio: sem custo adicional pelo terminal (há cota mensal de uso por Região e 1 GB de armazenamento persistente por Região, sem custo).

## Segurança e responsabilidade compartilhada
A AWS mantém a API e os serviços. O **cliente** cuida das **credenciais**: proteger chaves de acesso, ativar MFA, dar o menor privilégio e girar chaves. Chave vazada em repositório público é falha do cliente.

## O que o professor falou
🎓 **Aula 1:** são **três maneiras** de acessar a AWS: Console (interface web), CLI (linha de comando) e SDK (ferramentas de desenvolvimento). Na mesma parte ele separou **autenticação** (provar quem você é, como um RG) de **autorização** (provar que você pode entrar, como a placa "só pessoas autorizadas"). CloudShell e API direta não foram citados.

## Como a prova cobra
- Desenvolvedor quer chamar a AWS **dentro do código Python** → **AWS SDK** (distratores: Console, Artifact, Marketplace).
- Automatizar tarefas com **scripts de shell** → **AWS CLI**.
- Gerenciar recursos por **interface web** → **AWS Management Console** (distratores: Cloud9, CLI, SDK).
- Serviço **pré-autenticado, baseado em navegador, iniciado no Console** → **AWS CloudShell** (distrator: Cloud9).
- Acesso programático via **CLI ou API** → **chaves de acesso**, não chaves KMS nem chaves SSH.
- Pegadinha: ⚠️ "ferramenta unificada, método consistente de interação" é a **CLI**, não um serviço como ECS.

## Para explicar em voz alta (30 a 60 segundos)
"Tudo na AWS acontece por uma API. Eu posso chamar essa API de três jeitos. Pelo Console, que é o site, clicando, bom para aprender. Pela CLI, digitando comandos num terminal, ótimo para automatizar com scripts. E pelo SDK, quando é o código do meu aplicativo que fala com a AWS. CLI e SDK usam chaves de acesso, então eu nunca coloco essas chaves no código. E o CloudShell é um terminal que já abre no navegador, logado, sem instalar nada."

## Teste-se
**P:** Qual forma de acesso uma aplicação Java usa para gravar um arquivo no S3 sozinha?
**R:** O SDK da AWS para Java.

**P:** O que o Console, a CLI e o SDK têm em comum por baixo?
**R:** Todos chamam a API da AWS.

**P:** Qual credencial dá acesso programático pela CLI?
**R:** Chaves de acesso (access key ID e secret access key), ou credenciais temporárias de uma role.

**P:** Qual a vantagem do CloudShell sobre instalar a CLI?
**R:** Abre no navegador, já autenticado e com a CLI instalada, sem configurar nada.

**P:** Qual forma de acesso é a menos indicada para repetir a mesma tarefa 100 vezes?
**R:** O Console, porque é manual. Prefira CLI, SDK ou IaC.

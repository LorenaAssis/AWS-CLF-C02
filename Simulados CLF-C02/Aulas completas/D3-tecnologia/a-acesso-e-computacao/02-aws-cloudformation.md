# AWS CloudFormation e infraestrutura como código (IaC)

> Domínio 3 · Tarefa 3.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em ~23 questões do banco
> Busca: CloudFormation, infraestrutura como código, IaC, template, stack, pilha, repetível

## Em uma frase
O AWS CloudFormation cria e gerencia recursos da AWS a partir de um **template** (um arquivo de texto), de forma repetível e automática: isso é infraestrutura como código.

## Explicando como se fosse para um amigo
Imagine montar um móvel. Você pode ir encaixando as peças de memória, e cada vez sai um pouco diferente. Ou pode seguir o **manual de montagem**: mesmas peças, mesma ordem, mesmo resultado, quantas vezes quiser. O template é o manual, e o CloudFormation é quem monta.

O problema que resolve: criar rede, servidores e banco clicando no Console é lento, e cada pessoa clica de um jeito. Com o template você cria o **mesmo ambiente** em desenvolvimento, teste e produção, em várias contas e Regiões, sem erro humano. E, como o template é um arquivo, dá para guardar no controle de versão e revisar.

## Como funciona
- **Infraestrutura como código (IaC)**: descrever a infraestrutura em arquivos e deixar uma ferramenta criá-la. É **declarativo**: você diz o que quer, não os passos.
- **Template**: arquivo em **JSON ou YAML** que lista os recursos (EC2, S3, VPC, RDS etc.) e suas configurações.
- **Stack (pilha)**: o conjunto de recursos criados a partir de um template. Criar, atualizar e **excluir a stack** mexe em todos os recursos juntos.
- **Change set**: pré-visualização do que vai mudar antes de atualizar a stack.
- **Rollback**: se a criação falha, o CloudFormation desfaz o que fez e volta ao estado anterior.
- **Drift detection**: detecta quando alguém alterou um recurso na mão, fora do template.
- **StackSets**: implanta a mesma stack em **várias contas e Regiões** de uma vez.
- Ordem e dependências entre recursos são resolvidas pelo próprio serviço.
- Benefícios que a prova cobra: **repetível, consistente, reutilizável, menos erro humano, ambientes idênticos, versionável**.
- Veja também: 03-aws-cdk (escrever o template usando uma linguagem de programação).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "infraestrutura como código", "IaC" | AWS CloudFormation |
| "template", "modelo reutilizável", "pilha" | CloudFormation (stack) |
| "recriar ambiente idêntico", "várias contas e Regiões", "dev e produção de forma repetível" | CloudFormation |
| "criar infraestrutura a partir de código" | CloudFormation |
| "definir recursos com TypeScript, Python, Java" | AWS CDK (gera CloudFormation) |
| "enviar só o código e a AWS monta a infra" | Elastic Beanstalk, não CloudFormation |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| CloudFormation x Elastic Beanstalk | CloudFormation: **você descreve** cada recurso. Beanstalk: **você envia o código** e ele escolhe a infra |
| CloudFormation x AWS CLI | CLI roda comandos soltos. CloudFormation cria um ambiente inteiro e o mantém |
| CloudFormation x AWS Config | Config **avalia e registra** configurações. CloudFormation **cria** recursos |
| CloudFormation x CloudTrail / CloudWatch | CloudTrail registra chamadas de API, CloudWatch monitora. Nenhum provisiona |
| CloudFormation x AWS OpsWorks | OpsWorks gerencia configuração com Chef/Puppet (serviço mais antigo, já encerrado: o fim do suporte foi em 1º de maio de 2024) |
| CloudFormation x AMI | AMI é a imagem de **um** servidor. Template é o ambiente **inteiro** |
| CloudFormation x AWS CDK | CDK é a forma de **escrever** em linguagem de programação. No final vira CloudFormation |

## Preço e custo
**Sem custo adicional** pelo CloudFormation em si: você paga só pelos recursos que ele cria. (Extensões de terceiros, quando usadas, podem ter cobrança própria `(conferir: não achei o detalhe na doc oficial)`.) Excluir a stack remove os recursos e para a cobrança deles.

## Segurança e responsabilidade compartilhada
A AWS opera o serviço. O cliente decide o conteúdo do template: um template que abre uma porta ao mundo cria o problema em todos os ambientes. Quem executa precisa de permissões IAM (ou o CloudFormation assume uma role de serviço).

## O que o professor falou
🎓 **Aula 1:** na página de gerenciamento e monitoramento ele disse que "quase todos vão cair": CloudWatch, Trusted Advisor, **CloudFormation**, Config e CloudTrail. Definição dele: **infraestrutura como código**. Para a prova, pensar em "criar tudo por código de forma repetível".

## Como a prova cobra
- Recriar ambiente idêntico (rede, instâncias, banco) em várias contas e Regiões a partir de um modelo → **CloudFormation** (distratores: Config, CloudWatch, Trusted Advisor).
- "Como se chama o conjunto de recursos criados por um template?" → **Stack** (distratores: cluster, layer, volume).
- Dev e produção de forma **repetível** → **CloudFormation** (distratores: Ground Station, Shield...).
- Administrador montou ambiente no console e precisa repetir → descrever em **template** e reutilizar, não repetir cliques.
- Pegadinha: ⚠️ "modelos reutilizáveis para vários recursos" tenta você com **AMI** e **Marketplace**; a resposta é CloudFormation.

## Para explicar em voz alta (30 a 60 segundos)
"Infraestrutura como código é escrever num arquivo como eu quero meu ambiente, em vez de criar tudo clicando. Na AWS isso é o CloudFormation: eu escrevo um template em JSON ou YAML, ele cria uma stack com todos os recursos e, se der erro, desfaz. A vantagem é repetir o mesmo ambiente em dev, teste e produção, em várias Regiões, sem diferença e sem erro de digitação. E eu só pago pelos recursos, o CloudFormation é grátis."

## Teste-se
**P:** Em que formatos é escrito um template do CloudFormation?
**R:** JSON ou YAML.

**P:** O que é uma stack?
**R:** O conjunto de recursos criados e gerenciados juntos a partir de um template.

**P:** Quanto custa o CloudFormation?
**R:** Nada pelo serviço; paga-se só pelos recursos criados.

**P:** Como implantar o mesmo ambiente em várias contas e Regiões?
**R:** Com o CloudFormation (StackSets para várias contas e Regiões de uma vez).

**P:** A empresa quer só enviar o código e deixar a AWS montar a infraestrutura. CloudFormation?
**R:** Não, é o Elastic Beanstalk. No CloudFormation você descreve os recursos.

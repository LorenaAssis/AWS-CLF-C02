# AWS Elastic Beanstalk

> Domínio 3 · Tarefa 3.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em ~15 questões do banco
> Busca: Elastic Beanstalk, Beanstalk, PaaS, implantar aplicação, enviar o código, sem criar manualmente

## Em uma frase
O AWS Elastic Beanstalk **implanta e gerencia aplicações web**: você envia o código e ele cria sozinho a infraestrutura (instâncias, balanceador, Auto Scaling, monitoramento).

## Explicando como se fosse para um amigo
É como **mudar de casa contratando a empresa de mudança completa**: você entrega as caixas (seu código) e eles escolhem o caminhão, carregam, descarregam e arrumam tudo. Você não precisa saber dirigir caminhão nem montar prateleira.

O problema que resolve: um desenvolvedor quer **publicar o aplicativo rápido**, mas não quer virar especialista em servidor, rede e escala. No Beanstalk ele só faz o **upload do código** (um arquivo ZIP, por exemplo). O serviço provisiona EC2, security groups, Auto Scaling, balanceador de carga e, se pedir, banco de dados. E, ao contrário de um "serviço fechado", você **continua com acesso e controle** a esses recursos se quiser ajustar.

## Como funciona
- É **PaaS** (plataforma como serviço): você cuida **da aplicação**, a AWS cuida da plataforma (do SO para baixo), segundo a aula.
- **Linguagens e plataformas**: Java, .NET, PHP, Node.js, Python, Ruby, Go e Docker.
- Cria e liga os recursos: **EC2, Auto Scaling, Elastic Load Balancing**, monitoramento no **CloudWatch**, e opcionalmente **RDS**.
- **Ambiente (environment)**: conjunto de recursos que rodam uma versão da aplicação. Há o ambiente de **servidor web** e o de **worker** (tarefas em segundo plano).
- **Implantação e atualização**: sobe novas versões e permite reverter; opções de implantação (All at once, Rolling, Rolling with additional batch, Immutable e Traffic splitting).
- **Gerenciamento**: acompanhe a saúde, logs e escale com poucos cliques.
- Por baixo, o Beanstalk usa **CloudFormation**, mas você não escreve template: ele escreve por você.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "implantar rapidamente um aplicativo sem criar manualmente os recursos" | Elastic Beanstalk |
| "apenas enviar o código" e a AWS cuida de provisionamento, balanceamento e escala | Elastic Beanstalk |
| "minimizar a complexidade do gerenciamento dos recursos" | Elastic Beanstalk |
| "facilita a implantação e o gerenciamento" | Elastic Beanstalk |
| "PaaS" | Elastic Beanstalk |
| "desenvolvedor sem experiência em AWS" + aplicação web escalável (Node.js, PHP, Java) | Elastic Beanstalk |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Beanstalk x CloudFormation | Beanstalk: você **envia o código**. CloudFormation: você **descreve a infraestrutura** em template |
| Beanstalk x EC2 | EC2: **você** monta e gerencia tudo (IaaS). Beanstalk: **a AWS** monta (PaaS) |
| Beanstalk x Lambda | Beanstalk: **aplicação web inteira** em servidores. Lambda: funções curtas, **sem servidor** |
| Beanstalk x Lightsail | Lightsail: servidor/stack **simples e de preço fixo** para casos pequenos. Beanstalk: aplicações com escala e visibilidade dos recursos |
| Beanstalk x CodeDeploy | CodeDeploy só **implanta código** em instâncias; Beanstalk também **cria a infraestrutura** |
| Beanstalk x App Runner | App Runner é mais simples ainda, para **contêineres/código web** totalmente gerenciado |

## Preço e custo
**O Elastic Beanstalk não tem custo adicional.** Você paga apenas pelos **recursos** que ele cria (EC2, ELB, RDS, S3 etc.), no modelo de cada um.

## Segurança e responsabilidade compartilhada
A AWS gerencia a plataforma (atualizações de plataforma podem ser automáticas, se você ativar). O **cliente** é responsável pelo **código da aplicação**, pela configuração do ambiente, pelo acesso (IAM, security groups) e pelos dados. Como as instâncias EC2 existem na sua conta, parte da gestão de segurança de rede continua sua.

## O que o professor falou
🎓 **Aula 1:** é um dos serviços que **mais caem**: ele disse que já caiu **3 vezes** nas provas dele. Definição: "**facilita a implantação e o gerenciamento**"; o programador publica o código e o Beanstalk cria **banco, instâncias, regras de firewall e sub-redes**: "você não precisa saber criar infraestrutura". Classificou como **PaaS** (junto com RDS). Os alunos pediram para repetir CloudFront e Beanstalk, e ele resumiu: Beanstalk = **publica a aplicação e a AWS cria a infraestrutura**.

## Como a prova cobra
- Desenvolvedor quer **implantar rapidamente** sem criar os recursos manualmente → **Elastic Beanstalk** (distratores: CodeBuild, Personalize, EC2).
- Equipe quer **enviar só o código** e deixar a AWS cuidar de provisionamento, balanceamento e escala → **Beanstalk** (distratores: CodeBuild, Outposts, Rekognition).
- Implantar o mais rápido possível **minimizando a complexidade** → **Beanstalk**.
- Quais deixam o cliente sem gerenciar o provisionamento? → Lambda e **Beanstalk**.
- Pegadinha: ⚠️ uma questão do banco (usuário com pouco conhecimento, aplicativo Node.js escalonável) traz **EC2** como gabarito, mas o raciocínio e o padrão da prova apontam **Beanstalk** (o gabarito do banco parece errado: o Beanstalk é o serviço feito para implantar sem gerenciar a infraestrutura). Esse gabarito já foi corrigido no seu banco de questões.

## Para explicar em voz alta (30 a 60 segundos)
"O Elastic Beanstalk é para quem quer publicar uma aplicação sem se preocupar com infraestrutura. Eu envio o código, e ele cria sozinho as instâncias EC2, o balanceador, o Auto Scaling e o monitoramento, e cuida da saúde e das atualizações. É PaaS. Eu continuo podendo ver e mexer nos recursos, e o serviço em si é grátis: pago só o que ele criou. A diferença para o CloudFormation é que lá eu descrevo a infraestrutura; no Beanstalk eu só entrego o código."

## Teste-se
**P:** O que você entrega ao Elastic Beanstalk?
**R:** O código da aplicação; ele cria a infraestrutura.

**P:** Beanstalk é IaaS, PaaS ou SaaS?
**R:** PaaS.

**P:** Quanto custa o Elastic Beanstalk?
**R:** Nada pelo serviço; paga-se pelos recursos que ele cria.

**P:** Que serviços o Beanstalk costuma criar por você?
**R:** EC2, Auto Scaling, Elastic Load Balancing, CloudWatch e, opcionalmente, RDS.

**P:** Qual a diferença entre Beanstalk e CloudFormation?
**R:** No Beanstalk você envia o código; no CloudFormation você descreve a infraestrutura em um template.

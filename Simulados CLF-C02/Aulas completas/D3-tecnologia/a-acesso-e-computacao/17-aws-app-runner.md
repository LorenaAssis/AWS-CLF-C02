# AWS App Runner

> Domínio 3 · Tarefa 3.3 · Prioridade: ⭐ (eventual) · Aparece em 2 questões do banco (como distrator)
> Busca: App Runner, aplicação web em contêiner, API web, implantar a partir do código ou imagem

## Em uma frase
O AWS App Runner **implanta e executa aplicações web e APIs** a partir do código-fonte ou de uma imagem de contêiner, com **balanceamento, HTTPS e escala automática** já incluídos.

## Explicando como se fosse para um amigo
Se o Beanstalk é a empresa de mudança completa, o App Runner é o **serviço de entrega rápida**: você dá o endereço do código (ou da imagem pronta) e ele monta, publica, coloca um endereço com cadeado (HTTPS) e abre mais "balcões" quando enche. Você não escolhe servidor, rede nem balanceador.

O problema que resolve: times que têm uma aplicação web em contêiner ou no GitHub querem **publicar em minutos**, sem aprender ECS, EKS ou Auto Scaling.

## Como funciona
- **Fontes**: um **repositório de código** (por exemplo, GitHub) ou uma **imagem de contêiner** (Amazon ECR).
- O App Runner **compila (se for código), implanta e executa**, e entrega uma **URL HTTPS**.
- **Escala automática**: aumenta e diminui as instâncias conforme o tráfego, e pode reduzir quando ocioso.
- **Balanceamento de carga e TLS** já vêm prontos; você não configura ELB.
- Totalmente gerenciado: **sem servidores nem clusters** para o cliente cuidar.
- Por baixo usa contêineres, mas você **não vê** ECS ou EC2.
- Indicado para **APIs, sites e microsserviços** simples em contêiner.
- ⚠️ O App Runner está **fechado para novos clientes desde 30/04/2026**. Quem já usa continua normalmente, mas a AWS não planeja novos recursos e indica o **Amazon ECS Express Mode** como substituto. Para a prova, o conceito é o que importa.
- Veja também: 13-conteineres-ecs-eks-ecr-fargate e 14-elastic-beanstalk.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "implantar aplicação web ou API a partir de código ou imagem de contêiner, sem gerenciar infraestrutura" | AWS App Runner |
| "serviço totalmente gerenciado para aplicações web em contêiner" | AWS App Runner |
| "escalar e balancear automaticamente sem configurar" | AWS App Runner |
| "projetar visualmente aplicativos sem servidor" | **Não** é App Runner: é Application Composer |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| App Runner x Elastic Beanstalk | Beanstalk usa EC2 e você vê e ajusta os recursos. App Runner **esconde** tudo e é mais simples |
| App Runner x ECS/EKS | ECS e EKS exigem **definir clusters, serviços e rede**. App Runner dispensa |
| App Runner x Fargate | Fargate é a **capacidade** sem servidor sob ECS/EKS. App Runner é o **serviço completo** de implantação |
| App Runner x Lambda | Lambda: **funções** por evento. App Runner: **aplicação web** sempre disponível |
| App Runner x Lightsail | Lightsail: servidor simples de preço fixo. App Runner: implantação de apps em contêiner com escala |

## Preço e custo
Paga-se pelos **recursos de computação e memória consumidos** pela aplicação enquanto ela está ativa e, em geral, por implantações automáticas (compilação) `(conferir: não achei confirmação na doc oficial)`. Sem custo do serviço de orquestração em si além disso. Sem valores a decorar.

## Segurança e responsabilidade compartilhada
Modelo parecido com serverless: a AWS cuida da infraestrutura, SO e escala. O **cliente** cuida do **código ou imagem**, de variáveis e segredos, das permissões (IAM) e dos dados.

## O que o professor falou
Não foi citado nas aulas 1, 2 e 4.

## Como a prova cobra
No banco, o App Runner só aparece como **alternativa errada**: "projetar e criar visualmente aplicativos sem servidor" tem resposta **AWS Application Composer**, com App Runner, Lambda e Batch como distratores. Lição: não escolha App Runner só porque ouviu "sem servidor". Se a pergunta vier no formato do serviço, o texto-chave é "**implantar aplicações web ou APIs em contêiner de forma totalmente gerenciada**".

## Para explicar em voz alta (30 a 60 segundos)
"O App Runner é um jeito muito simples de colocar uma aplicação web ou uma API no ar. Eu aponto para o código no repositório ou para uma imagem de contêiner, e ele compila, publica com HTTPS, balanceia a carga e escala sozinho. Não preciso de ECS, de cluster nem de balanceador. É a opção mais simples dos serviços de contêiner."

## Teste-se
**P:** O que o App Runner recebe como origem?
**R:** Código-fonte de um repositório ou uma imagem de contêiner.

**P:** Preciso configurar balanceador e escala no App Runner?
**R:** Não, já vêm incluídos.

**P:** Em que o App Runner difere do ECS?
**R:** Ele dispensa clusters, serviços e rede; é mais simples e totalmente gerenciado.

**P:** App Runner serve para desenhar aplicativos serverless visualmente?
**R:** Não, isso é o AWS Application Composer.

**P:** App Runner roda funções por evento?
**R:** Não, isso é Lambda; o App Runner roda aplicações web e APIs.

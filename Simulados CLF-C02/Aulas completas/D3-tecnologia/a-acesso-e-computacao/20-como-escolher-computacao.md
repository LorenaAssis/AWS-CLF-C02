# Como escolher o serviço de computação: EC2, Lambda, contêiner, Beanstalk, Lightsail

> Domínio 3 · Tarefa 3.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em dezenas de questões do banco (é o raciocínio por trás delas)
> Busca: escolher serviço de computação, EC2, Lambda, Fargate, Beanstalk, Lightsail, Batch, Outposts, controle total, sem servidor

## Em uma frase
Escolher computação é decidir **quanta responsabilidade você quer assumir**: quanto mais controle, mais trabalho; quanto mais gerenciado, mais simples e menos flexível.

## Explicando como se fosse para um amigo
É como decidir **como se alimentar**. Plantar e cozinhar (EC2): controle total, muito trabalho. Comprar ingredientes e cozinhar com receita pronta (contêineres). Pedir um prato pronto com tudo montado (Beanstalk). Um kit de refeição com preço fixo (Lightsail). Pedir só o prato do momento e pagar por ele (Lambda). Nenhuma é "a melhor": depende de **quanto você quer mexer**.

## Como funciona
A régua que organiza tudo é a **responsabilidade**:

| Mais controle, mais trabalho  →  Menos trabalho, mais gerenciado |
|---|
| **EC2** → **ECS/EKS em EC2** → **Beanstalk** → **Fargate / App Runner** → **Lambda** |

**Árvore de decisão (responda na ordem):**
1. **Precisa de controle total do SO, licença própria ou software específico?** → **EC2** (IaaS).
2. **Execução curta (até 15 min), disparada por evento, sem servidor?** → **Lambda**.
3. **Aplicação já empacotada em contêiner?**
   - Quer **Kubernetes** → **EKS**. Quer o orquestrador da AWS → **ECS**.
   - Não quer gerenciar servidores → rode no **Fargate**. Controle total dos hosts → EC2.
   - Só quer publicar o contêiner/API web, o mais simples possível → **App Runner**.
4. **É uma aplicação web (Java, Node.js, Python...) e você só quer enviar o código?** → **Elastic Beanstalk** (PaaS).
5. **É um site/app pequeno, para iniciante, com custo mensal previsível?** → **Lightsail**.
6. **Milhares de jobs em lote?** → **AWS Batch**.
7. **Precisa ficar no seu prédio ou perto do usuário (híbrido, 5G, latência)?** → **Outposts, Local Zones, Wavelength**.
8. **Quer descrever o ambiente inteiro em código?** → **CloudFormation / CDK** (isso é provisionamento, não computação).

**Como complemento:** a carga muda muito? **Auto Scaling + ELB** em EC2. Estável e contínua? **Savings Plans / Reserved** para reduzir custo. Tolera falha? **Spot**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "controle total", "patches do SO", "licença própria" | EC2 |
| "sem servidores", "por evento", "paga pelo tempo de execução" | Lambda |
| "contêineres sem gerenciar servidores" | Fargate |
| "já usa Kubernetes" | EKS |
| "orquestrar contêineres Docker" | ECS |
| "enviar o código e a AWS monta tudo" | Elastic Beanstalk |
| "site simples, preço previsível, pouca experiência" | Lightsail |
| "milhares de jobs em lote" | AWS Batch |
| "no data center do cliente, híbrido" | Outposts |
| "processo de 5 horas por semana" | EC2 (não cabe no Lambda) |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| EC2 x Lambda | Quem gerencia o servidor e a **duração** (Lambda: até 15 min) |
| Beanstalk x CloudFormation | **Enviar código** x **descrever infraestrutura** |
| Beanstalk x Lightsail | Beanstalk: apps que **escalam** e dão visibilidade. Lightsail: **simples e de preço fixo** |
| Fargate x Lambda | Fargate: **contêiner** contínuo. Lambda: **função** por evento |
| ECS x EKS | Orquestrador **AWS** x **Kubernetes** |
| Lambda x Batch | Tarefa **curta por evento** x **lote longo e massivo** |
| Outposts x Local Zones x Wavelength | **No seu prédio** x **na cidade** x **na rede 5G** |

## Preço e custo
A escolha também muda **como se paga**: EC2 por tempo de instância (com modelos de compra); Lambda por requisição e duração; Fargate por vCPU/memória; Beanstalk e Batch **sem custo do serviço** (paga-se o que criam); Lightsail por **plano fixo**. Regra de bolso: carga **intermitente** pende para serverless; carga **constante e alta** pode ser mais barata em EC2 com Savings Plans (depende do caso). Detalhes no Domínio 4.

## Segurança e responsabilidade compartilhada
Quanto **mais gerenciado**, **mais a AWS assume** (SO, patches, escala). Em EC2 o cliente cuida de SO, patches e aplicações. Em Lambda cuida só de **código, permissões e dados**. Em todos, **dados e IAM são do cliente**.

## O que o professor falou
🎓 **Aula 1:** apresentou a página de computação (**EC2, Auto Scaling, Beanstalk, Lambda**) e o método: **IaaS** (EC2: "você cria do zero e dá manutenção"), **PaaS** (Beanstalk, RDS: do SO para baixo é da AWS) e Lambda como **serverless**. Mensagem dele: leia o **cenário**; "mais econômico" sem ler a pergunta é erro que "acontece muito". Analogia do guia: **EC2 é o carro alugado, Lambda é o táxi**.

## Como a prova cobra
- Controle total dos **patches do SO convidado** → **EC2**.
- Processamento semanal de **5 horas** → **EC2** (Lambda é distrator pelo limite).
- Contêineres **sem gerenciar servidores** → **Fargate**; **Kubernetes** → **EKS**; **controle total** dos recursos que hospedam os contêineres → **EC2**.
- **Enviar só o código** → **Beanstalk**; **site simples a custo previsível** → **Lightsail**; **lotes** → **Batch**.
- Pegadinha: ⚠️ ler "sem servidor" e marcar qualquer um; **Beanstalk não é serverless** (cria EC2), mas aparece em "o cliente não gerencia o provisionamento detalhado".

## Para explicar em voz alta (30 a 60 segundos)
"Para escolher computação eu me pergunto quanto controle quero. Se preciso mandar em tudo, uso EC2. Se for um código curto disparado por evento, Lambda. Se tenho contêineres, ECS ou EKS, e o Fargate para não cuidar de servidor. Se quero só mandar o código da aplicação web, Beanstalk. Se é um site pequeno com preço fixo, Lightsail. Para lotes enormes, Batch. E para ficar no meu prédio, Outposts. Quanto mais gerenciado, menos eu faço e mais a AWS assume."

## Teste-se
**P:** Preciso de controle do SO e de licença própria. Qual serviço?
**R:** EC2.

**P:** Código que roda por poucos segundos quando chega um arquivo no S3. Qual serviço?
**R:** Lambda.

**P:** Contêineres sem gerenciar servidores. Qual serviço?
**R:** AWS Fargate.

**P:** Aplicação web que só precisa de upload de código. Qual serviço?
**R:** Elastic Beanstalk.

**P:** Site pequeno, pouca experiência e custo previsível. Qual serviço?
**R:** Amazon Lightsail.

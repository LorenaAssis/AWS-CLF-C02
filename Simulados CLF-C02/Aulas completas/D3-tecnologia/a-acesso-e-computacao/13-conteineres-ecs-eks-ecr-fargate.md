# Contêineres: Docker, Amazon ECS, Amazon EKS, Amazon ECR e AWS Fargate

> Domínio 3 · Tarefa 3.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em ~33 questões do banco (a busca por "ECR" traz ruído de outras palavras)
> Busca: contêiner, Docker, Amazon ECS, Amazon EKS, Amazon ECR, AWS Fargate, Kubernetes, Elastic Container Service

## Em uma frase
Contêineres empacotam um aplicativo com tudo o que ele precisa para rodar em qualquer lugar; na AWS, o **ECS e o EKS** orquestram, o **ECR** guarda as imagens e o **Fargate** fornece a capacidade sem servidor.

## Explicando como se fosse para um amigo
Pense em uma **marmita**: o prato vem fechado com tudo dentro, e funciona igual na sua casa, na casa da vizinha ou no trabalho. Um **contêiner** é a marmita do software: o código e suas bibliotecas, fechados juntos, e "na minha máquina funciona" passa a valer em todo lugar. **Docker** é a ferramenta mais famosa para fazer essas marmitas.

Quando você tem dezenas de marmitas para servir ao mesmo tempo, precisa de uma **cozinha organizada**: quem vai pra qual mesa, o que fazer se uma cair. Isso é a **orquestração** (ECS ou EKS). O **ECR** é a **despensa** onde ficam as receitas prontas (imagens). E o **Fargate** é quando você nem precisa ter a cozinha: só entrega a marmita e alguém cozinha.

## Como funciona
- **Contêiner**: unidade leve que roda isolada, compartilhando o kernel do SO do hospedeiro (mais leve e rápida que máquina virtual). **Imagem de contêiner** = o molde (parecido com a AMI para servidores).
- **Docker**: tecnologia/ferramenta para criar e executar contêineres.
- **Amazon ECR (Elastic Container Registry)**: **registro** que **armazena, gerencia e implanta imagens** de contêiner. Não executa nada.
- **Amazon ECS (Elastic Container Service)**: **orquestrador próprio da AWS**. Você descreve **tarefas** (task definition) e **serviços**, e ele coloca os contêineres para rodar e os mantém vivos.
- **Amazon EKS (Elastic Kubernetes Service)**: **Kubernetes gerenciado**: a AWS opera o plano de controle. Para quem **já usa Kubernetes** ou quer portabilidade.
- **AWS Fargate**: **mecanismo de computação serverless para contêineres**. Funciona **com ECS ou EKS**; você não provisiona nem atualiza servidores.
- **Onde rodam os contêineres**: em **instâncias EC2** (você gerencia as máquinas) ou no **Fargate** (a AWS gerencia).
- Para escalar a cluster/serviço: o ECS/EKS cuidam; no EC2 o cliente ainda gerencia nós.

| Camada | Serviço |
|---|---|
| Guardar a imagem | **ECR** |
| Orquestrar | **ECS** (AWS) ou **EKS** (Kubernetes) |
| Capacidade para rodar | **EC2** (você gerencia) ou **Fargate** (sem servidor) |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "armazenar e gerenciar imagens de contêiner" | Amazon ECR |
| "orquestrar contêineres Docker" | Amazon ECS |
| "já usa Kubernetes", "Kubernetes gerenciado" | Amazon EKS |
| "contêineres sem provisionar nem gerenciar servidores" | AWS Fargate |
| "gerenciar tamanho do cluster, agendamento e manutenção do Docker no EC2" (quer sair disso) | AWS Fargate |
| "controle total dos recursos computacionais que hospedam os contêineres" | EC2 (como capacidade) |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| ECR x ECS | ECR **guarda** imagens. ECS **executa e orquestra** |
| ECS x EKS | ECS: orquestrador **da AWS**. EKS: **Kubernetes** |
| Fargate x ECS/EKS | Fargate é a **capacidade** sem servidor; ECS/EKS são os **orquestradores** |
| Fargate x Lambda | Fargate roda **contêineres** (processos contínuos). Lambda roda **funções** curtas por evento |
| Fargate x EC2 | Fargate: sem servidor para cuidar. EC2: você gerencia as instâncias |
| Contêiner x máquina virtual | Contêiner é mais leve e inicia rápido; VM carrega um SO inteiro |

## Preço e custo
- **ECS**: sem custo adicional do serviço; paga-se pela capacidade (EC2 ou Fargate).
- **EKS**: **taxa por cluster/hora** mais a capacidade (US$ 0,10 por cluster/hora no suporte padrão e US$ 0,60 por cluster/hora no suporte estendido a versões antigas do Kubernetes, segundo a página de preços do EKS).
- **Fargate**: por **vCPU e memória** usadas, pelo tempo em que a tarefa roda.
- **ECR**: por **armazenamento** das imagens e transferência de dados.

## Segurança e responsabilidade compartilhada
No **Fargate**, a AWS cuida dos servidores e do SO do hospedeiro; o cliente cuida da **imagem, do código, das permissões (roles) e dos dados**. Em contêineres sobre **EC2**, o cliente também aplica patches nos hosts. O **Amazon Inspector** varre imagens do ECR em busca de vulnerabilidades.

## O que o professor falou
🎓 **Aula 1:** citou **ECR, EKS e Fargate** entre os serviços que "**podem cair**" na prova. Não detalhou cada um. Por isso a regra é fixar o papel: ECR guarda, ECS/EKS orquestram, Fargate dá a capacidade sem servidor.

## Como a prova cobra
- Executar contêineres Docker **sem provisionar nem gerenciar servidores** → **AWS Fargate** (distratores: ECR, Dedicated Hosts, SQS).
- Empresa **já usa Kubernetes** e quer serviço gerenciado → **Amazon EKS** (distratores: ECS, ECR, Lambda).
- Afirmações corretas: **ECR armazena imagens** e **ECS orquestra e pode usar Fargate ou EC2**.
- Quer sair de gerenciar o cluster Docker em EC2 → **Fargate**. Controle total dos recursos que hospedam → **EC2**.
- Pegadinha: ⚠️ "Fargate **não** exige que o cliente aplique patches nos hosts" é a afirmação correta; quem diz o contrário é distrator. Outra: ECR **não executa** contêineres.

## Para explicar em voz alta (30 a 60 segundos)
"Contêiner é o aplicativo empacotado com tudo o que precisa, que roda igual em qualquer lugar; Docker é a ferramenta famosa. Na AWS, o ECR é o armazém de imagens. O ECS é o orquestrador da AWS que coloca os contêineres para rodar, e o EKS faz o mesmo com Kubernetes. Para rodar, eu escolho entre instâncias EC2, que eu gerencio, ou o Fargate, que é serverless e eu não vejo servidor. Em resumo: ECR guarda, ECS e EKS organizam, Fargate fornece a máquina."

## Teste-se
**P:** Qual serviço armazena imagens de contêiner?
**R:** Amazon ECR.

**P:** Qual a diferença entre ECS e EKS?
**R:** ECS é o orquestrador próprio da AWS; EKS é o Kubernetes gerenciado.

**P:** O que o Fargate resolve?
**R:** Executar contêineres sem provisionar nem gerenciar servidores.

**P:** O Fargate substitui o ECS?
**R:** Não, ele fornece a capacidade para ECS ou EKS.

**P:** Fargate é parecido com Lambda. Qual a diferença?
**R:** Fargate roda contêineres; Lambda roda funções curtas disparadas por eventos.

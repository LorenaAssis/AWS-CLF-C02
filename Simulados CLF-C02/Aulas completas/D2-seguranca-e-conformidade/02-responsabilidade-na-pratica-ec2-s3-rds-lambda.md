# Responsabilidade compartilhada na prática: EC2, S3, RDS, Lambda e Fargate

> Domínio 2 · Tarefa 2.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 31 questões do banco
> Busca: Amazon EC2, Amazon RDS, AWS Lambda, AWS Fargate, sistema operacional convidado, hipervisor, patches, controle herdado, controle compartilhado

## Em uma frase
A linha entre "AWS" e "cliente" muda de lugar conforme o serviço: no EC2 você cuida de quase tudo acima do hardware; no RDS e no Lambda a AWS assume cada vez mais, mas o **dado, o acesso e (no Lambda) o código** continuam seus.

## Explicando como se fosse para um amigo
Imagine três jeitos de ter um carro. **EC2** é alugar a lataria: você escolhe o modelo, abastece, faz a revisão e responde pelas multas. **RDS** é contratar um motorista de aplicativo com o carro dele: ele cuida do motor e da revisão, você só diz para onde ir e quem entra no carro. **Lambda** é pegar um táxi só para um trecho: você só informa o endereço (seu código) e paga pela corrida.

Em todos, você nunca é dono da estrada nem do prédio da montadora (a infraestrutura). E em todos, o que você carrega no banco de trás (seus dados) e quem recebe a chave (as permissões) é com você.

## Como funciona
| Serviço | O que a AWS cuida | O que você cuida |
|---|---|---|
| **Amazon EC2** (IaaS) | Hardware, datacenter, rede, hipervisor | **Sistema operacional convidado e patches**, aplicações, security groups, firewall do SO, dados, IAM, criptografia |
| **Amazon S3** | Infraestrutura que guarda os objetos, durabilidade da plataforma, patches do serviço | **Quem acessa** (políticas do bucket, IAM, bloqueio de acesso público), **criptografia**, versionamento, ciclo de vida, o que é guardado |
| **Amazon RDS** | SO, patches do SO e do mecanismo do banco, backups automáticos, instalação, alta disponibilidade (se ativada) | Quem acessa o banco (usuários, IAM), security groups, criptografia ligada, **dados**, esquema e consultas, parâmetros |
| **AWS Lambda** (serverless) | Servidores, SO, **ambiente de execução (runtime)**, escala, patches | **Código e bibliotecas** da função, **permissões (função IAM)**, dados processados |
| **AWS Fargate** (contêineres sem gerenciar servidor) | Servidores e SO onde os contêineres rodam | Imagem do contêiner, aplicação, permissões da tarefa, rede, dados (a AWS cuida da infraestrutura e do SO do host; o cliente cuida de imagem, aplicação, permissões, rede e dados) |
| **Amazon DynamoDB** | Infraestrutura, SO, endpoints | Acesso às tabelas e permissões, dados, criptografia conforme a configuração |

**A régua:** quanto mais "gerenciado" ou "sem servidor", **menos você mexe no SO e na infraestrutura** e mais a AWS assume. Mas nunca zera: IAM, dados e firewall lógico não saem de você.

**Como lembrar sem decorar:** pergunte "existe um sistema operacional que eu administro?". No EC2 sim, então patches são seus. No RDS, Lambda e Fargate não, então o SO é da AWS.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "patches no sistema operacional convidado" do EC2 | **Cliente** |
| "patches no SO e no mecanismo do banco" no RDS | **AWS** |
| "ambiente de execução do Lambda", "SO do Lambda" | **AWS** |
| "código da função", "permissões da função" | **Cliente** |
| "infraestrutura que suporta o S3", "hardware dos hosts", "hipervisor" | **AWS** |
| "bucket policy", "acesso às tabelas", "permissões de acesso ao banco" | **Cliente** |
| "patches" como controle com os dois lados | **Controle compartilhado** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Banco no EC2 x banco no RDS | No EC2 você aplica patches no SO e no banco. No RDS a AWS faz. Banco gerenciado = menos responsabilidade sua |
| Lambda x EC2 | No Lambda não há SO para você corrigir. No EC2 há |
| Criptografia ligada x criptografia disponível | A AWS oferece o recurso; **escolher e ativar** é do cliente |
| Segurança do S3 x segurança no S3 | Infraestrutura do S3 é da AWS. Política do bucket e o que fica público é do cliente |
| Controle herdado x compartilhado | Herdado: só AWS (segurança física). Compartilhado: patches, configuração, treinamento |

## Preço e custo
Serviços gerenciados (RDS, Lambda, Fargate) cobram a mais pelo trabalho que a AWS assume, mas reduzem seu custo operacional (menos horas de administração). Detalhes de preço ficam nos tópicos de cada serviço no Domínio 3 e 4.

## Segurança e responsabilidade compartilhada
Este tópico é a responsabilidade compartilhada aplicada. Resumo mental: **EC2 = você patcha o SO. RDS/Lambda/Fargate = a AWS cuida da base. S3 e DynamoDB = a AWS cuida da plataforma, você cuida de quem acessa e do dado.**

## O que o professor falou
🎓 **Aula 2:** a responsabilidade depende do serviço usado. Questão que ele fez: empresa guarda dados no S3 e pergunta qual tarefa é da AWS → **proteger a infraestrutura que suporta o armazenamento do S3** (política de bucket e ciclo de vida são do cliente). Na **Aula 1** ele lembrou que dá para montar um banco no EC2, mas aí "você terá mais responsabilidade" (patches, SO), em contraste com o RDS gerenciado.

## Como a prova cobra
- "Quem aplica patches no SO convidado de uma instância EC2?" → **o cliente**. Distrator: "a AWS e o cliente, igualmente".
- "Ao usar Lambda, qual é responsabilidade da AWS?" → **patches e gerenciamento do SO e do ambiente de execução**. Distratores: código, permissões e dados (do cliente).
- "Responsabilidade do cliente com Lambda" → **o código e as bibliotecas** que rodam na função.
- "Responsabilidade do cliente com DynamoDB" → **acesso às tabelas / permissões de acesso**. Se a questão perguntar o que é da AWS: "infraestrutura e sistema operacional".
- ⚠️ Pegadinha: "a AWS aplica patches no SO convidado do EC2". Falso. Quem aplica patches na **infraestrutura** é a AWS; no **convidado** é você.

## Para explicar em voz alta (30 a 60 segundos)
"A divisão muda conforme o serviço. No EC2 eu administro o sistema operacional, então aplicar patch é comigo. No RDS a AWS cuida do sistema e do banco, eu cuido de quem acessa e dos dados. No Lambda ela cuida até do ambiente de execução, eu só cuido do código e das permissões. Em todos, dado e acesso são meus. Quanto mais gerenciado, menos eu administro."

## Teste-se
**P:** Você migrou o banco do EC2 para o RDS. O que deixou de ser seu?
**R:** Patches do SO e do mecanismo do banco.

**P:** No Lambda, o que continua com o cliente?
**R:** Código, bibliotecas, permissões (função IAM) e dados.

**P:** No S3, quem define se um bucket é público?
**R:** O cliente.

**P:** Quem corrige o hipervisor dos hosts do EC2?
**R:** A AWS.

**P:** Por que o EC2 dá mais trabalho de segurança que o Lambda?
**R:** Porque no EC2 existe um SO convidado que o cliente administra.

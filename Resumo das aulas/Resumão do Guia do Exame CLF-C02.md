# Guia completo do exame CLF-C02, com as palavras-chave do professor

- **Fonte:** *Guia do exame AWS Certified Cloud Practitioner (CLF-C02), versão 1.2*, em português, publicado pela AWS. O PDF original está salvo na Área de Trabalho: `Guia do Exame CLF-C02 (AWS oficial).pdf`.
- **Como ler este resumo:**
  - Texto normal = conteúdo do guia.
  - Frases de **(complemento)** = explicação curta que eu acrescentei para você lembrar o que cada serviço faz. Isso **não está no guia**.
  - **Novo:** a seção 7 traz, para cada serviço, as **palavras-chave que o professor usou nas Aulas 1 e 2**. Os resumos completos de cada aula estão nas abas **Aula 1** e **Aula 2**.
  - Ao final há o cruzamento com o que o instrutor destacou nas Aulas 1 e 2.

---

## 1. O exame em números

| Item | Valor |
|---|---|
| Código / versão | CLF-C02 (em uso desde 19/09/2023; substituiu o CLF-C01) |
| Perguntas | **65 no total**: **50 pontuadas** + **15 não pontuadas** (não identificadas no exame) |
| Tempo | 90 minutos (informação oficial da AWS, fora do texto do guia) |
| Tipos | **Múltipla escolha** (1 certa + 3 distratores) e **múltipla resposta** (2 ou mais certas entre 5 ou mais opções) |
| Resultado | **Aprovado ou reprovado** |
| Pontuação | Escala de **100 a 1.000**; **mínimo para aprovar: 700** |
| Modelo de pontuação | **Compensatório**: você não precisa passar em cada domínio, só no exame geral |
| Pergunta em branco | Conta como **errada** |
| Chute | **Sem penalidade**: nunca deixe em branco |
| Candidato ideal | Até **6 meses** de exposição à nuvem AWS (design, implementação ou operações), de qualquer cargo |

**Dica do instrutor:** como você não sabe quais 15 são as não pontuadas, **responda todas como se valessem**.

### O que o exame valida
1. Explicar o **valor** da nuvem AWS.
2. Entender o **Modelo de responsabilidade compartilhada**.
3. Entender o **AWS Well-Architected Framework**.
4. Entender as **práticas de segurança**.
5. Entender **cobrança, aspectos econômicos e custos**.
6. Descrever e posicionar os **principais serviços** (computação, rede, banco de dados, armazenamento).
7. Identificar serviços para **casos de uso comuns**.

### O que está FORA do escopo (tarefas que não se espera que você faça)
Codificação · Design de arquitetura em nuvem · Solução de problemas · Implementação · Testes de carga e de desempenho.

---

## 2. Os 4 domínios e seus pesos

| Domínio | Peso (do conteúdo pontuado) | ≈ nº de perguntas pontuadas (de 50) |
|---|---|---|
| **1. Conceitos de nuvem** | 24% | ~12 |
| **2. Segurança e conformidade** | 30% | ~15 |
| **3. Tecnologia e serviços da nuvem** | **34%** | ~17 |
| **4. Cobrança, preços e suporte** | 12% | ~6 |

> O Domínio 3 é o maior, mas **segurança + conceitos** somam 54%. Quem domina os conceitos (Well-Architected, CAF, responsabilidade compartilhada, IAM) garante mais da metade da prova.

---

## 3. Domínio 1: Conceitos de nuvem (24%)

### 1.1 Definir os benefícios da nuvem AWS
- **Conhecimento:** proposta de valor da nuvem AWS.
- **Habilidades:**
  - Benefícios da **infraestrutura global** (velocidade de implantação, alcance global).
  - Vantagens da **alta disponibilidade, elasticidade e agilidade**.
- **(complemento)** As 6 vantagens: trocar despesa de capital por variável · economias de escala · parar de adivinhar capacidade · velocidade e agilidade · parar de gastar com data centers · ficar global em minutos.

### 1.2 Identificar os princípios de design da nuvem AWS
- **Conhecimento:** **AWS Well-Architected Framework**.
- **Habilidades:** conhecer os **6 pilares** e **diferenciá-los**:

| Pilar | Ideia central (complemento) |
|---|---|
| Excelência operacional | Operar, monitorar e melhorar continuamente; mudanças pequenas e reversíveis |
| Segurança | Proteger dados, sistemas e recursos; rastreabilidade; menor privilégio |
| Confiabilidade | Recuperar-se de falhas automaticamente; testar recuperação |
| Eficiência de desempenho | Usar recursos de forma eficiente; serverless; experimentar |
| Otimização de custos | Evitar gasto desnecessário; medir; modelo de consumo |
| Sustentabilidade | Reduzir o impacto ambiental da carga de trabalho |

### 1.3 Compreender os benefícios e as estratégias de migração
- **Conhecimento:** estratégias de **adoção** da nuvem; **recursos** para apoiar a jornada de migração.
- **Habilidades:**
  - Componentes do **AWS CAF** (Cloud Adoption Framework): **reduzir risco comercial, melhorar desempenho em ESG (ambiental, social, governança), aumentar receita, aumentar eficiência operacional**.
  - Identificar **estratégias de migração** adequadas (ex.: **replicação de banco de dados** e **AWS Snowball**).
- **(complemento)** Perspectivas do CAF: Negócios, Pessoas, Governança, Plataforma, Segurança, Operações. Estratégias "7 Rs": rehost, replatform, refactor, repurchase, retire, retain, relocate.
- *Novidade do CLF-C02:* esta tarefa (1.3) e o CAF foram **adicionados** em relação ao CLF-C01.

### 1.4 Compreender os conceitos dos aspectos econômicos da nuvem
- **Conhecimento:** aspectos econômicos da nuvem; economia de custos da migração.
- **Habilidades:**
  - **Custos fixos × variáveis**.
  - Custos associados a ambientes **on-premises**.
  - Estratégias de licenciamento: **BYOL (Bring Your Own License) × licenças incluídas**.
  - **Dimensionamento correto (rightsizing)**.
  - Benefícios da **automação**.
  - Aspectos econômicos do **dimensionamento** (economia de escala).

---

## 4. Domínio 2: Segurança e conformidade (30%)

### 2.1 Modelo de responsabilidade compartilhada
- Reconhecer os **componentes** do modelo.
- Descrever as responsabilidades do **cliente**, da **AWS** e as **compartilhadas**.
- Entender como as responsabilidades **mudam conforme o serviço** usado (ex.: **Amazon RDS, AWS Lambda, Amazon EC2**).
- **(complemento)** AWS = segurança **DA** nuvem. Cliente = segurança **NA** nuvem. Quanto mais gerenciado o serviço (Lambda, RDS), menos o cliente administra.

### 2.2 Conceitos de segurança, governança e conformidade
- **Conhecimento:** conceitos de conformidade e governança; benefícios da segurança na nuvem (ex.: **criptografia**); **onde capturar e localizar logs** de segurança.
- **Habilidades:**
  - Onde achar informações de conformidade: **AWS Artifact**.
  - Necessidades de conformidade **entre localizações geográficas ou setores**.
  - Como proteger recursos: **Amazon Inspector, AWS Security Hub, Amazon GuardDuty, AWS Shield**.
  - Opções de criptografia: **em trânsito** e **em repouso**.
  - Serviços de governança e conformidade: **CloudWatch** (monitoramento), **CloudTrail** (auditoria), **AWS Audit Manager**, **AWS Config**, relatórios de acesso.
  - Reconhecer que **os requisitos de conformidade variam entre os serviços** da AWS.

### 2.3 Recursos de gerenciamento de acesso
- **Conhecimento:** **IAM**; **importância de proteger a conta raiz (root)**; **princípio de menor privilégio**; **IAM Identity Center** (antigo AWS SSO).
- **Habilidades:**
  - **Chaves de acesso**, **políticas de senha** e **armazenamento de credenciais** (**AWS Secrets Manager**, **AWS Systems Manager**).
  - Métodos de autenticação: **MFA**, **IAM Identity Center**, **perfis (roles) do IAM entre contas**.
  - Definir **grupos, usuários, políticas personalizadas e gerenciadas** seguindo o menor privilégio.
  - **Tarefas que só o usuário-raiz pode realizar** e **como proteger o usuário-raiz**.
  - Tipos de identidade (ex.: **federada**).

### 2.4 Componentes e recursos de segurança
- **Conhecimento:** recursos e documentação de segurança que a AWS fornece.
- **Habilidades:**
  - Descrever **AWS WAF, AWS Firewall Manager, AWS Shield, Amazon GuardDuty**.
  - Saber que há **produtos de segurança de terceiros no AWS Marketplace**.
  - Onde achar informações de segurança: **AWS Knowledge Center, AWS Security Center, blog de segurança da AWS**.
  - Usar serviços para identificar problemas de segurança (ex.: **AWS Trusted Advisor**).

---

## 5. Domínio 3: Tecnologia e serviços da nuvem (34%)

### 3.1 Métodos de implantação e operação
- Formas de **provisionar e operar** na AWS e de **acessar** os serviços.
- Decidir entre **APIs/SDKs/CLI**, **Console de Gerenciamento** e **infraestrutura como código (IaC)**.
- Avaliar se a necessidade é **operação única** ou **processo repetível**.
- Modelos de implantação: **nuvem, híbrido e on-premises**.

### 3.2 Infraestrutura global
- **Regiões, Zonas de Disponibilidade (AZs) e locais da borda (edge locations)**.
- Como conseguir **alta disponibilidade usando várias AZs**.
- **AZs não compartilham pontos únicos de falha.**
- **Quando usar várias Regiões:** recuperação de desastres, continuidade de negócio, **baixa latência** para usuários finais e **soberania de dados**.
- **Benefícios dos locais da borda.**

### 3.3 Computação
- Tipos de instância do **EC2** (ex.: otimizada para computação, otimizada para armazenamento).
- Opções de **contêiner**: **Amazon ECS** e **Amazon EKS**.
- Opções **sem servidor**: **AWS Fargate** e **Lambda**.
- **Auto Scaling** dá **elasticidade**.
- Finalidade dos **balanceadores de carga**.

### 3.4 Banco de dados
- Quando usar **banco hospedado no EC2** × **banco gerenciado pela AWS**.
- **Relacionais:** Amazon **RDS** e **Aurora**.
- **NoSQL:** **DynamoDB**.
- **Em memória:** **ElastiCache**.
- **Migração:** **AWS DMS** (Database Migration Service) e **AWS SCT** (Schema Conversion Tool).

### 3.5 Redes
- Componentes da **VPC**: **sub-redes** e **gateways**.
- Segurança na VPC: **ACLs de rede**, **grupos de segurança**, **Amazon Inspector**.
- Finalidade do **Amazon Route 53**.
- Conectividade com a AWS: **AWS VPN** e **AWS Direct Connect**.

### 3.6 Armazenamento
- **Armazenamento de objetos** (S3) e **diferenças entre as classes de armazenamento** do S3.
- **Em bloco:** **Amazon EBS** e **armazenamento de instância**.
- **Sistemas de arquivos:** **Amazon EFS** e **Amazon FSx**.
- **Arquivos em cache:** **AWS Storage Gateway**.
- Casos de uso das **políticas de ciclo de vida** e do **AWS Backup**.

### 3.7 IA/ML e analytics
- **IA/ML:** **Amazon SageMaker IA, Amazon Lex, Amazon Kendra** e as tarefas que realizam.
- **Analytics:** **Amazon Athena, Amazon Kinesis, AWS Glue, Amazon QuickSight**.

### 3.8 Outras categorias dentro do escopo
- **Integração de aplicações:** **EventBridge, SNS, SQS**.
- **Aplicações empresariais:** **Amazon Connect, Amazon SES**.
- **Capacitação de clientes:** **AWS Support**.
- **Ferramentas do desenvolvedor:** **CodeBuild, CodePipeline, X-Ray**.
- **Computação para usuário final:** **AppStream 2.0, WorkSpaces, WorkSpaces Secure Browser**.
- **Frontend web e mobile:** **AWS Amplify, AWS AppSync**.
- **IoT:** **AWS IoT Core**.
- **Habilidades:** escolher o serviço certo para entregar **mensagens, alertas e notificações**, atender **aplicações empresariais** e oferecer **suporte comercial**; saber qual serviço apresenta **VMs** nas máquinas dos usuários finais.

---

## 6. Domínio 4: Cobrança, preços e suporte (12%)

### 4.1 Modelos de preços
- **Opções de compra de computação:** **sob demanda, instâncias reservadas, spot, Savings Plans, hosts dedicados, instâncias dedicadas e reserva de capacidade**.
- **Opções e níveis de armazenamento.**
- **Habilidades:**
  - Quando usar cada opção de compra.
  - **Flexibilidade das instâncias reservadas** e **como se comportam no AWS Organizations**.
  - Custos de **transferência de dados**: **entrada × saída**, entre Regiões ou dentro da mesma Região.
  - Preços das opções e níveis de armazenamento.

### 4.2 Gerenciamento de cobrança, orçamento e custos
- **Conhecimento:** suporte e informações de cobrança; preços dos serviços; **AWS Organizations**; **tags de alocação de custos**.
- **Habilidades:**
  - **AWS Budgets** e **AWS Cost Explorer**.
  - **Calculadora de Preços da AWS**.
  - **Cobrança consolidada** e alocação de custos no Organizations.
  - **Tipos de tags de alocação de custos** e relação com os **Relatórios de custo e uso da AWS (CUR)**.

### 4.3 Recursos técnicos e opções do AWS Support
- **Conhecimento:** recursos e documentação nos sites oficiais; **planos do AWS Support**; função da **Rede de Parceiros da AWS (APN)** (ISVs e integradores de sistemas).
- **Habilidades:**
  - Localizar **whitepapers, blogs e documentação**.
  - Recursos técnicos: **recomendações da AWS, AWS Knowledge Center, AWS re:Post**.
  - **Planos de suporte:** atendimento ao cliente e comunidades (Basic), **Developer**, **Business**, **Enterprise On-Ramp** (suporte empresarial rápido), **Enterprise**.
  - Função do **Trusted Advisor**, do **AWS Health Dashboard** e da **API do AWS Health** para gerenciar e monitorar ambientes (inclui otimização de custos).
  - Função da **equipe de confiança e segurança (Trust & Safety)** para **denunciar abuso** de recursos AWS.
  - Função dos **parceiros**: AWS Marketplace, ISVs, integradores de sistemas; **benefícios de ser parceiro** (treinamento e certificação, eventos, descontos por volume).
  - Principais serviços do **AWS Marketplace**: gerenciamento de custos, governança e atribuição de direitos.
  - **Assistência técnica:** **AWS Professional Services** e **arquitetos de soluções da AWS**.

> ⚠️ O instrutor avisou que os planos de suporte do material são os "antigos", mas **ainda caem** nesta versão da prova. Eles devem mudar quando a certificação for atualizada (a previsão dele é 2027). Use o guia atual como referência.

---

## 7. Serviços do Apêndice A, com as palavras-chave do professor

**Como ler as tabelas:**
- **Serviço:** nome da lista oficial do guia (Apêndice A).
- **O que é:** explicação curta minha **(complemento)**.
- **Palavras-chave do professor:** o que ele falou sobre o serviço nas aulas, nas palavras dele. Se estiver como **"não citado"**, ele não falou desse serviço nas Aulas 1 e 2 (só o guia o inclui).
- **Aula:** A1 = Aula 1 · A2 = Aula 2.
- O que ele chamou de **"alta probabilidade de cair"** está com ⭐.

### 7.1 Computação, contêineres e sem servidor
| Serviço | O que é | Palavras-chave do professor | Aula |
|---|---|---|---|
| ⭐ **Amazon EC2** | Máquinas virtuais (IaaS) | **"Carro-chefe da AWS"**; servidores virtuais; hospedar sites, sistemas, aplicações; **IaaS: "grandes poderes, grandes responsabilidades"**; Elastic Compute Cloud; aluguel de máquinas virtuais; "probabilidade altíssima de cair"; cliente atualiza patches do SO e do banco que instalar; tipos: uso geral, otimizada para computação (**HPC**, GPU), memória, armazenamento (**IOPS**); nome `t2.2xlarge` = tipo + geração + tamanho; cobrança **por segundo** no Linux (**mínimo 60 s**) e **Windows por hora** (licença; ✅ a documentação atual da AWS cobra o Windows **por segundo** também, exceto SUSE e Windows em Dedicated Hosts) | A1, A2 |
| ⭐ **AWS Auto Scaling / EC2 Auto Scaling Group** | Ajusta a capacidade conforme a demanda | **Aumenta e diminui automaticamente** a quantidade de instâncias; **scaling out** (aumenta) e **scaling in** (diminui); exemplo da **Black Friday**; alarme do CloudWatch pode acionar | A1, A2 |
| ⭐ **AWS Elastic Beanstalk** | Publica a aplicação e a AWS cria a infraestrutura (PaaS) | **Caiu 3 vezes nas provas dele**; o programador sobe o código e o Beanstalk cria banco, instâncias e regras; **"você não precisa saber criar infraestrutura"**; é **PaaS** | A1 |
| ⭐ **AWS Lambda** | Código sem gerenciar servidor | **Serverless**; "executar código sem precisar administrar servidores"; "cai costumeiramente"; no CloudWatch aparece execução e duração | A1, A2 |
| **Amazon ECR** | Registro de imagens de contêiner | Citado como serviço de contêiner que **pode cair** ("registra imagens") | A1 |
| **Amazon EKS** | Kubernetes gerenciado | Citado como serviço de contêiner que pode cair ("Kubernetes") | A1 |
| **AWS Fargate** | Contêineres sem gerenciar servidores | Citado entre os serviços de contêiner que podem cair | A1 |
| Amazon ECS, AWS Batch, Amazon Lightsail, AWS Outposts | Orquestração de contêineres, jobs em lote, servidores simples, AWS no seu data center | **Não citado** nas aulas | — |

### 7.2 Banco de dados
| Serviço | O que é | Palavras-chave do professor | Aula |
|---|---|---|---|
| ⭐ **Amazon RDS** | Banco **relacional** gerenciado | **"O R de RDS é de relacional"**; "totalmente gerenciado pela AWS"; **PaaS** (você só configura e usa); motores MySQL, PostgreSQL, MariaDB, Microsoft, IBM; opções **single-AZ**, **multi-AZ** e **multi-AZ cluster** (principal para escrita e réplicas de leitura); você configura usuário, senha e frequência do backup; banco no EC2 = você cuida de SO e patches | A1 |
| ⭐ **Amazon DynamoDB** | NoSQL | **Não relacional**; **"chave e valor"** | A1 |
| ⭐ **Amazon Aurora** | Relacional criado pela AWS | **"Criado pela própria AWS"**; compatível com **MySQL e PostgreSQL**; **alto desempenho**; **até 5x mais rápido que o MySQL**; "importantíssimo", "cai muito" | A1 |
| Amazon Redshift, Amazon DocumentDB | Data warehouse, banco de documentos | Só citados como "existem outros bancos"; podem cair, mas ele priorizou RDS, DynamoDB e Aurora | A1 |
| Amazon ElastiCache, Amazon Neptune | Cache em memória, banco de grafos | **Não citado** | — |

### 7.3 Redes e entrega de conteúdo
| Serviço | O que é | Palavras-chave do professor | Aula |
|---|---|---|---|
| ⭐ **Amazon VPC** | Rede virtual privada | **"Rede virtual privada dentro da AWS"**; redes, sub-redes, regras de acesso; no modelo IaaS ele citou **Internet Gateway** e **NAT Gateway** | A1 |
| ⭐ **Amazon Route 53** | DNS | **Serviço de DNS**; **também vende domínios**; política de roteamento | A1 |
| ⭐ **Amazon CloudFront** | CDN | **CDN = Content Delivery Network**; entrega vídeo, site, foto, documento com **menor latência**; usa **pontos de presença**; "não é ingessado, entrega qualquer conteúdo" | A1, A2 |
| ⭐ **Elastic Load Balancing** | Balanceador de carga | **Divide o tráfego entre as instâncias** para não sobrecarregar nenhuma; exemplo **Black Friday** com EC2 + Auto Scaling | A1 |
| Amazon API Gateway, AWS Direct Connect, AWS Global Accelerator, AWS PrivateLink, AWS Transit Gateway, AWS VPN | APIs, conexão dedicada, aceleração de rede, acesso privado, hub de redes, VPN | **Não citados** (o Global Accelerator só apareceu na lista do Shield Advanced) | A2 (só Global Accelerator) |

### 7.4 Armazenamento
| Serviço | O que é | Palavras-chave do professor | Aula |
|---|---|---|---|
| ⭐ **Amazon S3** | Armazenamento de **objetos** | **"Serviço de armazenamento de objetos"**; arquivo, imagem, vídeo, documento, backup; bucket; **S3 Read Only** = somente leitura (exemplo do analista); política **S3 Full Access** dá acesso total | A1, A2 |
| ⭐ **Amazon S3 Glacier** | Arquivamento de longo prazo | **"Armazenamento frio"** (floco de neve); **longo prazo**; acesso raro; **palavra-chave: arquivamento**; **tem criptografia** | A1 |
| ⭐ **Amazon EBS** | Disco em **blocos** para EC2 | **"Armazenamento em blocos para instâncias"**; **SSD ou HD mecânico**; "anexado virtualmente" ao EC2 | A1, A2 |
| **Família AWS Snow** | Transporte físico de dados | **Snowcone, Snowball e Snowmobile**; ele disse que o **Snowmobile foi descontinuado** | A1 |
| Amazon EFS, Amazon FSx, AWS Storage Gateway, AWS Backup, AWS Elastic Disaster Recovery | Arquivos compartilhados, sistemas de arquivos, ponte on-premises, backup, DR | **Não citados** | — |

### 7.5 Segurança, identidade e conformidade
| Serviço | O que é | Palavras-chave do professor | Aula |
|---|---|---|---|
| ⭐ **AWS IAM** | Identidade e acesso | **Gratuito a nível de conta**; "quem pode acessar os recursos"; **usuário**, **grupo**, **função (role)**, **política**; **root não se compartilha nem se usa no dia a dia**; **menor privilégio**; **MFA** = segundo fator; "cai com toda certeza" | A1, A2 |
| ⭐ **AWS WAF** | Firewall de aplicações web | **Camada 7**; bloqueia **SQL injection** e **XSS**; **bloqueia países**; limita tamanho e quantidade de requisições por segundo; integra com **CloudFront**; "cai praticamente 100%" | A1, A2 |
| ⭐ **AWS Shield** | Proteção contra DDoS | **Ataques de negação de serviço distribuído (DDoS)**, bots; **Standard**: gratuito, toda conta, camadas 3 e 4; **Advanced**: pago, **suporte 24x7 (DRT)**, protege EC2, balanceadores, CloudFront, Global Accelerator, Route 53 | A1, A2 |
| ⭐ **AWS Artifact** | Relatórios de conformidade | **"Documentos de segurança e conformidade"**; **artefatos**; **ISO, PCI, SOC**; acordos **BAA e HIPAA**; auditoria interna; "a clínica de estética pode ir para a nuvem?" | A1, A2 |
| AWS Audit Manager, AWS Certificate Manager, AWS CloudHSM, Amazon Cognito, Amazon Detective, AWS Directory Service, AWS Firewall Manager, Amazon GuardDuty, Amazon Inspector, AWS KMS, Amazon Macie, AWS RAM, AWS Secrets Manager, AWS Security Hub | Ver o guia (Apêndice A) | **Não citados** nas aulas | — |

### 7.6 Gerenciamento e governança
| Serviço | O que é | Palavras-chave do professor | Aula |
|---|---|---|---|
| ⭐ **Amazon CloudWatch** | Observabilidade | **Observabilidade, monitoramento**; **métricas, logs, alarmes**; coleta na nuvem **e no on-premises**; padrão **5 minutos** (detalhado 1 min); **não monitora memória RAM** por padrão; dashboards; alarme aciona **SNS** ou **Auto Scaling**; estados **OK, alarme, dados insuficientes** | A1, A2 |
| ⭐ **AWS CloudTrail** | Registro de chamadas de API | **"O X9"** (dedura); **quem fez o quê, quando, de onde**; **"não existe anônimo na nuvem"**; **governança, conformidade, auditoria**; exemplo do **bucket com contracheques apagado** | A1, A2 |
| ⭐ **AWS Config** | Registro e avaliação de configuração | **Checklist/padrão** de configuração; mostra a **alteração** de recursos (T2 → T3, portas abertas); **regional**; trabalha com **SNS** e guarda histórico no **S3** | A1, A2 |
| ⭐ **AWS Trusted Advisor** | Recomendações | **"O conselheiro"**: **só recomenda, não faz nada sozinho**; categorias: **custo, desempenho, segurança, tolerância a falhas, limites de serviço, excelência operacional**; exemplos: instância parada há 3 meses, porta 80 aberta, RDS em single-AZ; **depende do plano de suporte** | A1, A2 |
| ⭐ **AWS Organizations** | Várias contas | **Gerenciar múltiplas contas**; conta principal (master); **faturamento consolidado** (consolidated billing); **SCP** (políticas de controle de serviços); **OUs**; **API para criar contas em segundos**; é **global** | A2 |
| ⭐ **AWS CloudFormation** | Infraestrutura como código | **"Infraestrutura como código"** | A1 |
| ⭐ **AWS Budgets** | Orçamentos com alertas | **"Orçamento"**: define um limite (ex.: US$ 500/mês) e **avisa por e-mail** em 20%, 40%, 80%, 100% | A1, A2 |
| ⭐ **AWS Cost Explorer** | Análise de gastos | **Analisa o que você já gastou**; dashboard ao longo do tempo | A1 |
| ⭐ **Calculadora de Preços (Pricing Calculator)** | Estimativa de custos | **Estima custos antes de criar**; "acabou o achismo"; dá para achar no Google ("AWS Price Calculator") | A1 |
| Amazon SNS | Notificações | Usado por CloudWatch e Config para **notificar** o administrador | A2 |
| AWS Console, Compute Optimizer, Control Tower, Health Dashboard, License Manager, Service Catalog, Service Quotas, Systems Manager, Well-Architected Tool | Ver o guia | **Não citados** (o **Well-Architected** como *conceito* foi muito citado; ver seção 12) | — |

### 7.7 Migração, analytics, aplicações e outros
| Serviço | O que é | Palavras-chave do professor | Aula |
|---|---|---|---|
| **AWS Glue** e **Amazon Athena** | ETL / consultas SQL no S3 | **"Já caiu na minha prova"** (Glue) | A1 |
| **AWS DataSync**, **AWS DMS**, **AWS Migration Hub** | Migração de dados e bancos, painel de migrações | **"Já caíram no meu exame"** | A1 |
| **Amazon Connect** | Central de atendimento | Exemplo de **SaaS** ("é só usar") | A1 |
| **Amazon Rekognition** | Análise de imagens | Exemplo de **SaaS** ("serviço de reconhecimento") | A1 |
| **Amazon AppStream 2.0** e **Amazon WorkSpaces** | Computação do usuário final | Citados como serviços que podem cair | A1 |
| **Amazon Kendra** | Busca inteligente | Citado; a transcrição sobre sua saída do catálogo está confusa (conferir) | A1 |
| Amazon EventBridge, SQS, Step Functions, SES, CodeBuild, CodePipeline, X-Ray, Amplify, AppSync, IoT Core, Amazon Q, Comprehend, Lex, Polly, SageMaker, Textract, Transcribe, Translate, QuickSight, Kinesis, EMR, OpenSearch, Migration Evaluator, Application Discovery, Application Migration Service, SCT, Marketplace, Support | Ver o guia | **Não citados** | — |

### 7.8 Resumo da cobertura das aulas
- **Falou bastante (estude com carinho):** EC2, S3, IAM, CloudWatch, CloudTrail, Config, Trusted Advisor, Organizations, WAF, Shield, Artifact, RDS, Aurora, DynamoDB, VPC, CloudFront, Route 53, ELB, Auto Scaling, Beanstalk, Lambda, Budgets, Cost Explorer, Calculadora, EBS, Glacier.
- **Só citou ("pode cair"):** Glue, Athena, DataSync, DMS, Migration Hub, ECR, EKS, Fargate, Redshift, AppStream, WorkSpaces, Kendra.
- **Não falou, mas estão no guia:** quase todo o resto. Veja o guia e a documentação oficial. O instrutor avisou que as aulas focam nos serviços core e que o guia (Apêndice A) é o norte.

---

## 8. Apêndice A: serviços FORA do escopo (não precisa estudar)

Analytics: AppFlow, Clean Rooms, Data Exchange, DataZone, MSK, Timestream para LiveAnalytics · Integração: AppFabric, Simple Workflow Service · Apps empresariais: WorkDocs, WorkMail · Computação: App Runner, Copilot, Wavelength · Custos: Application Cost Profiler, DevPay, Billing Conductor · Capacitação: Activate, IQ, Managed Services (AMS) · Banco de dados: Keyspaces, MemoryDB, AppConfig · Dev tools: Application Composer, CodeArtifact, CodeDeploy, CodeGuru, CloudShell, Device Farm · Jogos: GameLift, Lumberyard · IoT: Device Defender, Greengrass, Monitron · ML: Fraud Detector, Lookout for Metrics, Mechanical Turk, Panorama, Personalize · Governança: Chatbot, Data Lifecycle Manager, Elastic Transcoder, Launch Wizard · Mídia: AWS Elemental (vários), IVS · Migração: Refactor Spaces, Transfer Family · Redes: Cloud Map, Network Access Analyzer, Ground Station, VPC Lattice · Segurança: Cloud Directory, Network Firewall · Robótica: RoboMaker · Armazenamento: FSx para Lustre.

---

## 9. Tecnologias e conceitos que "podem aparecer" (Apêndice A, resumido)
APIs · Benefícios da migração · AWS CAF · Conformidade da AWS · Computação · Gerenciamento de custos · Bancos de dados · Tipos de instância EC2 (reservadas, sob demanda, spot) · Infraestrutura global (Regiões e AZs) · **Infraestrutura como código (IaC)** · AWS Knowledge Center · Machine learning · Gerenciamento e governança · Migração e transferência · Serviços de rede · **Rede de Parceiros (APN)** · Recomendações da AWS · Calculadora de Preços · **Professional Services** · AWS re:Post · SDKs · Segurança · Blog de segurança · **Modelo de responsabilidade compartilhada** · Arquitetos de soluções · Armazenamento · AWS Support Center · **Planos do AWS Support** · **Well-Architected Framework**.

---

## 10. O que mudou do CLF-C01 para o CLF-C02 (Apêndice B)
- **Adicionado:** tarefa **1.3** (benefícios e estratégias de migração, incluindo o **AWS CAF**).
- **Excluído:** nada.
- **Recategorizado:** 7 tarefas do C01 foram redistribuídas (ex.: "Identificar os principais serviços" virou 3.3 a 3.8; "recursos para suporte tecnológico" virou 4.3).
- Se um simulado antigo falar de "4 domínios do CLF-C01" ou não falar de CAF, ele está desatualizado.

---

## 11. Onde conseguir simulados oficiais da AWS

Segundo a pesquisa que fiz (páginas da AWS e Class Central; confira a disponibilidade e se há custo na sua conta do **AWS Skill Builder**):

| Produto oficial | O que é |
|---|---|
| **Exam Prep: Official Question Set (CLF-C02)** | **20 questões** oficiais no estilo da prova, no AWS Skill Builder (inscrição gratuita no curso) |
| **Exam Prep: Official Pretest (CLF-C02)** | **65 questões**, **90 minutos**, para simular o tempo da prova |
| **Official Practice Exam (CLF-C02)** | Simulado completo oficial (a página da AWS indica que exige assinatura do Skill Builder) |

- Página de referência da AWS sobre o conjunto oficial: https://training.resources.awscloud.com/associate-certification-articles/updated-cloud-practitioner-exam-prep-course
- Página de referência do simulado oficial: https://training.resources.awscloud.com/associate-certification-articles/updated-cloud-practitioner-clf-c02-practice-exam
- Guia do exame em português: https://d1.awsstatic.com/pt_BR/training-and-certification/docs-cloud-practitioner/AWS-Certified-Cloud-Practitioner_Exam-Guide.pdf
- Terceiros (não são da AWS; qualidade varia): Tutorials Dojo, Digital Cloud Training, Educative, Udemy.

---

## 12. Cruzamento com o que o instrutor enfatizou (Aulas 1 e 2)

| Tema | Onde está no guia | Ênfase do instrutor |
|---|---|---|
| 6 vantagens da nuvem | 1.1 | "100% de certeza que cai" |
| Well-Architected (6 pilares + princípios) | 1.2 | "Assunto que mais cai": 4 a 7 questões nas provas dele |
| CAF (6 perspectivas) | 1.3 | Cai, saber as perspectivas e o que compõe cada uma |
| Responsabilidade compartilhada | 2.1 | "Certeza absoluta": 3 a 5 questões; o quadro basta |
| IAM, MFA, root, menor privilégio | 2.3 | Cai muito |
| WAF, Shield, CloudTrail, Config, Artifact, Trusted Advisor | 2.2 e 2.4 | Aula 2 |
| Regiões, AZs, pontos de presença | 3.2 | "Vai cair" |
| EC2 (famílias de instância, cobrança) | 3.3 | Aula 1 |
| IaaS, PaaS, SaaS | 2.1 e 3.x | Aula 1 |

---

## 13. Checklist de estudo por tarefa

- [ ] 1.1 Vantagens, elasticidade, alta disponibilidade, agilidade
- [ ] 1.2 Os 6 pilares e como diferenciá-los
- [ ] 1.3 CAF (4 resultados e 6 perspectivas) e estratégias de migração
- [ ] 1.4 CapEx × OpEx, BYOL, rightsizing, automação
- [ ] 2.1 Quadro da responsabilidade compartilhada, e como muda por serviço (EC2 × RDS × Lambda)
- [ ] 2.2 Criptografia (trânsito/repouso), Artifact, CloudTrail, Config, GuardDuty, Inspector, Security Hub
- [ ] 2.3 IAM, root (tarefas exclusivas e proteção), MFA, roles, Identity Center, Secrets Manager
- [ ] 2.4 WAF, Shield, Firewall Manager, Trusted Advisor, onde achar informação de segurança
- [ ] 3.1 Console × CLI × SDK × IaC; modelos de implantação
- [ ] 3.2 Região × AZ × edge; quando usar várias Regiões
- [ ] 3.3 Tipos de EC2, ECS/EKS, Fargate/Lambda, Auto Scaling, ELB
- [ ] 3.4 RDS/Aurora, DynamoDB, ElastiCache, DMS/SCT
- [ ] 3.5 VPC (sub-redes, gateways), SG × NACL, Route 53, VPN × Direct Connect
- [ ] 3.6 Classes do S3, EBS × instance store, EFS/FSx, Storage Gateway, ciclo de vida, Backup
- [ ] 3.7 SageMaker/Lex/Kendra, Athena/Kinesis/Glue/QuickSight
- [ ] 3.8 EventBridge/SNS/SQS, Connect/SES, CodeBuild/CodePipeline/X-Ray, WorkSpaces/AppStream, Amplify/AppSync, IoT Core
- [ ] 4.1 Sob demanda, reservadas, spot, Savings Plans, hosts/instâncias dedicadas, transferência de dados
- [ ] 4.2 Budgets, Cost Explorer, Calculadora de Preços, Organizations, tags, CUR
- [ ] 4.3 Planos de suporte, Trusted Advisor, Health Dashboard, re:Post, Knowledge Center, APN, Marketplace, Professional Services

# Revisão Domínio 3: Tecnologia e serviços da nuvem (slides do professor)

## Roteiro da aula

1. AWS Auto Scaling Group (scale out/in, mínimo, desejado, máximo, health check, integração com ELB, arquitetura 3 tiers)
2. AWS Elastic Beanstalk (PaaS: você envia o código, a AWS monta o ambiente)
3. AWS Lambda (serverless, cobrança por requisição e duração)
4. Amazon EBS (armazenamento de blocos persistente para EC2, tipos SSD e HDD, snapshots)
5. Família AWS Snow (Snowcone, Snowball, Snowmobile)
6. Amazon VPC (rede virtual isolada, sub-redes, Internet Gateway, NAT Gateway, Security Group, NACL)
7. Amazon Route 53 (DNS, tipos de registro, políticas de roteamento, health check) e quick quiz
8. Amazon CloudFront (CDN, pontos de presença, segurança)
9. Elastic Load Balancing (tipos: ALB, NLB, GWLB, CLB)
10. Amazon RDS (banco relacional gerenciado, Multi-AZ)
11. Amazon DynamoDB (NoSQL chave-valor e documento)
12. AWS CloudFormation (infraestrutura como código)
13. Questões de fixação (Beanstalk, CloudFormation, RDS, DynamoDB, Aurora, CloudFront, VPC, ELB, Route 53)

## Assuntos principais

1. **AWS Auto Scaling Group (ASG)**: Escalabilidade automatizada: scale out adiciona instâncias e scale in remove. Você define quantidade mínima, desejada e máxima; faz health check, termina instâncias não saudáveis (unhealthy) e sobe novas. O ASG é gratuito, você paga só pelas instâncias em execução. Funciona junto do ELB, em Multi-AZ, na arquitetura de 3 camadas.
2. **AWS Elastic Beanstalk**: Serviço gerenciado e gratuito para implantar e escalar aplicações web; é PaaS. Upload do código (arquivo até 500 MB) ou via URL de bucket S3. Provisiona sozinho load balancer, Multi-AZ e Auto Scaling. Macete: você 'planta' o código e a AWS conecta os serviços.
3. **AWS Lambda**: Executa código sem provisionar ou gerenciar servidores (serverless). Escala sozinho, suporta várias linguagens e cobra pelo número de requisições e pela duração em milissegundos. Dá para otimizar tempo de execução e memória.
4. **Amazon EBS**: Armazenamento de blocos persistente, usado como disco em instâncias EC2 (recomendado para SO e banco de dados). Replicado dentro de uma única zona de disponibilidade (SLA 99,99%), redimensionável on-the-fly, criptografia em repouso, snapshots manuais ou automáticos (point-in-time) e cobrança pelo que é provisionado. SSD: General Purpose (gp2, gp3) e Provisioned IOPS (io1, io2, io2 Block Express). HDD: Throughput Optimized (st1), Cold (sc1) e Magnetic (standard).
5. **Família AWS Snow**: Migração física de dados: Snowcone (menor), Snowball (Storage Optimized 80 TB HDD / 210 TB SSD ou Compute Optimized) e Snowmobile (migrar petabytes). Os slides marcam alguns itens como descontinuados.
6. **Amazon VPC**: Seção isolada logicamente da nuvem, com rede virtual sob seu controle total (mesmo conceito de on-premises). Componentes: região e AZs, sub-redes pública e privada, tabela de rotas, Internet Gateway (sub-rede pública), NAT Gateway (sub-rede privada), Security Group (nível de instância) e Network ACL (nível de sub-rede).
7. **Amazon Route 53: DNS e registros**: Serviço de DNS (o nome vem da porta 53), funciona como lista telefônica de URLs para IPs. Registros: A (IPv4), AAAA (IPv6), CNAME (hostname para hostname) e ALIAS (domínio para recurso AWS como ELB, CloudFront, S3). Simples (sem health check), Ponderada/weighted (por peso, ex.: 70%/30%), Latência (menor latência), Failover (disaster recovery, com health check), Geolocalização (por região do usuário) e Valores múltiplos (até 8 registros íntegros, com health check). Também faz monitoramento de disponibilidade e registro de domínios.
8. **Amazon CloudFront**: CDN que entrega dados, vídeos, aplicações e APIs no mundo todo com baixa latência, usando pontos de presença (edge locations). Integra segurança com AWS WAF, AWS Shield (DDoS) e AWS Certificate Manager (SSL/TLS, HTTPS).
9. **Elastic Load Balancing (ELB)**: Distribui o tráfego de entrada entre alvos como EC2, contêineres, IPs e Lambda. ALB: camada 7 (HTTP/HTTPS). NLB: camada 4 (TCP/UDP/TLS). GWLB: camada 3, para appliances virtuais como firewall (GENEVE, porta 6081). CLB: legado, será descontinuado.
10. **Amazon RDS**: Banco relacional (SQL) gerenciado: a AWS cuida de patches, provisionamento de hardware e backup. Multi-AZ com réplica em outra zona dá alta disponibilidade e redundância. É a resposta para migrar um banco como MariaDB com a menor sobrecarga operacional.
11. **Amazon DynamoDB**: Banco NoSQL de chave-valor e documento, serverless, com latência de milissegundos, escalável virtualmente sem limite e com criptografia em repouso por padrão. Tabela é coleção de itens (até 400 KB); chave primária obrigatória (partição, mais classificação se composta); chave secundária opcional.
12. **AWS CloudFormation**: Infraestrutura como código: templates em JSON ou YAML descrevem os recursos e a stack os cria. Serve para replicar a infraestrutura várias vezes (teste e produção, outras regiões), com controle de versão.

## Serviços citados

- AWS Auto Scaling
- Amazon EC2
- Elastic Load Balancing (ELB)
- Application Load Balancer
- Network Load Balancer
- Gateway Load Balancer
- Classic Load Balancer
- AWS Elastic Beanstalk
- AWS Lambda
- Amazon API Gateway
- Amazon DynamoDB
- Amazon Simple Notification Service (SNS)
- Amazon CloudFront
- Amazon Simple Storage Service (S3)
- Amazon Elastic Block Store (EBS)
- AWS Snowcone
- AWS Snowball
- AWS Snowmobile
- Amazon VPC
- Internet Gateway
- NAT Gateway
- Security Group
- Network ACL (NACL)
- Amazon Route 53
- AWS WAF
- AWS Shield
- AWS Certificate Manager
- Amazon RDS
- Amazon Aurora
- Amazon Neptune
- Amazon Redshift
- AWS CloudFormation
- Amazon ElastiCache
- AWS OpsWorks
- Amazon EMR
- Amazon Elastic File System (EFS)
- Amazon WorkSpaces
- AWS Command Line Interface (CLI)
- VPC Endpoint

## Macetes e dicas de prova

- Auto Scaling Group é gratuito: paga-se só pelas instâncias.
- ASG: mínimo, desejado e máximo; health check troca instância unhealthy.
- Scale out = aumentar; scale in = diminuir.
- Elastic Beanstalk = PaaS: 'você planta o código e a AWS conecta os serviços'.
- Elastic Beanstalk também é gratuito; paga-se pelos recursos criados.
- Lambda = serverless; cobra por requisição e por milissegundo de duração.
- EBS = blocos persistentes, recomendado para SO e banco de dados; vive em UMA zona de disponibilidade.
- EBS: paga pelo que provisiona, não pelo que usa; snapshots são point-in-time.
- Snowmobile = migrar petabytes.
- VPC: Internet Gateway na sub-rede pública, NAT Gateway para a privada sair para a internet.
- Security Group = firewall no nível da instância; NACL = no nível da sub-rede.
- Route 53 vem da porta 53 do DNS.
- Registros: A = IPv4, AAAA = IPv6, CNAME = hostname para hostname, ALIAS = recurso AWS.
- Route 53: Ponderada = peso/porcentagem (teste A/B); Latência = menor latência; Failover = disaster recovery; Geolocalização = por região do usuário; Valores múltiplos = até 8 registros íntegros.
- CloudFront = CDN, público global e baixa latência; protegido por WAF, Shield e Certificate Manager.
- ALB = camada 7 (HTTP/HTTPS); NLB = camada 4 (TCP/UDP); GWLB = camada 3 (firewall, inspeção de pacotes); CLB = será descontinuado.
- ELB balanceia o tráfego entre vários recursos de computação (não entre regiões).
- RDS = relacional (SQL), menor sobrecarga operacional; Multi-AZ = alta disponibilidade.
- DynamoDB = NoSQL, serverless; chave primária obrigatória, secundária opcional; item até 400 KB.
- Aurora = relacional compatível com MySQL e PostgreSQL.
- CloudFormation = Infraestrutura como Código (JSON/YAML), replica ambientes e regiões.

## Questões dos slides

Nos slides, as alternativas erradas aparecem em vermelho no segundo slide de cada questão; a certa é a que sobra.

1. Empresa com duas instâncias reservadas EC2 de capacidades diferentes (sistema de RH) precisa distribuir as solicitações de forma equilibrada considerando o poder computacional. Qual política do Route 53?
   - **Resposta:** Ponderada. Define pesos diferentes para cada instância conforme a capacidade.

2. Qual serviço AWS oferece suporte à implantação e gerenciamento de aplicativos na Nuvem AWS?
   - A) AWS Auto Scaling Group (ASG)
   - B) AWS Elastic Beanstalk
   - C) AWS Route 53
   - D) AWS CloudFormation
   - **Resposta:** B) AWS Elastic Beanstalk. PaaS que implanta e gerencia a aplicação (você envia o código e a AWS monta o ambiente).

3. Qual serviço da AWS permite que os usuários criem cópias de recursos em regiões da AWS?
   - A) AWS Auto Scaling Group (ASG)
   - B) AWS Elastic Beanstalk
   - C) AWS Route 53
   - D) AWS CloudFormation
   - **Resposta:** D) AWS CloudFormation. Infraestrutura como código: o mesmo template replica recursos em várias regiões.

4. Empresa com banco MariaDB no local quer migrar para a AWS. Qual serviço hospeda com a MENOR sobrecarga operacional?
   - A) Amazon RDS
   - B) AWS Elastic Beanstalk
   - C) AWS Route 53
   - D) Amazon DynamoDB
   - **Resposta:** A) Amazon RDS. Banco relacional gerenciado (patches, backup e hardware por conta da AWS) com suporte a MariaDB.

5. Qual serviço AWS oferece a capacidade de hospedar um banco de dados NoSQL na Nuvem AWS?
   - A) Amazon RDS
   - B) AWS Elastic Beanstalk
   - C) AWS Route 53
   - D) Amazon DynamoDB
   - **Resposta:** D) Amazon DynamoDB. É o banco NoSQL de chave-valor e documento da AWS.

6. Qual serviço AWS é um banco de dados relacional compatível com MySQL e PostgreSQL?
   - A) Amazon Aurora
   - B) Amazon Neptune
   - C) AWS Redshift
   - D) Amazon DynamoDB
   - **Resposta:** A) Amazon Aurora. Aurora é relacional e compatível com MySQL e PostgreSQL; Neptune é grafo, Redshift é data warehouse e DynamoDB é NoSQL.

7. Empresa hospeda o site em EC2 e precisa alcançar público global com latência mínima. Qual serviço usar?
   - A) Amazon Route 53
   - B) Amazon CloudFront
   - C) AWS Elastic Load Balancing
   - D) AWS Lambda
   - **Resposta:** B) Amazon CloudFront. CDN que entrega conteúdo a partir de pontos de presença próximos do usuário.

8. Qual componente deve ser anexado a uma VPC para habilitar o acesso de entrada à Internet?
   - A) NAT Gateway
   - B) VPC Endpoint
   - C) Grupo de Segurança
   - D) Internet Gateway
   - **Resposta:** D) Internet Gateway. É o componente anexado à VPC que permite o tráfego com a internet na sub-rede pública.

9. Qual componente de VPC configura um firewall virtual no nível de instância do Amazon EC2?
   - A) NAT Gateway
   - B) VPC Endpoint
   - C) Grupo de Segurança
   - D) Internet Gateway
   - **Resposta:** C) Grupo de Segurança. Security Group atua no nível da instância (a NACL atua no nível da sub-rede).

10. Qual é o benefício de usar um Elastic Load Balancing (ELB) com aplicativos na Nuvem AWS?
   - A) Dimensionará automaticamente os recursos para atender à capacidade
   - B) Pode balancear o tráfego entre vários recursos de computação
   - C) Pode abranger várias regiões da AWS
   - D) Pode balancear o tráfego entre vários gateways de internet
   - **Resposta:** B) Um ELB pode balancear o tráfego entre vários recursos de computação. O ELB distribui o tráfego entre alvos; quem dimensiona é o Auto Scaling e o ELB não abrange regiões.

11. Empresa quer teste A/B: 80% do tráfego para a versão atual e 20% para a nova. Qual política do Route 53?
   - A) Simples
   - B) Múltiplos Valores
   - C) Baseada em Latência
   - D) Ponderada
   - **Resposta:** D) Política Ponderada. A política ponderada divide o tráfego por pesos (80/20).

12. Aplicação em duas regiões (us-east-1 e ap-southeast-1); usuários devem ir ao endpoint de menor latência de rede. Qual política do Route 53?
   - A) Simples
   - B) Múltiplos Valores
   - C) Baseada em Latência
   - D) Ponderada
   - **Resposta:** C) Política Baseada em Latência. Direciona o usuário ao endpoint com menor latência no momento da requisição.

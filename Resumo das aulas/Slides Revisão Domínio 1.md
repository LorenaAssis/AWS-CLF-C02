# Revisão Domínio 1: Conceitos de nuvem (slides do professor)

## Roteiro da aula
1. Guia do exame e categorias de serviços cobradas
2. Aviso: a revisão foca nos serviços mais frequentes
3. Definição de computação em nuvem
4. Seis vantagens da computação na nuvem
5. IaaS, PaaS e SaaS
6. Infraestrutura global (Região, AZ, Ponto de Presença)
7. Recursos gerenciados
8. Well-Architected Framework (pilares e princípios)
9. AWS Cloud Adoption Framework
10. Amazon EC2 (tipos de instância, cobrança)

## Assuntos principais
- **Definição de computação em nuvem**: Entrega sob demanda de recursos computacionais por uma plataforma de serviços via Internet, sem o gerenciamento ativo do usuário.
- **Seis vantagens da computação na nuvem**: Economizar (despesas variáveis em vez de capital), grandes economias de escala, parar de fazer suposições sobre capacidade, aumentar a velocidade e a agilidade, parar de gastar com data centers e tornar-se global em minutos.
- **IaaS, PaaS e SaaS**: IaaS: você gerencia SO, dados e aplicação (hospedar). PaaS: você cuida só de dados e aplicação (programar). SaaS: só usa o software. Analogia da pizza como serviço.
- **Infraestrutura global da AWS**: Região é um conjunto de zonas de disponibilidade em uma localização geográfica. Zona de Disponibilidade (AZ) é um ou mais data centers distantes km entre si, com energia, rede e conectividade redundantes. Pontos de Presença (Edge Locations) fazem cache para entregar conteúdo com menor latência.
- **Recursos gerenciados**: Um recurso é gerenciado quando a AWS cuida da camada anterior (atualizações, manutenção do SO e segurança). Exemplos: EC2 (IaaS), RDS (PaaS), Rekognition (SaaS).
- **AWS Well-Architected Framework: seis pilares**: Excelência Operacional, Segurança, Confiabilidade, Eficiência de Desempenho, Otimização de Custos e Sustentabilidade.
- **Princípios gerais e de design do Well-Architected**: Parar de adivinhar capacidade, testar em escala de produção, automatizar, permitir evolução, decidir com base em dados e usar gamedays. Design: escalabilidade vertical e horizontal, recursos descartáveis, automação, baixo acoplamento e serviços em vez de servidores.
- **AWS Cloud Adoption Framework (CAF)**: Conjunto de melhores práticas e orientações da AWS para ajudar organizações a desenvolver e implementar uma estratégia eficaz de adoção da nuvem.
- **Amazon EC2: definição e características**: Serviço web que fornece capacidade computacional segura e redimensionável na nuvem, modelo IaaS. Aluga máquinas virtuais e combina com EBS (volumes), ELB (balanceamento) e Auto Scaling (escala conforme a demanda).
- **Tipos de instância EC2 e nomenclatura**: Nome = família + geração + tamanho (ex.: t2.2xlarge). Tamanhos de nano a metal. t2.micro está no free tier (750 h/mês). Famílias: uso geral, computação, memória, armazenamento.
- **Cobrança e sistemas operacionais do EC2**: Suporta Windows, macOS e Linux. Cobrança por hora ou por segundo, com mínimo de 60 segundos.

## Serviços citados
- Amazon EC2
- Amazon EC2 Auto Scaling
- Amazon VPC
- Amazon Route 53
- Amazon CloudFront
- Elastic Load Balancing
- Amazon CloudWatch
- AWS Trusted Advisor
- AWS Organizations
- AWS Elastic Beanstalk
- AWS Lambda
- AWS CloudFormation
- AWS Config
- AWS CloudTrail
- Amazon RDS
- Amazon DynamoDB
- AWS Identity and Access Management (IAM)
- AWS WAF
- AWS Shield
- AWS Artifact
- AWS Cost Explorer
- AWS Budgets
- Amazon S3
- Amazon S3 Glacier
- Amazon Elastic Block Store
- Família AWS Snow
- Amazon Rekognition
- AWS Well-Architected
- AWS Cloud Adoption Framework
- AWS DataSync
- Amazon Connect
- AWS Outposts

## Macetes e dicas de prova
- Computação em nuvem = sob demanda, via internet, sem gerenciamento ativo do usuário.
- EC2 = IaaS: maior controle e flexibilidade (SO, rede, hardware virtualizado).
- E-mail e calendário totalmente gerenciados = SaaS.
- Região = conjunto de AZs; AZ = um OU mais data centers a quilômetros de distância.
- Edge Locations ou PoPs = cache de conteúdo (baixa latência).
- Seis pilares: Excelência Operacional, Segurança, Confiabilidade, Eficiência de Desempenho, Otimização de Custos, Sustentabilidade.
- Escalabilidade e Elasticidade não são pilares do Well-Architected.
- Recuperação automática de falhas = pilar Confiabilidade.
- Melhoria contínua de processos = Excelência Operacional.
- EC2 cobra por segundo, mínimo de 60 segundos (Linux e Windows).
- HPC = otimizada para computação; banco com muito IOPS = otimizada para armazenamento.
- t2.micro = free tier, 750 h/mês.
- Recurso gerenciado: a AWS assume atualização, manutenção do SO e segurança.

## Questões dos slides

1. O que é computação em nuvem?
   - A O seu notebook
   - B Um servidor no escritório
   - C Entrega de serviços sob demanda via internet, sem o gerenciamento do usuário
   - D Uma rede de computadores na escola ou shopping
   - **Resposta:** Entrega de serviços sob demanda via internet, sem o gerenciamento do usuário. É a definição de nuvem mostrada no slide.

2. Empresa migra para a AWS em vez de on-premises. Quais são vantagens? (Escolha duas.)
   - A Eliminação da necessidade de auditoria de segurança
   - B Maior alcance global e agilidade
   - C Capacidade de implantação global em minutos
   - D Eliminação do custo da equipe de TI
   - E Redundância por padrão para todos os serviços de computação
   - **Resposta:** B Maior alcance global e agilidade; C Capacidade de implantação global em minutos. Correspondem às vantagens 'aumente a velocidade e a agilidade' e 'torne-se global em minutos'.

3. Qual modelo dá o mais alto nível de controle e gerenciamento direto sobre SO, rede e hardware virtualizado?
   - A PaaS
   - B SaaS
   - C IaaS
   - D FaaS
   - **Resposta:** Infraestrutura como Serviço (IaaS). No IaaS o cliente gerencia SO e acima.

4. Empresa quer e-mail corporativo e calendário totalmente gerenciados, sem manter servidores ou software. Qual modelo?
   - A PaaS
   - B SaaS
   - C IaaS
   - D FaaS
   - **Resposta:** Software como Serviço (SaaS). No SaaS o usuário apenas usa o software.

5. Qual opção é uma localização física da infraestrutura global da AWS?
   - A AWS DataSync
   - B AWS Organizations
   - C Amazon Connect
   - D Região AWS
   - **Resposta:** Região AWS. As demais são serviços, não localizações físicas.

6. Qual componente é um ou mais data centers com energia, rede e conectividade redundantes dentro de uma Região, ligados por redes de baixa latência?
   - A Região da AWS
   - B Zona de Disponibilidade
   - C Ponto de Presença
   - D AWS Outposts
   - **Resposta:** Zona de Disponibilidade. É a definição de AZ.

7. Quais são pilares do AWS Well-Architected Framework? (Escolha dois.)
   - A Escalabilidade de Recursos
   - B Eficiência de Desempenho
   - C Elasticidade do Sistema
   - D Desenvolvimento Ágil
   - E Excelência Operacional
   - **Resposta:** B Eficiência de Desempenho; E Excelência Operacional. Estão entre os seis pilares; as outras não são pilares.

8. Empresa quer melhorar continuamente processos e procedimentos para entregar valor. Qual pilar?
   - A Eficiência de Desempenho
   - B Excelência Operacional
   - C Confiabilidade
   - D Sustentabilidade
   - **Resposta:** Excelência Operacional. Executar e monitorar para entregar valor, com melhoria contínua.

9. Qual pilar trata da capacidade de recuperação automática de interrupções de serviço?
   - A Segurança
   - B Eficiência de Desempenho
   - C Excelência Operacional
   - D Confiabilidade
   - **Resposta:** Confiabilidade. Confiabilidade é recuperação de falhas e funcionamento consistente.

10. Qual princípio de design se alinha ao pilar Eficiência de Desempenho?
   - A Usando arquiteturas sem servidor
   - B Escala Horizontal
   - C Medição do custo das cargas de trabalho
   - D Usando serviços gerenciados
   - **Resposta:** Usando arquiteturas sem servidor. Serverless é princípio de Eficiência de Desempenho; escala horizontal é de Confiabilidade e medir custo é de Otimização de Custos.

11. Qual princípio de design está relacionado ao pilar Confiabilidade?
   - A Torne-se global em minutos
   - B Experimente com mais frequência
   - C Procedimentos de recuperação de teste
   - D Analisar e atribuir às despesas
   - **Resposta:** Procedimentos de recuperação de teste. Testar a recuperação é princípio de Confiabilidade.

12. Qual é princípio de design de Excelência Operacional?
   - A Globalize-se em minutos
   - B Faça alterações frequentes, pequenas e reversíveis
   - C Implementar uma base sólida de IAM
   - D Pare de gastar dinheiro em infraestrutura de data center
   - **Resposta:** Faça alterações frequentes, pequenas e reversíveis. Os demais são de Eficiência de Desempenho, Segurança e as vantagens da nuvem.

13. Data lakes para cargas de computação de alto desempenho (HPC). Qual tipo de instância EC2?
   - A Uso geral
   - B Otimizadas para memória
   - C Otimizadas para armazenamento
   - D Otimizadas para computação
   - **Resposta:** Instâncias otimizadas para computação. HPC exige muito poder de processamento.

14. Carga de trabalho com uso intensivo de computação que usa GPUs. Qual tipo de instância EC2?
   - A Uso geral
   - B Otimizadas para memória
   - C Otimizadas para armazenamento
   - D Otimizadas para computação
   - **Resposta:** Instâncias otimizadas para computação. Entre as opções, é a mais adequada (a categoria específica de GPU, computação acelerada, não está listada).

15. Banco de dados de alto desempenho exige altos IOPS de leitura e gravação com baixa latência de disco. Qual otimização no EC2?
   - A Uso geral
   - B Otimizadas para memória
   - C Otimizadas para armazenamento
   - D Otimizadas para computação
   - **Resposta:** Instâncias otimizadas para armazenamento. Foram feitas para I/O alto e baixa latência em disco.

16. Instâncias t3.micro sob demanda rodam 30 segundos: Linux (A) e Windows Server 2019 (B). Como serão cobradas?
   - A Ambos cobrados por 1 minuto
   - B A por 1 minuto e B por 1 hora
   - C Ambos por 30 segundos
   - D A não cobrado e B por 10 minutos
   - **Resposta:** Ambos os desenvolvedores serão cobrados por 1 minuto. A cobrança é por segundo com mínimo de 60 segundos, inclusive no Windows.

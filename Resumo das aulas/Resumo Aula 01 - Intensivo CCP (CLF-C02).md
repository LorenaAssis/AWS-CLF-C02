# Aula 1: tudo o que o professor falou (Intensivo CCP, Escola da Nuvem)

- **Professor:** Anderson Poquete (ex-aluno da Escola da Nuvem desde out/2022, hoje instrutor). Moderadora no chat: Kerry/Karen.
- **Duração:** 2h51 · **Vídeo:** https://www.youtube.com/live/-Aw73AKN52s
- **Foco da aula:** visão geral da prova, serviços core e **Domínio 1 (Conceitos de nuvem)**, mais autenticação, EC2 e infraestrutura global.
- **Fonte:** transcrição automática do áudio (arquivo `Transcricao Aula 01 - Intensivo CCP.txt`). Os minutos como `[01:31]` apontam o ponto no vídeo. As frases entre aspas são o jeito dele falar, levemente limpas.
- **Marcações:** **(aula)** = dito por ele · **(complemento)** = meu, não dito na aula · **(conferir)** = trecho confuso na transcrição.
- **Quem quiser a visão por serviço:** veja a seção 7 do *Guia completo* (aba "Resumo").

---

## 1. Resumo em 10 linhas (para revisar em 2 minutos)

1. O **Guia do Exame é o norte**; tudo que está nele *pode* cair, mas não é tudo que vai cair.
2. A prova tem **65 questões** (50 valem, 15 não), em **4 domínios**: 24% / 30% / 34% / 12%.
3. Foque nos **serviços core** (EC2, S3, RDS, IAM, Beanstalk, Lambda, CloudFront, CloudTrail...).
4. **6 vantagens da nuvem:** ele deu "100% de certeza" que cai.
5. **IaaS / PaaS / SaaS:** "grandes poderes, grandes responsabilidades".
6. **Infraestrutura global:** Região, Zona de Disponibilidade e ponto de presença (cai).
7. **Well-Architected (6 pilares):** é o assunto que **mais cai** (4 a 7 questões nas provas dele).
8. **CAF:** saber as 6 perspectivas e o que compõe cada uma.
9. **Autenticação × autorização**; acesso por **Console, CLI e SDK**.
10. **EC2:** famílias de instância e a pegadinha de cobrança Linux × Windows.

---

## 2. Linha do tempo completa da aula

| Minuto    | Assunto                               | O que ele disse                                                                                                                                                                                                                                                                                                            |
| --------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[00:01]` | Abertura                              | Pediu desculpa pelo atraso de 10 min. Primeira aula da escola **no YouTube** (antes era no Teams). O intensivo terá **4 dias**; programação por e-mail e pela plataforma (Classroom). Sobre **voucher**: será falado mais à frente.                                                                                        |
| `[00:04]` | Apoio no chat                         | A Kerry responde dúvidas e passa a **lista de presença** (link no mural do Classroom e na descrição do vídeo; o YouTube estava bloqueando links).                                                                                                                                                                          |
| `[00:07]` | Comparação com concurso               | "Para um concurso você precisa saber o conteúdo (edital)": o **guia do exame** é o edital da AWS.                                                                                                                                                                                                                          |
| `[00:08]` | Guia do exame                         | É o **norte**. Lista o que a prova quer: explicar o valor da nuvem, responsabilidade compartilhada, Well-Architected, práticas de segurança, cobrança e custos, descrever os principais serviços (computação, rede, banco, armazenamento) e **identificar serviços para casos comuns ("cai bastante")**.                   |
| `[00:09]` | Formato                               | **Múltipla escolha** (uma resposta) e **múltipla resposta** (mais de uma). **65 questões; 50 valem nota e 15 não** (e você não sabe quais). **Responda todas como se valessem.**                                                                                                                                           |
| `[00:10]` | Domínios                              | **Conceitos de nuvem 24% · Segurança e conformidade 30% · Tecnologia e serviços 34% · Cobrança, preços e suporte 12%.**                                                                                                                                                                        |
| `[00:11]` | Jeito de estudar                      | Ele é "do papel": imprimia o PDF e rabiscava. A **página 15 do guia (Apêndice)** é onde mais anotava: ao lado de cada serviço, descrição e **palavras-chave**. "Tudo que está aqui **pode** cair, não que **vai** cair."                                                                                                   |
| `[00:15]` | Serviços core                         | "Como estudar tudo isso? Com uso inteligente do guia." Existem serviços que caem mais: **EC2** (computação), **S3** (armazenamento), **RDS** (banco). Mas existem outros bancos (DynamoDB etc.).                                                                                                                           |
| `[00:17]` | Categorias                            | A AWS tem **mais de 260 serviços** (mais de 300 com recursos); um curso completo levaria **3 a 4 anos**; em 65 questões não dá para testar tudo. Categorias: computação, redes e entrega de conteúdo, gerenciamento e governança, banco de dados, segurança/identidade/compliance, gerenciamento de custos, armazenamento. |
| `[00:19]` | Computação                            | **EC2, Auto Scaling, Beanstalk, Lambda** (detalhes na seção 4).                                                                                                                                                                                                                                                            |
| `[00:21]` | Redes                                 | **VPC, Route 53, CloudFront, balanceador de carga**.                                                                                                                                                                                                                                                                       |
| `[00:25]` | Monitoramento                         | "Nesta página, quase todos vão cair." **CloudWatch, Trusted Advisor, CloudFormation, Config, CloudTrail.**                                                                                                                                                                                                                 |
| `[00:31]` | Perguntas do chat                     | Repetiu **CloudFront** (CDN) e **Beanstalk**.                                                                                                                                                                                                                                                                              |
| `[00:35]` | Banco de dados                        | **RDS** (relacional, gerenciado), **DynamoDB** (NoSQL, chave-valor), **Aurora**.                                                                                                                                                                                                                                           |
| `[00:38]` | Segurança                             | **IAM, WAF, Shield, Artifact**.                                                                                                                                                                                                                                                                                            |
| `[00:43]` | Custos                                | **Calculadora de preços, Cost Explorer, Budgets**.                                                                                                                                                                                                                                                                         |
| `[00:47]` | Armazenamento                         | **S3, EBS, S3 Glacier, família Snow**.                                                                                                                                                                                                                                                                                     |
| `[00:49]` | "Por que não falou de outros bancos?" | Porque são as categorias de **alta probabilidade**. Existem Redshift, DocumentDB, Timestream; **podem cair**, mas o foco é nos core.                                                                                                                                                                                       |
| `[00:51]` | Outros que "podem cair"               | **Athena, Glue** (já caiu), **ECR, EKS, Fargate**, Kendra, Cloud9, Snowmobile, **WorkSpaces/AppStream 2.0**, **DataSync, DMS, Migration Hub** (já caíram).                                                                                                                                                                 |
| `[00:52]` | Quiz relâmpago                        | "Qual documento é o norte do exame?" Resposta: **Guia do Exame**.                                                                                                                                                                                                                                                          |
| `[00:55]` | Aviso                                 | Os links de revisão **não cobrem 100% dos serviços**: o foco é nos que aparecem com mais frequência. Promete uma "surpresa" para quem ficar até o final.                                                                                                                                                                   |
| `[00:56]` | Domínio 1                             | Começa **Conceitos de nuvem**. O EC2 foi incluído mais adiante, por causa do tempo.                                                                                                                                                                                                                                        |
| `[00:57]` | O que é computação em nuvem           | **Entrega sob demanda de recursos computacionais (armazenamento, banco, servidores etc.) via internet, por um provedor, sem gerenciamento ativo do usuário.** Vale para AWS, Azure, Google Cloud e OCI.                                                                                                                    |
| `[00:59]` | Certificações da AWS                  | **Practitioner**, **Associate**, **Professional** e **Specialty**, como uma **pirâmide invertida**. A base é a **Cloud Practitioner** (e a **AI Practitioner**). A AWS **não proíbe** começar por outra, mas **recomenda** a Practitioner.                                                                                 |
| `[01:01]` | **6 vantagens da nuvem**              | "Vantagens de migrar para a nuvem **vai cair**" (ele deu 100% de certeza). Veja a seção 5.1.                                                                                                                                                                                                                               |
| `[01:10]` | São Paulo × N. Virgínia               | A região de **São Paulo é mais cara** por **impostos** ("imposto sobre imposto"), não por oferta e procura. Se o seu caso **não** for latência nem compliance, dá para usar a **N. Virgínia**.                                                                                                                             |
| `[01:13]` | Quiz                                  | "Empresa migrando para a AWS: vantagens (escolha duas)." Resposta: **implantação global em minutos** + **velocidade e agilidade**.                                                                                                                                                                                         |
| `[01:16]` | **IaaS, PaaS, SaaS**                  | Seção 5.2.                                                                                                                                                                                                                                                                                                                 |
| `[01:25]` | Pergunta do chat                      | "Vale migrar sistemas legados?" Depende da necessidade da empresa.                                                                                                                                                                                                                                                         |
| `[01:26]` | Serviços IaaS                         | **EC2** é o principal, com **EBS, VPC, Internet Gateway, NAT Gateway**.                                                                                                                                                                                                                                                    |
| `[01:27]` | Como identificar IaaS                 | "Você tem **controle** sobre a infraestrutura" (ex.: escolhe SSD ou HD no EBS).                                                                                                                                                                                                                                            |
| `[01:30]` | Quiz                                  | E-mail e calendário corporativos totalmente gerenciados → **SaaS** (letra B).                                                                                                                                                                                                                                              |
| `[01:31]` | **Infraestrutura global**             | Seção 5.3 (Região, AZ, ponto de presença).                                                                                                                                                                                                                                                                                 |
| `[01:46]` | Recursos gerenciados                  | **RDS** (single-AZ, multi-AZ, multi-AZ cluster) e **Rekognition** (SaaS).                                                                                                                                                                                                                                                  |
| `[01:54]` | **Well-Architected**                  | Seção 5.4.                                                                                                                                                                                                                                                                                                                 |
| `[02:19]` | **CAF**                               | Seção 5.5.                                                                                                                                                                                                                                                                                                                 |
| `[02:23]` | **Conexão e acesso**                  | Console, CLI e SDK; autenticação × autorização (seção 5.6).                                                                                                                                                                                                                                                                |
| `[02:26]` | **EC2**                               | Seção 5.7.                                                                                                                                                                                                                                                                                                                 |
| `[02:42]` | Encerramento                          | Avisos, simulados, voucher e o prêmio do notebook (seção 9).                                                                                                                                                                                                                                                               |

---

## 3. Todas as dicas de prova que ele deu (juntas)

1. **Responda todas as 65 questões** como se valessem ponto (não dá para saber quais são as 15 não pontuadas).
2. **Em "escolha duas", acertar só uma é errar** (a pergunta só vale com as duas).
3. Use o **Guia do Exame como norte até a certificação** (celular, tablet ou impresso).
4. No guia, **anote ao lado de cada serviço a descrição e as palavras-chave** (página 15).
5. **Vantagens de migrar para a nuvem (as 6)** têm "100% de certeza" de cair.
6. **Infraestrutura global (Região, AZ, ponto de presença)** também cai.
7. **Well-Architected**: "o assunto que mais cai": **4 a 7 questões** (7 na colega, 5 na dele, 4 na última vez). Saiba **os 6 pilares, o objetivo e os princípios de design**. Ele estimou "70 a 80%" de certeza.
8. **CAF**: saiba **as perspectivas e o que compõe cada uma**.
9. **Palavra-chave do enunciado** elimina alternativas. Pergunte: **é localização física ou serviço da AWS?** (Região = localização física; Organizations e Connect = serviços.)
10. **Serviços que ele disse que caem ou já caíram nas provas dele:** **Beanstalk** (3 vezes), **Glue**, **DataSync**, **DMS**, **Migration Hub**, **Well-Architected**, **IAM** ("cai com toda certeza"), **EC2**, **Auto Scaling**, **Lambda**.
11. **Conheça as famílias de instância EC2**, não as letras: uso geral, computação, memória, armazenamento. Questão típica: "qual tipo para um servidor web de teste? (uso geral)" e "banco com muita leitura e gravação? (armazenamento, **IOPS**)".
12. **Cobrança do EC2:** Linux por segundo com **mínimo de 60 s**; **Windows por hora** (licença).
13. **Responsabilidade:** IaaS = você cuida do SO para cima; PaaS = você implanta; SaaS = só usa.
14. Estude por **materiais oficiais da AWS** (não de terceiros) e faça **simulados**.
15. A AWS **abre regiões novas** e o desenho muda: "semana que vem a imagem pode estar diferente".

---

## 4. Serviços core, com as palavras dele

### Computação

- **EC2:** "carro-chefe da AWS"; servidores virtuais; onde se hospedam **sites, sistemas e aplicações**.
- **EC2 Auto Scaling (Auto Scaling Group):** **aumenta e diminui** automaticamente as instâncias conforme a demanda.
- **Elastic Beanstalk:** **"facilita a implantação e o gerenciamento"**; o programador publica o código e o Beanstalk cria banco, instâncias, regras de firewall, sub-redes. "Você não precisa saber criar infraestrutura."
- **Lambda:** **computação sem servidor (serverless)**: "executa código sem administrar servidores".

### Redes e entrega de conteúdo

- **VPC:** **rede virtual privada** dentro da AWS; redes, sub-redes, regras de acesso.
- **Route 53:** **DNS** da AWS; **também vende domínios**; trabalha com **política de roteamento**.
- **CloudFront:** **CDN** (Content Delivery Network, rede de distribuição de conteúdo); entrega site, PDF, vídeo, foto, documento com a **menor latência**, usando **pontos de presença**.
- **Balanceador de carga:** **divide o tráfego** entre as instâncias para **não sobrecarregar nenhuma**. Exemplo: **Black Friday** (ex.: 200 máquinas EC2 com Auto Scaling + balanceador).

### Gerenciamento e governança

- **CloudWatch:** **observabilidade**; monitora métricas, captura logs, define alarmes.
- **Trusted Advisor:** **"o conselheiro"**; não faz nada sozinho, **sugere** melhorias em **custo, limite de serviços, segurança**. Exemplo: instância EC2 ligada há 2 meses gerando custo (ele sugere desligar, mas não desliga); regra com porta 80 aberta para `0.0.0.0` (sugere restringir a um IP).
- **CloudFormation:** **infraestrutura como código**.
- **AWS Config:** **registro e avaliação** de configuração dos recursos.
- **CloudTrail:** **registra atividades realizadas na conta**: **"o X9, que vai dedurar"**. "Na AWS tudo é registrado, **não existe anônimo na nuvem**." Exemplo: alguém excluiu uma instância EC2 importante; vá ao CloudTrail e veja **quem, quando, de qual navegador, a que horas**.

### Banco de dados

- **RDS:** **"o R é de relacional"**; banco relacional **totalmente gerenciado pela AWS**. (Dá para montar banco no EC2, mas aí você tem **mais responsabilidade**.)
- **DynamoDB:** banco **não relacional (NoSQL)**, **chave e valor**.
- **Aurora:** relacional **criado pela própria AWS**; compatível com **MySQL e PostgreSQL**; **alto desempenho**; **até 5x mais rápido que o MySQL**; "importantíssimo, cai muito".
- Outros citados: **Redshift** (data warehouse em escala de petabytes), **DocumentDB**, **Timestream**.

### Segurança, identidade e conformidade

- **IAM:** **gratuito** a nível de conta; **identidade e permissões**: "decide se o Anderson tem acesso a serviços que a Kerry não tem e vice-versa"; **cai com toda certeza**.
- **WAF:** firewall para **aplicações web**; **camada 7**; bloqueia tipos de tráfego (exemplo: **bloquear usuários de países** como Rússia, Cazaquistão, Tajiquistão num site de venda de camisas).
- **Shield:** proteção contra **ataques de negação de serviço**; atacante com **milhares de bots** (5 mil, 10 mil, 15 mil) tentando derrubar seu site.
- **Artifact:** **documentos de conformidade** da AWS.

### Custos

- **Calculadora de preços:** **estima** custos do que você quer criar: "chega de achismo"; dá para achar no Google ("AWS Price Calculator").
- **Cost Explorer:** **analisa o que você já gastou**, entende custos, dashboard ao longo do tempo.
- **Budgets (Orçamento):** define um limite (ex.: **US$ 500 por mês**) e **manda e-mail** em 20%, 40%, 80% e 100%. "Não precisa ficar indo no Cost Explorer."

### Armazenamento

- **S3:** armazenamento de **objetos** (arquivo, imagem, vídeo, documento, backup).
- **EBS:** armazenamento em **blocos** para instâncias EC2 (pode ser SSD ou HD).
- **S3 Glacier:** **"armazenamento frio"** (floco de neve), **longo prazo**, arquivos que dificilmente são acessados (compliance); **palavra-chave: arquivamento**; **tem criptografia**.
- **Família Snow:** **Snowcone, Snowball e Snowmobile**; ele disse que o **Snowmobile foi descontinuado**.

---

## 5. Conceitos do Domínio 1 em detalhe

### 5.1 As 6 vantagens da computação em nuvem `[01:01]`

Ele leu a lista do slide e explicou uma por uma, pedindo à Kerry o link da documentação oficial das 6 vantagens ("essencial para eles").

| #   | Vantagem                                                       | Como ele explicou                                                                                                                                                                                                                                                                                |
| --- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | **Economize** (troque despesa de capital por despesa variável) | **CapEx → OpEx.** Exemplo: "vou criar um concorrente do WhatsApp": preciso de **3 servidores Dell, cabos, ar-condicionado, aluguel de espaço, segurança, equipe qualificada, energia**, tudo **antes** de a aplicação funcionar. Na nuvem: "me cadastro na AWS e **só pago pelo que utilizar**". |
| 2   | **Grandes economias de escala**                                | A AWS atende **milhares de clientes**, compartilha infraestrutura em grande escala e **repassa a economia** (preço menor).                                                                                                                                                                       |
| 3   | **Pare de adivinhar a capacidade**                             | "Não precisa de **achismo**": aumenta e diminui recursos conforme a demanda.                                                                                                                                                                                                                     |
| 4   | **Pare de gastar dinheiro mantendo data centers**              | O foco passa a ser o **cliente/negócio**, não administrar a infraestrutura.                                                                                                                                                                                                                      |
| 5   | **Aumente a velocidade e a agilidade**                         | Exemplo: servidor **Dell "XYZ 400" de R$ 30 mil, sem pronta entrega**; na nuvem cria um EC2 **em 2 a 3 minutos**, testa, e se só usa metade, compra metade (os outros R$ 15 mil vão para a empresa).                                                                                             |
| 6   | **Torne-se global em minutos**                                 | Implantar em várias Regiões do mundo rapidamente.                                                                                                                                                                                                                                                |

**Extras da aula:**

- **Região de São Paulo é mais cara que a N. Virgínia por causa de impostos** (muito imposto, não oferta). "Muita empresa mantém aplicações fora do Brasil para pagar menos imposto." Mas **compliance** e **latência** podem exigir SP. Empresa pode estar repassando o custo no preço do produto.
- Questão: "Quais são vantagens de migrar do on-premises para a AWS? (escolha duas)" → **implantação global em minutos** e **velocidade e agilidade**. Errado: "eliminar a equipe de TI" (alguém opera a nuvem), "redundância padrão em todos os serviços" e "eliminar a necessidade de segurança".

### 5.2 IaaS, PaaS e SaaS `[01:16]`

Frase: **"Com grandes poderes, grandes responsabilidades."**

| Modelo                                 | Quem cuida do quê                                                                                                             | Exemplos dele                                                                                     |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **IaaS** (infraestrutura como serviço) | AWS: **servidores, armazenamento e rede**. Você: **do SO até a aplicação** ("cria do zero, configura do zero, dá manutenção") | **EC2**, **EBS**, **VPC**, Internet Gateway, NAT Gateway; banco de dados montado dentro de um EC2 |
| **PaaS** (plataforma como serviço)     | AWS: **do SO para baixo**. Você: **implementa/desenvolve e executa** sem administrar                                          | **RDS**, **Elastic Beanstalk**                                                                    |
| **SaaS** (software como serviço)       | AWS: tudo. Você: **só usa**                                                                                                   | **Amazon Connect** (central de atendimento), Rekognition, Gmail, Outlook                          |

- **Analogia da pizza:** em casa (on-premises) você faz tudo; **IaaS**: compra massa e molho prontos; **PaaS**: o forno já está pronto e assando, você cuida da bebida e da mesa; **SaaS**: pede **delivery/vai à pizzaria**.
- **No quadro de cores** (azul = você, laranja = AWS): no **on-premises** tudo é azul (da aplicação à rede); no **IaaS** servidores, armazenamento e rede são AWS; no **PaaS** do SO à rede é AWS.
- **Banco no EC2** = você atualiza patches do SO e do banco. **Banco no RDS** = a AWS faz; você só configura (single-AZ, multi-AZ, usuário, senha, backup).
- **Como identificar IaaS:** "você tem **controle sobre a infraestrutura**" (ex.: escolhe SSD ou HD).
- **Questão:** e-mail e calendário corporativos totalmente gerenciados, sem se preocupar com servidor → **SaaS**.
- ⚠️ **(conferir)** Ele deu uma classificação confusa para o **S3** (falou "FaaS"). O que vale: S3 é um serviço **totalmente gerenciado** de armazenamento de objetos.

### 5.3 Infraestrutura global da AWS `[01:31]`

Ele pediu atenção: "isso vai cair no exame".

- **Região:** **área geográfica** onde a AWS tem infraestrutura (ex.: **São Paulo**); é uma **coleção de data centers em uma localização geográfica**, composta por **Zonas de Disponibilidade**. A AWS abre regiões com frequência (citou **Chile** e **Arábia Saudita** "em breve"; **México** já ativo).
- **Zona de Disponibilidade (AZ):** **um ou mais data centers** na **mesma região**, **separados por distância significativa**, atuando de forma **independente**. Com **energia, rede e refrigeração redundantes**: "se tem 2 empresas de energia + geradores, é tudo redundante". Servem para **isolar falhas**, tolerância a falhas e **desastres naturais ou provocados pelo homem**.
- **História que ele contou:** nos **ataques de 11 de setembro de 2001**, empresas guardavam o backup **na outra torre**; quem tinha tudo perto "foi varrido do mapa". Por isso as AZs são **distantes**.
- **Ponto de presença (edge location):** infraestrutura **próxima ao usuário** que guarda **cache** dos dados mais solicitados para **entregar com menor latência**. **Não faz parte da região.** Exemplo: ponto no **Rio de Janeiro**, mas a região do Brasil é **São Paulo (3 AZs)**. Usado pelo **CloudFront**.
- **Exemplo do cache (Netflix/streaming):** usuário pede o filme → se o ponto de presença não tem, busca na **origem** e **guarda uma cópia**; o próximo usuário recebe do ponto de presença, muito mais rápido.
- **Dica:** na questão, identifique se a resposta é **localização física** (Região) ou **serviço** (Organizations, Connect).
- **Questão:** "componente com data centers discretos, energia e rede redundantes, dentro da região, interligados por rede de alta velocidade e baixa latência" → **Zona de Disponibilidade**.

### 5.4 Well-Architected Framework: 6 pilares `[01:54]`

"O assunto que mais cai." O que ele quer que você saiba: **nome, objetivo e princípios de design** de cada pilar. (Ele lembrou de uma colega: "se eu não tivesse estudado o Well-Architected, não tinha passado".)

| Pilar                         | Objetivo (aula)                                                                                             | Princípios de design (aula)                                                                                                                                                                          |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Excelência operacional**    | Entregar valor, **operar, monitorar e melhorar continuamente**                                              | **Mudanças frequentes, pequenas e reversíveis** (é o que ele mais gosta: "se der problema, reverte porque mudou pouco"); **antecipar falhas**; **aprender com as falhas**; **operações como código** |
| **Segurança**                 | Proteger dados, sistemas e recursos contra acesso não autorizado e ameaças                                  | **Rastreabilidade** (CloudTrail); **automatizar** práticas de segurança; proteger **em trânsito e em repouso**; **prepare-se** (game days)                                                           |
| **Confiabilidade**            | Sistemas funcionam mesmo com falha e **recuperam-se automaticamente**                                       | **Recuperar-se de falhas automaticamente**; **testar procedimentos de recuperação**; **parar de adivinhar capacidade**                                                                               |
| **Eficiência de performance** | Usar recursos de TI de forma eficiente e **manter o desempenho** se a demanda aumentar                      | **Tornar-se global em minutos**; usar **arquitetura serverless**; **experimentar** com frequência                                                                                                    |
| **Otimização de custos**      | **Saber onde o dinheiro está sendo gasto**, evitar gasto desnecessário, entregar valor **pelo menor custo** | Adotar **modelo baseado em consumo**; **medir eficiência** ("se não mede, paga caro"); **analisar gastos**                                                                                           |
| **Sustentabilidade**          | **Reduzir o impacto ambiental** da carga de trabalho (pilar mais recente, de ~2 anos atrás)                 | Usar **serviços gerenciados**; **estabelecer metas** de sustentabilidade; entender o impacto da arquitetura                                                                                          |

**Outros princípios de design citados:**

- **Escalabilidade vertical e horizontal.**
- **Recursos descartáveis:** "não faça servidor para isso, servidor para aquilo, para sempre".
- **Automação** (CloudFormation, Auto Scaling).
- **Baixo acoplamento** (*loosely coupled*): **falhas não podem "cascatear"**; "não ao monolito"; **criar dependências fracamente acopladas** (texto oficial da AWS).
- **Não servidores** (serverless).
- **Game Day / Chaos Monkey (Netflix):** testar falhas de propósito para validar a resiliência. Ele sugeriu pesquisar ("coisa de louco").

**Questões da aula:**

- "Quais são pilares do Well-Architected? (escolha duas)" → **Eficiência de performance** e **Excelência operacional**. (Estabilidade, elasticidade etc. são distratores.)
- "Melhorar continuamente processos para **entregar valor comercial**" → **Excelência operacional**.
- "**Recuperação automática** de interrupções" → **Confiabilidade**.
- "Princípio de design do pilar **Confiabilidade**" → **testar procedimentos de recuperação**.
- "Princípio do pilar **Excelência operacional**" → **alterações frequentes, pequenas e reversíveis**.
- (Uma questão tinha enunciado e alternativas trocados; o professor disse que ia revisar.)

### 5.5 CAF: AWS Cloud Adoption Framework `[02:19]`

- **Conjunto de boas práticas e orientações da AWS** para ajudar organizações a **desenvolver e executar uma estratégia eficaz de adoção da nuvem**. Palavra-chave: **estratégia eficaz de adoção**.
- **História:** um aluno disse que a empresa dele **saiu da AWS e voltou para o on-premises** por **custos altos** e **falta de conhecimento** (fatura cara no fim do mês). "Nuvem barata e legal" não vale por si só: é preciso **estratégia**.
- **6 perspectivas:** **Negócios, Pessoas, Governança, Plataforma, Segurança e Operações.**
- Para a prova: **a perspectiva e o que compõe cada uma**. Ele prometeu um material.

### 5.6 Conexão e acesso `[02:23]`

- **Três maneiras** de acessar a AWS: **Console** (interface web), **CLI** (linha de comando) e **SDK** (ferramentas de desenvolvimento).
- **Autenticação:** **provar que você é você** (RG, passaporte, habilitação).
- **Autorização:** **provar que você pode ter acesso** ("placa: acesso permitido somente a pessoas autorizadas").

### 5.7 Amazon EC2 `[02:26]`

- **EC2 = Elastic Compute Cloud** (o "C" aparece duas vezes: EC2). É **IaaS**: aluguel de máquinas virtuais.
- Junto com: **EBS** (volumes SSD/HD), **balanceador de carga** e **Auto Scaling Group** (**scaling out** aumenta, **scaling in** diminui).
- **Tipos de instância** (você não decora as letras; só o que cada família faz):
  - **Uso geral**: servidor web de teste.
  - **Otimizada para computação**: **HPC** (computação de alto desempenho) e cargas com **GPU**.
  - **Otimizada para memória**.
  - **Otimizada para armazenamento**: **alto IOPS** (entrada/saída por segundo), banco com muita leitura e gravação.
- **Nome de instância (ex.: `t2.2xlarge`):** `t` = **tipo/família**; `2` = **geração**; depois do ponto = **tamanho** (nano, micro, small, medium, large, xlarge...), que define **vCPUs, memória e banda**.
- **Sistemas operacionais:** Windows e Linux (e outros).
- **Cobrança (pegadinha):**
  - **Linux:** por **segundo**, **mínimo 60 s**: um script de 30 s é cobrado como **1 minuto**.
  - **Windows:** cobrado **por hora**, por causa da **licença** ("o nosso querido Bill Gates cobra por licença"): 30 s viram **1 hora**.
  - ✅ **Conferido na AWS:** a documentação atual cobra o EC2 **por segundo (mínimo 60 s) também no Windows**; a exceção por hora é **SUSE** e **Windows em Dedicated Hosts**. O exemplo da aula reflete a regra antiga: na prova, siga o que o enunciado disser.

**Questões da aula:**

- Data lake com **HPC** → **otimizada para computação**.
- Carga com **GPU** → **otimizada para computação**.
- Banco com **alta taxa de leitura e gravação (IOPS)** e baixa latência de disco → **otimizada para armazenamento**.
- Dois devs rodam 30 s (um Linux T3.micro, outro Windows T3.micro): **A paga 1 minuto, B paga 1 hora**.

---

## 6. Histórias, analogias e frases (para fixar)

- **Concurso:** o guia é o edital.
- **Magazine Luiza na Black Friday:** muitas máquinas EC2 + Auto Scaling + balanceador.
- **WhatsApp concorrente:** o custo de data center **antes** da aplicação funcionar (CapEx).
- **Servidor Dell de R$ 30 mil sem pronta entrega:** agilidade da nuvem.
- **Netflix e o ponto de presença:** o filme vai para o cache perto de você.
- **11 de setembro de 2001:** por que as AZs são distantes.
- **Pizza:** IaaS, PaaS e SaaS.
- **Aluno que voltou para o on-premises:** o CAF existe por isso.
- **Colega de sala:** "7 questões de Well-Architected na prova dela".
- **"X9":** o CloudTrail dedura quem fez o quê.
- **"Não existe anônimo na nuvem."**
- **"Grandes poderes, grandes responsabilidades"** = IaaS.

---

## 7. Perguntas dos alunos e respostas

| Pergunta                                | Resposta dele                                                                                                                 |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Pode repetir CloudFront e Beanstalk?    | CloudFront = **CDN**, entrega conteúdo com **menor latência**. Beanstalk = publica a aplicação e a AWS cria a infraestrutura. |
| Dá para usar RDS não gerenciado?        | Dá: monte o banco num **EC2**, mas **você** terá mais responsabilidade (patches, SO).                                         |
| Qual é o banco "chave e valor"?         | **DynamoDB**.                                                                                                                 |
| Por que não falou de Redshift e outros? | São serviços que podem cair, mas o foco é nos **core**.                                                                       |
| O S3 Glacier tem criptografia?          | **Sim.**                                                                                                                      |
| Quanto tempo para ficar bom na AWS?     | Precisa de **prática** e de **ler a documentação**. Mas dá para **focar no que o exame cobra**.                               |
| Vale migrar sistemas legados?           | **Depende da necessidade** da empresa.                                                                                        |
| S3 é IaaS?                              | Confuso. Ver a nota em 5.2.                                                                                                   |
| Todos os bancos são IaaS?               | **Não**: banco no EC2 = IaaS; **RDS = PaaS**.                                                                                 |
| Por que SP é mais cara?                 | **Impostos.**                                                                                                                 |

---

## 8. Todas as questões feitas ao vivo, com a resposta

1. **Documento que é o norte?** → **Guia do Exame**.
2. **O que é computação em nuvem?** → entrega sob demanda de recursos via internet, sem gerenciamento ativo do usuário (letra C).
3. **Vantagens da migração (escolha duas)** → **implantação global em minutos** e **velocidade e agilidade**.
4. **E-mail e calendário totalmente gerenciados** → **SaaS**.
5. **Componente com data centers redundantes dentro da região** → **Zona de Disponibilidade**.
6. **Pilares do Well-Architected (escolha duas)** → **eficiência de performance**, **excelência operacional**.
7. **Valor comercial / melhoria contínua** → **excelência operacional**.
8. **Recuperação automática** → **confiabilidade**.
9. **Princípio da confiabilidade** → **procedimentos de recuperação**.
10. **Princípio da excelência operacional** → **alterações frequentes, pequenas e reversíveis**.
11. **HPC** → **otimizada para computação**.
12. **GPU** → **otimizada para computação**.
13. **IOPS alto** → **otimizada para armazenamento**.
14. **Linux 30 s × Windows 30 s** → **A 1 min, B 1 hora**.

---

## 9. Avisos e promessas (logística)

- **Lista de presença:** link na descrição do vídeo e no mural do Classroom.
- **Próxima live:** provavelmente **quinta-feira** (confirmar por e-mail/Classroom).
- Ele vai colocar no Classroom: **gravação, material do CAF, links de documentação oficial e 2 simulados**.
- **Voucher:** muito provavelmente haverá **simulado valendo voucher** para quem atingir a pontuação.
- **Prêmio:** quem tirar a **maior nota na prova oficial** (com boletim) ganha um **notebook** da Escola da Nuvem; outros prêmios devem existir.
- **Conselho final:** "veja o vídeo, estude, faça simulados, use **materiais oficiais da AWS**, tenha o **guia à mão** e faça suas anotações".

---

## 10. Checklist de revisão da Aula 1

- [ ] Estrutura da prova (65/50/15, 4 domínios e pesos)
- [ ] Os serviços core e a frase de cada um
- [ ] Definição de computação em nuvem
- [ ] As 6 vantagens, com os exemplos (WhatsApp, Dell, Black Friday)
- [ ] IaaS × PaaS × SaaS e os exemplos
- [ ] Região × AZ × ponto de presença
- [ ] 6 pilares, com objetivo e princípios
- [ ] 6 perspectivas do CAF
- [ ] Autenticação × autorização · Console × CLI × SDK
- [ ] EC2: famílias, nome da instância e cobrança Linux × Windows

# Aula 2: tudo o que o professor falou (Intensivo CCP, Escola da Nuvem)

- **Professor:** Anderson Poquete. Moderadora no chat: Jaqueline.
- **Duração:** 2h03 · **Vídeo:** https://www.youtube.com/live/-uzLfcYOIgw
- **Foco da aula:** **Domínio 2, Segurança e conformidade** (30% da prova): responsabilidade compartilhada, IAM, WAF, Shield, CloudWatch, CloudTrail, Config, Organizations, Artifact e Trusted Advisor.
- **Fonte:** transcrição automática do áudio (arquivo `Transcricao Aula 02 - Intensivo CCP.txt`). Os minutos como `[01:21]` apontam o ponto no vídeo. As frases entre aspas são o jeito dele falar, levemente limpas.
- **Marcações:** **(aula)** = dito por ele · **(complemento)** = meu, não dito na aula · **(conferir)** = trecho confuso na transcrição.
- **Visão por serviço:** veja a seção 7 do *Guia completo* (aba "Resumo").

---

## 1. Resumo em 10 linhas (para revisar em 2 minutos)
1. **Responsabilidade compartilhada**: "vai cair, certeza absoluta" (3 a 5 questões). AWS = segurança **DA** nuvem; cliente = segurança **NA** nuvem. **Só o quadro basta.**
2. **Infraestrutura, hardware e instalações físicas = AWS.** Identidade, permissões, MFA, firewall/rede, dados = cliente.
3. **IAM:** gratuito; **usuário** (credencial permanente), **grupo** (não aninha), **função** (temporária), **política** (JSON: Allow/Deny).
4. **Root:** não compartilha e não usa no dia a dia. **Menor privilégio.** **MFA** é a boa prática.
5. **WAF:** firewall de aplicação web (**camada 7**). **Shield:** DDoS (**Standard** grátis; **Advanced** pago com suporte 24x7 e DRT).
6. **CloudWatch** = desempenho (métricas, logs, alarmes). **CloudTrail** = **quem fez o quê** (auditoria). **Config** = **como está a configuração** (checklist).
7. **Config é regional; Organizations é global.**
8. **Organizations:** **faturamento consolidado** + **SCP** + OUs.
9. **Artifact:** relatórios de conformidade (ISO, PCI, SOC, BAA, HIPAA).
10. **Trusted Advisor:** **só recomenda**, e o que ele mostra **depende do plano de suporte**.

---

## 2. Linha do tempo completa da aula

| Minuto | Assunto | O que ele disse |
|---|---|---|
| `[00:04]` | Abertura | "Segundo dia de revisão." O foco de hoje é **segurança e conformidade**. Avisos sobre **vouchers e documentação** ficarão no **Classroom**. A **Jaqueline** apoia no chat. Houve **problema de áudio** nos primeiros minutos (delay). |
| `[00:08]` | Domínio 2 começa | Primeiro assunto: **modelo de responsabilidade compartilhada**. |
| `[00:14]` | **Responsabilidade compartilhada** | "Vai cair no exame de vocês, **não tem para onde correr**, certeza absoluta." Seção 3.1. |
| `[00:18]` | Dica do exame | "Segurança **da** nuvem = AWS; segurança **na** nuvem = cliente." |
| `[00:18]` a `[00:27]` | **4 questões** | MFA no IAM, infraestrutura do S3, hardware e infraestrutura, e tarefas da AWS (seção 8). |
| `[00:28]` | Material | Slides e links vão ficar no **Classroom**. Ele **não esqueceu** o material de **Well-Architected e CAF** ("importantíssimos"): vai reunir os links num documento só. |
| `[00:29]` | **IAM** | Gratuito, usuários, grupos, funções, root, menor privilégio, políticas. Seção 3.2. |
| `[00:44]` | Autenticação × autorização | De novo, com o exemplo do RG e da placa "acesso permitido". Seção 3.3. |
| `[00:46]` | **Políticas e permissões** | Documento **JSON** (Effect, Action, Resource). Seção 3.2. |
| `[00:50]` | Questão de IAM | Boa prática de segurança → **MFA**. |
| `[00:55]` | Questão de IAM | Analista só lê objetos no S3 → **menor privilégio** → **S3 Read Only**. |
| `[00:58]` | Pausa | Pergunta se está tudo bem no chat. |
| `[00:59]` | **AWS WAF** | Seção 4.1. |
| `[01:03]` | **AWS Shield** | Seção 4.2. |
| `[01:07]` | 2 questões | Shield Advanced (DRT) e WAF (bloqueio de países). |
| `[01:10]` | Guia do exame | Lembra que toda certificação tem guia; ver pelo celular, tablet ou PC (ele prefere papel). |
| `[01:11]` | **CloudWatch** | Seção 5.1. |
| `[01:21]` | **CloudTrail** | Seção 5.2. |
| `[01:27]` | **AWS Config** | Seção 5.3. |
| `[01:33]` | 3 questões | CloudWatch (CPU), Config (registrar alterações) e CloudTrail (quem excluiu). |
| `[01:37]` | **AWS Organizations** | Seção 6. |
| `[01:43]` | **AWS Artifact** | Seção 7. |
| `[01:47]` | Pergunta do chat | Termo em inglês de "faturamento consolidado": **consolidated billing**. |
| `[01:48]` | **Trusted Advisor** | Seção 8. |
| `[01:54]` | **Planos de suporte** | Os do material são os antigos, mas **ainda caem**. Seção 8. |
| `[01:56]` | 3 questões | Organizations, Artifact e rotação de chaves do IAM. |
| `[01:59]` | **Fim do Domínio 2** | Recapitula o foco em serviços core. |
| `[02:01]` | Avisos | Classroom já atualizado; lista de presença; guia; próxima live (seção 10). |

---

## 3. Responsabilidade compartilhada, IAM e autenticação

### 3.1 Modelo de responsabilidade compartilhada `[00:14]`
- **O que é:** "um **acordo**": **AWS e cliente dividem** e cada um sabe o que é de quem. ("O combinado não sai caro.")
- **Regra de ouro:** **AWS = segurança DA nuvem; cliente = segurança NA nuvem.** E a responsabilidade **depende do serviço utilizado**.
- **A imagem** é "crucial", **das mais antigas da AWS** (praticamente nunca mudou o layout). **Azul = cliente, laranja = AWS.**
- **Cliente (azul):** os **próprios dados**; **plataforma e aplicações**; **identidades e gerenciamento de acesso** (inclui **MFA**); configuração de **rede e firewall**; **criptografia** de dados (lado cliente e servidor).
- **AWS (laranja):** **toda a infraestrutura global** (regiões, AZs, pontos de presença/edge locations); **hardware**; **software de computação e de armazenamento**; **instalações físicas**.
- **"Só esse quadro basta"** para responder todas as perguntas, junto com a definição. Se você sabe o lado laranja e o lado azul, "dificilmente erra".
- **Quantas questões:** "3, 4, talvez 5". Cai junto com o **CAF** (o que ele falou na aula 1).
- **Palavra-chave:** **"infraestrutura" praticamente sempre é da AWS.** Hardware e instalações físicas também.
- **Como responder:** (1) leia **de quem** a pergunta pede (cliente ou AWS); (2) volte ao quadro.
- **Questões da aula:**
  - **Responsabilidade do cliente** → **implementar MFA para usuários do IAM**.
  - **Empresa guarda dados no S3, tarefa da AWS** → **proteger a infraestrutura que suporta o armazenamento do S3** (política de bucket e ciclo de vida são do cliente).
  - **Responsabilidade da AWS** → **hardware e infraestrutura**. Rede/firewall, criptografia de dados do cliente e permissões de usuário são do cliente.
  - **Tarefas da AWS (escolha duas)** → **proteger o acesso às instalações físicas** e **manutenção e patches da infraestrutura**. Configurar IAM e grupos de segurança do EC2 é do cliente.

### 3.2 IAM: identidade e gerenciamento de acesso `[00:29]`
- **Gratuito a nível de conta para todo mundo** (ele lembrou que existem ofertas de "free tier": 12 meses, 6 meses e "grátis para sempre").
- "É aqui que **definimos quem tem acesso a quê**." **Responsabilidade enorme:** qualquer erro pode dar um problema grande; "sempre tem hacker esperando um mínimo de deslize".

**Os recursos (os 3 que mais importam):**

| Recurso | O que é | Pontos de prova |
|---|---|---|
| **Usuário** | **Pessoa** (de carne e osso) **ou aplicação/serviço** | Tem **credenciais permanentes** (senha, chave de acesso). Recebe permissões por **políticas**. Palavra-chave: **identidade** |
| **Grupo** | **Coletivo de usuários** | O usuário pode estar em **vários grupos**. **Grupos não podem ficar dentro de outros grupos** (não se aninham). Palavra-chave: **organização**. Exemplo: grupos "Infra" e "Dev" com usuários X, Y, Z e A |
| **Função (role)** | Acesso **temporário** | **Sem credenciais permanentes**; pode ser **assumida** por usuário, **serviço da AWS** ou **aplicação**; dá permissão **sem compartilhar credenciais permanentes**. Palavra-chave: **acesso temporário** |

**Usuário root `[00:32]`:**
- É o usuário criado no início: **e-mail + senha + cartão de crédito**.
- **Não compartilhe** o root e **não use nem no dia a dia**.
- O que a AWS recomenda: criar um **usuário administrador** (admin) com todas as permissões e usar esse.
- **Por quê:** se invadirem o admin, você entra pelo root e recupera. Se invadirem o root, "vai ficar com uma bela dor de cabeça". **Já foi questão de exame dele.**

**Princípio do privilégio mínimo `[00:36]`:**
- Dar a cada pessoa **só o acesso do que ela usa**.
- Exemplo: **Bruno (infra)** tem acesso total ao **EC2**; **João (desenvolvimento)** tem acesso total ao **S3**. Bruno não trabalha com S3, então **não deve ter acesso**; João não mexe com EC2, **não deve ter acesso**. Se roubarem a senha de um deles, o estrago é limitado.
- Aplicação: se o usuário A não mexe com S3, ele deve ter um **Deny** para S3.

**Políticas e permissões `[00:46]`:**
- São **documentos em formato JSON** que definem as permissões.
- Campos: **Effect** (`Allow` permite, `Deny` nega), **Action** (a ação) e **Resource** (o recurso).
- Exemplo dele: ação de **ver o budget** "exemplo_budget" com `Allow`; trocando para `Deny`, o acesso é negado.
- Políticas citadas: **Amazon S3 Full Access** (acesso total) × **S3 Read Only** (somente leitura).

**Frase para decorar:** **usuários = credenciais permanentes; funções = credenciais temporárias; root não se compartilha; privilégio mínimo; grupos contêm usuários, mas não grupos.**

### 3.3 Autenticação × autorização `[00:44]`
| | Autenticação | Autorização |
|---|---|---|
| Pergunta | **Quem é você?** | **O que você pode fazer?** |
| Como | e-mail, senha, **MFA** | **políticas e permissões** (JSON) |
| Analogia | RG, passaporte, CPF | Placa "acesso permitido somente a pessoal autorizado" (supermercado, hospital) |

- **Fluxo:** o usuário **se autentica** → a **política** autoriza o acesso ao recurso (ex.: ver um budget ou um bucket S3).
- **MFA `[00:51]`:** segundo fator de proteção (app autenticador, digital). "Isso é do nosso dia a dia: smartphone, conta bancária." Respondendo ao chat: **Microsoft Authenticator** serve, e há de **outros provedores** (Google). **Resposta da questão:** boa prática de segurança do IAM → **ativar o MFA no login**.

---

## 4. Proteção da aplicação: WAF e Shield

### 4.1 AWS WAF `[00:59]`
- **Web Application Firewall:** protege **aplicações web** contra ataques e **tráfego HTTP/HTTPS indesejado**.
- Atua na **camada 7** do modelo OSI.
- Você cria **regras** para permitir ou bloquear tráfego.
- Bloqueia: **SQL injection**, **cross-site scripting (XSS)**, **países** (bloqueio geográfico), requisições com **tamanho** grande e **excesso de requisições por segundo**.
- **Integra com o CloudFront** (ele perguntou "CloudFront é o serviço de 3 letras: **CDN**").
- **Exemplo:** na **Black Friday**, o site que vende perfume recebe acesso de Rússia, Cazaquistão, Índia, EUA, mas só vende no Brasil → **WAF bloqueia países**. O site recebe 300 acessos por segundo e de repente 50 mil → **WAF limita**.
- **Palavra-chave:** **proteção de aplicação web**.

### 4.2 AWS Shield `[01:03]`
- Proteção contra **ataques distribuídos de negação de serviço (DDoS)**: o atacante usa **servidores e bots** para derrubar sua aplicação.

| | **Shield Standard** | **Shield Advanced** |
|---|---|---|
| Custo | **Gratuito**, em **toda conta** | **Pago** |
| Proteção | Ataques **mais comuns**, **camadas 3 e 4** | Proteção extra e monitoramento avançado |
| Suporte | Sem acesso ao **DRT** | **24 horas por dia, 7 dias por semana**, com acesso à **equipe de resposta a DDoS (DRT)** |
| Protege | — | **EC2, balanceadores de carga, CloudFront (CDN), Global Accelerator e Route 53 (DNS)** |

**Questões da aula:**
- Empresa com plano **Business Support** precisa de acesso à **equipe de resposta a DDoS** → **Shield Advanced**. ("Mitigar eventos de negação de serviço" → Shield; "acesso ao DRT" → Advanced.)
- Empresa de entrega de comida precisa **bloquear usuários de certos países** → **AWS WAF**.

---

## 5. Monitoramento e auditoria: CloudWatch, CloudTrail e Config

**Memorize assim:** CloudWatch = **desempenho**; CloudTrail = **quem fez o quê**; Config = **como está a configuração**.

### 5.1 Amazon CloudWatch `[01:11]`
- **Serviço de observabilidade:** **coleta, monitora e atua**.
- **Coleta** informações de **recursos, aplicações e servidores**: **métricas, logs e eventos**, **na nuvem e no on-premises** (ele lembrou os modelos de nuvem: **pública, privada e híbrida**; com o agente você leva métricas e logs do on-premises).
- **Métrica padrão a cada 5 minutos**; dá para detalhar até **1 minuto** (com pequena taxa).
- **Exemplos de métricas:** **CPU do EC2**; leitura e gravação de **EBS**; **tamanho e quantidade de objetos de um bucket S3**; **Lambda** (execução, duração); **rede do EC2**.
- **Não monitora a memória RAM** por padrão (precisa de ferramenta específica e bem configurada).
- **Monitora:** identifica falhas, lentidão e comportamento fora do normal; permite **dashboards personalizados**.
- **Atua com alarmes:** define um **limite** (máximo, mínimo, percentual). Ao ultrapassar, o alarme dispara e pode **notificar via SNS** ou **acionar o Auto Scaling** (aumentar ou diminuir instâncias).
- **Estados do alarme:** **OK**, **alarme** e **dados insuficientes** (métrica nova que ainda está coletando).
- **Palavra-chave:** **observabilidade, monitoramento, desempenho, métricas, logs, alarmes**.

### 5.2 AWS CloudTrail `[01:21]`
- **Registra as chamadas de API** realizadas **dentro da conta da AWS**. "**Tudo é chamada de API**": serviço com serviço, recurso com recurso.
- **A nível de conta**, monitora tudo: **desde o login no console** (que horas, de onde, **qual navegador**).
- **"Não existe anônimo na nuvem."** O CloudTrail é **o X9**.
- Uso: **governança, conformidade, auditoria operacional e de risco.**
- **Usuários** que ele registra podem ser **pessoas ou serviços**.
- **Exemplos dele:**
  - Alguém **apagou o bucket com os contracheques** do pessoal → "vá ao CloudTrail e veja quem foi, quando, de qual IP".
  - Uma **instância EC2 importante** em São Paulo foi **excluída** → CloudTrail mostra quem, quando, navegador, horário.
  - **Analogia:** a **trilha na lama**: quem sobe ou desce o barranco **deixa o rastro**.
- **CloudWatch × CloudTrail (pergunta do chat):** **CloudWatch** monitora **desempenho e saúde** (métricas, logs, alarmes); **CloudTrail** registra **ações** (quem, quando, onde). Um é desempenho, o outro é **conformidade e auditoria**.

### 5.3 AWS Config `[01:27]`
- **Também é de auditoria**, mas **específico para configuração de recursos**: **avaliação, registro e acompanhamento**.
- **Exemplo dele (setor de logística):** uma máquina **EC2 T2 micro, 8 GB, Linux**, só com a **porta 22**. Um usuário com mais conhecimento (e permissão mal aplicada) mudou para **T3 micro, 50 GB**, trocou o sistema por **Windows**, abriu as portas **80 e 443** e passou a baixar filmes e músicas. O **Config registra e avalia** essas mudanças.
- **"Nunca duvidem do usuário."** Permissões mal aplicadas (usuário no grupo errado) são a origem do problema.
- **Como funciona:** você tem um **checklist (um padrão)** para as máquinas de cada setor; o Config **compara** a configuração real com o padrão e acusa a diferença.
- Trabalha com o **SNS** para **notificar** o administrador e pode **guardar o histórico no S3**.
- **É regional** (se tem recursos em São Paulo e na N. Virgínia, configure nas duas).
- **Palavras-chave:** **registrar e avaliar alterações de configuração**; checklist; compliance.

**Questões da aula:**
- Monitorar a **utilização de CPU** das instâncias EC2 → **CloudWatch**.
- Requisito de conformidade de **registrar e avaliar alterações de configuração** (e executar correção) → **AWS Config**.
- Vários recursos foram **excluídos ontem**; qual serviço ajuda a descobrir **qual usuário** → **CloudTrail**. (Na transcrição aparece como "Cloud Prey".)

---

## 6. AWS Organizations `[01:37]`
- Para **gerenciar múltiplas contas** de forma centralizada. Exemplo: empresa grande com várias filiais; problemas de **governança** e de **contas a pagar** ("um boleto por conta, e eu esqueço de pagar um").
- Existe uma **conta principal (master)**.
- **É global** (diferente do Config, que é regional).

**As duas características que mais caem:**
1. **Faturamento consolidado** (**consolidated billing**): reúne todas as contas em **uma fatura só**; **agrega custos**; também permite **compartilhar economia de volume e instâncias reservadas** entre contas.
2. **Políticas de controle de serviços (SCP)**: restringem o que as contas podem fazer. Você pode aplicar na **raiz** (herdada por todos) ou em **unidades organizacionais** específicas.

**Outros pontos:**
- **OUs (unidades organizacionais):** agrupam contas.
- Existe **API para criar contas**, e você cria novas **em segundos**.
- Pergunta do chat (Gabriel): para a prova, o termo vem **traduzido** como "faturamento consolidado".

**Questão da aula:** várias contas, precisa de **fatura consolidada** e **gerenciar centralmente segurança e conformidade** → **AWS Organizations**.

---

## 7. AWS Artifact `[01:43]`
- Portal de acesso a **documentos de segurança e conformidade** da AWS.
- Os documentos se chamam **artefatos**: **relatórios de conformidade e certificações**.
- Exemplos: **ISO, PCI, SOC**; acordos **BAA e HIPAA**; úteis para **auditorias internas e conformidade**.
- **Cenário dele:** a empresa teve um servidor de R$ 25 mil queimado por descarga elétrica; quer migrar para a nuvem, mas **a empresa vai ser aceita?** Uma **clínica de estética** (setor de saúde) ou um negócio com **cartão de crédito**: consulta o **Artifact**, baixa, envia ao auditor e leva ao cliente.
- **Palavras-chave:** **relatórios, certificações, acreditações, atestados de terceiros emitidos pela AWS**.

**Questão da aula:** "qual serviço fornece relatórios, certificações, acreditações e atestados de terceiros emitidos pela AWS?" → **AWS Artifact**.

---

## 8. AWS Trusted Advisor e planos de suporte `[01:48]`
- **"O nosso conselheiro."** **Só recomenda, não faz nada sozinho** ("é aquele que vai bater no seu ombro e dizer: você não gostaria de ajustar?").
- Aconselha em **6 tipos de características:**
  1. **Otimização de custos.** Ex.: uma máquina numa região que você nunca usa, ligada há **3 meses** sem uso, só aumentando a fatura.
  2. **Desempenho.** Ex.: a sua EC2 usa um **T2 micro**; mudando para um tipo médio ficaria melhor, pagando um pouco mais.
  3. **Segurança.** Ex.: **porta 80 aberta** no grupo de segurança de uma aplicação interna que só conversa por SSH (porta 22).
  4. **Tolerância a falhas.** Ex.: banco **RDS em single-AZ**; recomenda **multi-AZ**. Se uma AZ cair, o outro é promovido a principal.
  5. **Limites de serviço.** Ex.: você chegou ao limite de **máquinas EC2** da conta; abra solicitação ao suporte.
  6. **Excelência operacional** ("o mais recente").
- **Limitação importante:** o **Trusted Advisor não é completo para todo mundo**: depende do **plano de suporte** da conta; os **planos mais caros** dão acesso a **mais verificações**. Um aluno (Fabiano) disse que **caíram perguntas sobre esse quadro** na prova dele.
- **Atenção:** "os planos de suporte do material são os **antigos**, **mas ainda caem** nesta versão da prova". Ele acredita que a certificação será **atualizada a partir de 2027**; já não há alguns planos antigos (ex.: **Enterprise On-Ramp**) e há outros novos e **bem mais caros**. Ele comentou isso na turma anterior.

**Questão da aula (rotação de chaves):** "verificar chaves de acesso do IAM **não rotacionadas** (mais de 365 dias com as mesmas chaves)" → a resposta marcada foi a **letra D**; as alternativas não aparecem na transcrição. **(complemento)** O serviço que faz essa checagem de segurança é o **Trusted Advisor**. **(conferir)**

---

## 9. Dicas de prova que ele deu (juntas)

1. **Responsabilidade compartilhada cai com certeza** (3 a 5 questões); **decore o quadro**.
2. **Leia de quem a pergunta pede** (cliente × AWS) e **volte ao quadro**. **Infraestrutura/hardware/instalações físicas = AWS.**
3. **Palavras-chave do enunciado** resolvem muita questão: bloquear países → **WAF**; quem apagou → **CloudTrail**; configuração mudou → **Config**; CPU → **CloudWatch**; relatórios de conformidade → **Artifact**; fatura única → **Organizations**; DRT → **Shield Advanced**.
4. **Menor privilégio, MFA e não usar o root** são as respostas "seguras".
5. **Config é regional; Organizations é global.**
6. **Usuário = credencial permanente; função = temporária; grupos não se aninham.**
7. **Shield Standard** vem em toda conta; **Advanced** é pago, com DRT e suporte 24x7.
8. **Trusted Advisor** só recomenda e depende do plano de suporte.
9. **Questões de "escolha duas"** exigem as duas.
10. O guia está à mão: **faça anotações** (ele disse isso de novo).
11. **Quase 100% de chance de cair:** **WAF**, **CAF** e **modelo de responsabilidade compartilhada** (segundo ele, no fim da aula).
12. Foque nos **serviços core**, "os mais usados no dia a dia, com alta probabilidade de cair".

---

## 10. Avisos e logística `[02:01]`

- O **Classroom foi atualizado** e já tem material.
- **Lista de presença:** link no chat; **não esqueça de registrar**.
- Ele ainda vai entregar o **material de Well-Architected e CAF** (num documento só), além de **quadros, PDF e vídeos das lives**; está estudando a melhor forma porque são várias turmas.
- **Próxima live:** fique atenta ao aviso (e-mail/Classroom).
- "Bom final de semana, bom feriado."
- Fim do **Domínio 2**.

---

## 11. Todas as questões feitas ao vivo, com a resposta

1. **Responsabilidade do cliente** → **implementar MFA para usuários IAM** (C).
2. **Dados no S3: tarefa da AWS** → **proteger a infraestrutura que suporta o armazenamento do S3**.
3. **Responsabilidade da AWS** → **hardware e infraestrutura** (C).
4. **Tarefas da AWS (escolha duas)** → **acesso às instalações físicas** e **manutenção/patches da infraestrutura**.
5. **Boa prática do IAM** → **ativar MFA no login** (C).
6. **Analista que só lê no S3** → **privilégio mínimo / S3 Read Only**.
7. **CloudFront é o serviço de 3 letras** → **CDN**.
8. **Business Support + acesso ao DRT** → **Shield Advanced** (D).
9. **Bloquear usuários de países** → **WAF** (B).
10. **Utilização de CPU** → **CloudWatch**.
11. **Registrar e avaliar alterações de configuração** → **Config**.
12. **Quem excluiu os recursos** → **CloudTrail** (B).
13. **Fatura consolidada + gerenciar contas** → **Organizations** (B).
14. **Relatórios, certificações e atestados de terceiros** → **Artifact** (A).
15. **Chaves de acesso do IAM não rotacionadas** → letra **D** (ver nota em 8).

---

## 12. Checklist de revisão da Aula 2

- [ ] Quadro azul × laranja da responsabilidade compartilhada
- [ ] "Infraestrutura/hardware/instalações físicas = AWS"
- [ ] IAM: usuário × grupo × função × política (Allow/Deny)
- [ ] Root: não compartilhar nem usar · MFA · menor privilégio
- [ ] Autenticação × autorização
- [ ] WAF: camada 7, SQL injection, XSS, países, limite de requisições
- [ ] Shield Standard × Advanced (DRT, 24x7, camadas 3 e 4)
- [ ] CloudWatch × CloudTrail × Config (uma palavra-chave para cada)
- [ ] Config é regional · Organizations é global
- [ ] Organizations: consolidated billing + SCP + OUs
- [ ] Artifact: artefatos de conformidade (ISO, PCI, SOC, BAA, HIPAA)
- [ ] Trusted Advisor: 6 categorias, só recomenda, depende do plano de suporte

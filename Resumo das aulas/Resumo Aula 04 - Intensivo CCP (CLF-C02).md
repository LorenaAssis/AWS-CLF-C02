# Aula 4: tudo o que o professor falou (Intensivo CCP, Escola da Nuvem)

- **Professor:** Anderson. Apoio no chat: Camila Beloso.
- **Duração:** 2h40 · **Vídeo:** https://www.youtube.com/live/XSMRW9oGhg4
- **Foco da aula:** **última revisão. Domínio 4, Cobrança, precificação e suporte** (nível gratuito, planos de suporte, Budgets, Cost Explorer, Pricing Calculator, modelos de compra do EC2) e **Amazon S3** (classes de armazenamento).
- **Fonte:** transcrição automática do áudio (arquivo `Transcricao Aula 04 - Intensivo CCP.txt`). Os minutos como `[01:21]` apontam o ponto no vídeo. Ela tem muitos erros de reconhecimento de voz.
- **Marcações:** **(aula)** = dito por ele · **(complemento)** = meu, não dito na aula · **(conferir)** = trecho confuso na transcrição ou resposta que ficou em aberto.
- **Atenção:** a numeração é a da live. A Aula 3 não foi transcrita (não tenho o link).

---

## 1. Resumo em 12 linhas (para revisar em 2 minutos)
1. **Nível gratuito tem 3 tipos:** **teste gratuito** (30/60 dias, conta a partir da ativação do serviço), **créditos iniciais** (novos clientes, até US$ 200, 6 a 12 meses) e **sempre gratuito** (limite mensal, não expira).
2. **Planos de suporte (modelo da prova):** Basic, Developer, Business, Enterprise On-Ramp, Enterprise. Basic: "nem água".
3. **Trusted Advisor completo, suporte 24x7 e várias pessoas abrindo caso = a partir do Business.** Business é o indicado para **produção**; Developer é para experimentação.
4. **SLA de caso crítico:** Business 60 min, On-Ramp 30 min, Enterprise 15 min ("divide por dois").
5. **Concierge e TAM (gerente técnico de contas) só nos dois mais caros** (On-Ramp e Enterprise). Business → Enterprise: o benefício **adicional** é o **TAM**.
6. **AWS Budgets** = orçamento + **alertas** (custo, uso, cobertura; e-mail ou SNS; real ou previsto).
7. **Cost Explorer** = **visualizar, entender e gerenciar** custo **ao longo do tempo**; mostra histórico e projeção, filtra e baixa CSV; dá recomendações de **redimensionamento**.
8. **Pricing Calculator** = **estimar** custo (não precisa de conta AWS). **Cost and Usage Report** = fatura detalhada (como a fatura do cartão).
9. **Todo modelo do EC2 é comparado com o On-Demand.** On-Demand: teste/validação, sem compromisso. Reserved: previsível, 1 ou 3 anos, até 72% de desconto. Savings Plans: compromisso de gasto/hora, mais flexível. Dedicated Host: servidor físico, compliance e licença própria. Spot: ocioso, até 90%, pode ser interrompido.
10. **Spot só para carga que tolera falhas e é stateless** (lote, análise de dados). Teste de 12 h ininterruptas **não** é Spot.
11. **S3:** objetos em buckets, 11 noves de durabilidade, pastas são só **prefixos**, versionamento vem **desligado**. Classes da mais quente/cara (esquerda) para a mais fria/barata (direita).
12. **Intelligent-Tiering** move sozinho entre camadas (paga um pouco a mais); **Lifecycle** move por regras de tempo (30, 90 dias, 6 meses...).

---

## 2. Linha do tempo completa da aula

| Minuto | Assunto | O que ele disse |
|---|---|---|
| `[00:04]` | Abertura | "Última revisão com foco no Cloud Practitioner." Problema de áudio no começo. O simulado fica no Classroom (sem grupo de WhatsApp). Os vídeos de cada pilar do Well-Architected estão no mural. Camila filtra as dúvidas do chat. |
| `[00:11]` | **Errata do EBS** | Corrige a aula passada: **dá para reduzir** um volume EBS, em 8 passos (seção 3.1). |
| `[00:14]` | **Nível gratuito** | Três tipos de oferta (seção 3.2). |
| `[00:17]` | **Planos de suporte** | Tabela dos planos, a "fronteira" Developer × Business e os planos novos (seções 3.3 e 3.4). |
| `[00:27]` | Pergunta | Business → Enterprise: benefício adicional é o **TAM**. |
| `[00:32]` | Pergunta | O que não é oferecido no Basic: "basic nem água". |
| `[00:33]` | **AWS Budgets** | Seção 4.1, com dica sobre o idioma na hora de marcar a prova (seção 7). |
| `[00:41]` | **Cost Explorer** | Seção 4.2. |
| `[00:49]` | **Pricing Calculator** | Seção 4.3. |
| `[00:53]` | 5 questões | DRT (Shield Advanced), TCO mensal do EC2 (Pricing Calculator), Trusted Advisor completo mais barato (Business), histórico e projeção (Cost Explorer), produção com menor custo (Business). |
| `[01:06]` | Questões | Redimensionamento sem custo (Cost Explorer), planos com TAM (On-Ramp e Enterprise), alertas de gasto (Budgets). |
| `[01:14]` | Aviso | Serviços que "vão cair certeza" e cenários de **modelo de compra do EC2**. |
| `[01:16]` | **Modelos de compra do EC2** | On-Demand, Reserved, Savings Plans, Dedicated Host, Spot (seção 5). |
| `[01:43]` | 4 questões | Spot (stateless), Dedicated Host (licença), Spot (lote), Reserved (3 anos). |
| `[01:55]` | **Amazon S3** | O que é, buckets, prefixos, limites, versionamento (seção 6.1). |
| `[02:08]` | **Classes de armazenamento** | Seção 6.2. |
| `[02:17]` | Cenário das notas fiscais | Ciclo de vida de 5 anos (seção 6.3). |
| `[02:25]` | 3 questões | Rastrear tags/buckets/prefixos (ficou em aberto), acesso desconhecido, dados regeneráveis, auditoria 2x/ano. |
| `[02:36]` | Encerramento | Agradecimentos, aviso do Classroom, estratégia final (seção 8). |

---

## 3. Correção, nível gratuito e suporte

### 3.1 Errata: reduzir um volume EBS `[00:11]`
- **(aula)** Dá para reduzir. Exemplo: volume de 150 GB usando 80 GB, quer 100 GB.
- **(aula)** Passos: **criar um volume menor** (100 GB), **anexar os dois** à instância, **montar**, **sincronizar os dados** para o novo e **excluir o original**. Dá trabalho, mas com prática "faz em 1 ou 2 minutos".

### 3.2 Nível gratuito `[00:14]`
| Tipo | Como funciona |
|---|---|
| **Teste gratuito** | Curto prazo (30 ou 60 dias). O relógio começa **na ativação daquele serviço específico**. |
| **Créditos iniciais** | Modelo novo, **só para clientes novos**. Substituiu o pacote de 12 meses: **até US$ 200**, válidos por 6 a 12 meses, para testar serviços. |
| **Sempre gratuito** | **Não expira**, vale para clientes novos e antigos, **dentro de um limite mensal** (ex.: 1 milhão de requisições no Lambda). |

- **(aula) Dica de ouro:** limite **mensal** que não expira = sempre gratuito. Prazo **contando da ativação** do serviço = teste gratuito.

### 3.3 Planos de suporte (modelo da prova) `[00:17]`
- **(aula)** O exame hoje é o **CLF-C02** e cobra o modelo **antigo** de 5 planos. Todo cadastro novo já nasce no **Basic**.
- **Basic → Developer → Business → Enterprise On-Ramp → Enterprise**. A partir do Developer paga mensalidade (**US$ 29** ou percentual; Business **US$ 100** ou percentual; e assim por diante).
- Indicação: **Basic** para iniciantes, **Developer** para **experimentação**, **Business** para **produção**, **Enterprise** para **missão crítica**.

| Item da tabela | Basic | Developer | Business | On-Ramp | Enterprise |
|---|---|---|---|---|---|
| **Trusted Advisor** | limitado | limitado | **completo** | completo | completo |
| **Abertura de caso** | não | 1 pessoa | **várias** | várias | várias |
| **Suporte 24x7 por telefone/chat com engenheiro** | não | não | **sim** | sim | sim |
| **SLA caso crítico** | não | não | **60 min** | **30 min** | **15 min** |
| **Suporte a software de terceiros** | não | não | sim | sim | sim |
| **Orientação de arquitetura** | não | não | não | sim | sim |
| **Concierge** (equipe para questões administrativas e financeiras da conta) | não | não | não | sim | sim |
| **TAM** (gerente técnico de contas) | não | não | não | sim (ver nota) | sim |

- **(aula) Macetes dele:**
  - **"Basic nem água"**: o Basic não tem praticamente nada.
  - **Fronteira entre Developer e Business:** do Business para a direita muita coisa é igual (Trusted Advisor completo, 24x7, várias pessoas).
  - **SLA: divide por dois.** 60 → 30 → 15 minutos.
  - **TAM só nos dois mais caros.** Pegadinha que já caiu: no **On-Ramp** ele descreveu o gerente como "um parceiro indicado, meio terceirizado"; no **Enterprise** como um gerente dedicado **(conferir: na documentação da AWS o On-Ramp tem um grupo de TAMs; o importante para a prova é que é só nos dois mais caros)**.
  - Benefício **adicional** de Business para Enterprise = **TAM**. Trusted Advisor completo, telefone/chat 24x7 e suporte já existem no Business.

### 3.4 Planos novos (dez/2025) `[00:26]`
- **(aula)** Os planos novos são **Basic, Business Support+, Enterprise e Unified Operations** (o mais caro, algo como US$ 50 mil por mês ou percentual). Os antigos são **descontinuados a partir de 1º de janeiro de 2027**.
- **(aula)** Ele acredita que o exame **atual ainda cobra os planos antigos** e que a AWS vai lançar a versão **CLF-C03** em breve ("a prova de Developer e a de Solutions Architect Professional foram atualizadas há duas semanas"). **Não fixar a tabela nova**, mas ela fica na gravação.

---

## 4. Ferramentas de custo

### 4.1 AWS Budgets (AWS Orçamentos) `[00:33]`
- **(aula)** Define **orçamento personalizado** e cria **alertas** de **custo, uso e cobertura**.
- **(aula)** Você escolhe o valor (ex.: US$ 1.000 por mês), os limites (ex.: 20%, 40%, 80%) e **quem recebe** (e-mail de vários colegas) ou usa **SNS**. O alerta pode ser sobre custo **real ou previsto**.
- **(aula)** Evita ficar abrindo o Cost Explorer toda hora. Palavra-chave na prova: **alertas / limites de gasto excedidos → Budgets**.

### 4.2 AWS Cost Explorer `[00:41]`
- **(aula)** Ferramenta **visual** para **visualizar, entender e gerenciar** custos e uso **ao longo do tempo** (histórico). "Sempre que a pergunta disser isso, é o Cost Explorer."
- **(aula)** Tem **inúmeros filtros** (período, mês/dia, serviço, tipo de instância, região), vários tipos de gráfico (pilha, pizza, linha) e **download em CSV**.
- **(aula)** Também aparece em questão de **projeção de custos futuros** e de **recomendações de redimensionamento** sem custo adicional (ex.: ver que o T2 micro está caro e gargalando e considerar outro tipo de instância). Ele reconhece que "visualmente" o dashboard ajuda a perceber isso.
- **(aula)** A interface da AWS muda com frequência; a estrutura (dashboard, filtros) é a mesma.

### 4.3 AWS Pricing Calculator `[00:49]`
- **(aula)** **Estima** custo. Funciona **fora do console**: não precisa ter conta AWS.
- **(aula)** Pontos-chave: **simulação de arquitetura** e **planejamento financeiro**. Você adiciona o serviço, configura e recebe uma estimativa. "Nunca prometa o valor exato ao cliente": o custo oscila (câmbio, uso).
- **(aula)** Palavra-chave: **estimar**.

### 4.4 Cost and Usage Report `[01:03]`
- **(aula)** Analogia: a **fatura do cartão de crédito** (dia, hora, produto, loja, valor). Relatório **mais detalhado** do que o Cost Explorer.

### 4.5 Domínio 4 `[00:50]`
- **(aula)** Custos estão no domínio 4, "de menor peso, mas com grande potência". **(complemento: peso oficial do CLF-C02: cerca de 12%.)**

---

## 5. Modelos de compra do EC2 `[01:16]`
- **(aula)** A prova traz **cenário** (conta uma historinha) e pergunta "qual o melhor modelo de compra". **Todos os modelos são comparados com o On-Demand.**

| Modelo | Quando usar (palavras-chave) | Pontos |
|---|---|---|
| **On-Demand** | **Testar, validar, experimentar**, pico imprevisível, curto prazo | **Sem compromisso e sem pagamento adiantado.** Paga pelo que usa. É o mais caro no longo prazo. Cobrança **por segundo** (Linux, mínimo de 60 s) ou **por hora** (Windows, que tem licença). Pode aumentar/diminuir capacidade. |
| **Reserved (RI)** | Carga de trabalho **previsível, já testada**, produção, **banco de dados**, uso constante | **Até 72%** de desconto contra o On-Demand, com contrato de 1 ou 3 anos. Três formas de pagamento: **No Upfront** (nada adiantado), **Partial Upfront** (parte) e **All Upfront** (tudo; maior desconto). **(aula: "Nuri": No, Partial, All.)** |
| **Savings Plans** | Carga **24x7** (ex.: apps tipo iFood/Uber), foco em custo | **Compromisso de gasto por hora** por 1 ou 3 anos, **mais flexível** que a Reserved. Mesmas 3 formas de pagamento. |
| **Dedicated Host** | **Compliance/conformidade** (banco, regras legais): não pode dividir hardware com outra empresa. **Licenças de software existentes** (por socket, núcleo ou máquina virtual, ex.: Microsoft) | **Servidor físico** só seu. Pode ser comprado por hora ou reservado por 1 a 3 anos (até cerca de 70% de desconto). **(aula: "vai de Dedicated Host quando trouxer licença".)** |
| **Spot** | Carga que **tolera falhas** e é **stateless**: processamento em lote, análise de dados, "pode recomeçar do zero" | **Capacidade ociosa** da AWS, **até 90%** de desconto. A AWS pode **pedir a capacidade de volta** (aviso curto, cerca de 2 minutos) ou o preço passar do limite. **Não é mais leilão** (modelo antigo). |

- **(aula) Cuidado com Spot:** um teste de **12 horas ininterruptas** não pode usar Spot. Se a AWS pegar de volta na hora 11,5, perde-se tudo. "Desconto de 90% não torna o Spot essencial; interprete o que está fazendo."
- **(aula) Armadilha de leitura:** quem vê "mais econômico" e marca Spot sem ler a pergunta erra ("acontece muito"). Leia o cenário (3 anos + stateful → Reserved).

### Questões da aula (domínio 4 e EC2)
| Pergunta (resumo) | Resposta |
|---|---|
| Benefício adicional de Business para Enterprise | **TAM** |
| Acesso ao DDoS Response Team (DRT), com plano Business | **Shield Advanced** |
| Estimar TCO/custo mensal de instâncias EC2 e armazenamento (migração) | **Pricing Calculator** |
| Trusted Advisor completo pelo **menor custo** | **Business** |
| Visualizar padrões históricos e projeções de gasto | **Cost Explorer** |
| Carga de **produção**, menor custo de suporte | **Business** |
| Recomendações de redimensionamento sem custo adicional | **Cost Explorer** |
| Planos com acesso a TAM (escolha duas) | **Enterprise** e **Enterprise On-Ramp** |
| Alertas quando limites de gasto são excedidos | **AWS Budgets** |
| Otimizar custo, carga **sem estado** | **Spot** |
| Usar licenças existentes por socket/núcleo/VM | **Dedicated Host** |
| Carga em lote que aceita interrupção e recomeça | **Spot** |
| Carga stateful de **3 anos**, mais econômico | **Reserved Instances** |

---

## 6. Amazon S3

### 6.1 O que é e conceitos `[01:55]`
- **(aula)** **Serviço gerenciado de armazenamento de objetos**, altamente escalável e durável, "um poço sem fundo" (virtualmente ilimitado). Durabilidade de **11 noves**.
- **(aula)** Usos: guardar arquivos (objetos), **site estático**, **snapshots e backups** (os snapshots do EBS ficam no S3), repositório para conformidade e big data. Ele citou o **Storage Gateway** como serviço que pode cair **(conferir)**.
- **Bucket** = onde fica o objeto. **Nome do bucket é único globalmente.**
- **Prefixo:** as "pastas" que você vê são só **prefixos**; **não existe hierarquia real de pastas**. O objeto só tem um endereço (chave) mais longo.
- **Permissões:** ao criar um bucket, **tudo é bloqueado por padrão**. Dá para configurar permissões e usar **URL pré-assinada** (define por quanto tempo vale).
- **Tamanho do objeto:** **(aula)** antes o máximo era **5 TB**; ele disse que a AWS **atualizou para 50 TB**. Ele acha que a prova **não cobra isso** (confuso). Acima de **5 GB** o upload **obrigatoriamente** usa **multipart upload**; a AWS **recomenda multipart a partir de 100 MB**. Cuidado com TB × GB.
- **Metadados:** chave/valor e o **ID da versão**.
- **Versionamento:** vem **desmarcado** (você precisa habilitar). Serve para **recuperar de exclusão ou atualização acidental** (voltar à versão anterior). Cai em prova.
- **(aula)** "S3 é serviço core": entenda os benefícios, os conceitos de objeto e prefixo, faça laboratório e **memorize o formato da URL**.

### 6.2 Classes de armazenamento `[02:08]`
- **(aula)** Cai na prova ("não tem como falar de S3 sem classe de armazenamento"). Sem escolher classe, o objeto vai para **S3 Standard** (padrão).
- **Ordem:** da **esquerda (quente, mais cara)** para a **direita (fria, mais barata)**: **Standard → Intelligent-Tiering → Standard-IA → One Zone-IA → Glacier Instant Retrieval → Glacier Flexible Retrieval → Glacier Deep Archive**. Quanto mais para a direita, mais barato, mas com **ciclo de vida mínimo** e acesso mais lento. **(a ordem exata dos itens do slide: conferir; o princípio é o dele.)**

| Classe | Quando usar |
|---|---|
| **Standard** | **Uso frequente** (ex.: a planilha de ponto que ele abre todo dia). |
| **Intelligent-Tiering** | **Move sozinho** entre camadas conforme o uso, sem você fazer nada. **Paga um pouco a mais** por isso. Dá para fazer à mão sem esse custo. |
| **Standard-IA** (IA = **Infrequent Access**, **não** inteligência artificial) | **Acesso infrequente.** Cai muito. |
| **One Zone-IA** | Acesso infrequente e dados que **podem ser regenerados**, guardados em **uma só zona** (mais barata). |
| **Glacier Instant Retrieval** | Raramente acessado, mas com **recuperação imediata** (ele o chama de "bem barato"). Acessar de novo traz a economia de volta com o uso frequente. |
| **Glacier Flexible Retrieval** e **Deep Archive** | **Arquivamento.** Recuperar leva **minutos a horas**. A mais barata é a Deep Archive. |
| **S3 Express One Zone** | Fica **fora** da lógica de transição por camadas. |

- **(aula)** Disponibilidade e replicação mudam por classe (as "One Zone" ficam numa só zona).

### 6.3 Cenário das notas fiscais (ciclo de vida) `[02:17]`
- **Cenário:** loja de e-commerce precisa guardar milhões de notas fiscais por **5 anos** (obrigação fiscal), com o **menor custo**, sem abrir mão de durabilidade e disponibilidade.
- **Estratégia (aula):** começa no **Standard** (usada no dia) → após **30 dias** vai para **Infrequent Access** → após **90 dias** para classe **fria** (arquivamento) → após **6 meses** para a mais fria (**Deep Archive**) → ao completar **5 anos**, **exclui**. Quanto mais para a direita, mais barato.
- **Intelligent-Tiering × Lifecycle:** o Intelligent-Tiering faz a movimentação **automática** (cobra um pouco mais); você pode fazer **manualmente por regras de ciclo de vida** sem esse custo. **(complemento: a ferramenta de regras por tempo é o S3 Lifecycle.)**

### Questões de S3 da aula
| Pergunta | Resultado |
|---|---|
| Rastrear **tags, buckets e prefixos** no S3 | **Ficou em aberto.** Ele descartou Lifecycle e Versionamento e chutou **ACL** (lista de controle de acesso), sem certeza. **(complemento: costuma ser S3 Storage Lens; conferir nas alternativas.)** |
| Classe mais econômica para padrão de **acesso desconhecido** | Ele disse que a pergunta está **mal formulada** e inclinou para **Standard-IA** ("acesso infrequente"). **(complemento: pelo padrão da prova AWS, "acesso desconhecido ou que muda" = Intelligent-Tiering.)** Atenção a essa divergência. |
| Dados **raramente acessados e regeneráveis** | A turma foi de **C** (o texto da alternativa não está na gravação). **(complemento: One Zone-IA; conferir.)** |
| Dados que **auditores acessam 2x por ano**, menor custo | Ele marcou **B** (texto da alternativa fora da gravação). **(complemento: arquivamento tipo Glacier; conferir.)** |

---

## 7. Dica de prova: idioma ao marcar o exame `[00:34]`
- **(aula)** Na marcação **online** há duas perguntas de idioma: a do **fiscal (proctor)**, que muitas vezes **não tem português** (escolha **inglês**), e a do **idioma do exame** (escolha **português** se quiser). Tem gente que erra e põe inglês nos dois.
- **(aula)** Tradução: termos técnicos podem aparecer traduzidos (ex.: "AWS **Orçamentos**" em vez de **AWS Budgets**). Se marcar a prova em **português**, aparece um botão **English** no canto que mostra pergunta e respostas em inglês; se marcar em inglês, não tem botão. Ele **prefere fazer em inglês**.

---

## 8. Estratégia final e avisos `[02:36]`
- **(aula)** Use o **guia do exame** para ver o **peso de cada domínio** e distribua o tempo de estudo (o domínio 1 pesa mais que o 2, que pesa mais que o 3 e o 4).
- **(aula)** "**Simulados, simulados, simulados.**" Leia a pergunta inteira, destaque as palavras-chave e use a melhor estratégia para responder.
- **(aula)** A chamada de presença e o simulado ficam no **Classroom** (atenção ao mural). Ele lembra que sempre continua estudando e se atualizando.
- **(aula)** Algumas perguntas dos slides tinham redação ruim; ele disse que vai revisar e devolver correção.

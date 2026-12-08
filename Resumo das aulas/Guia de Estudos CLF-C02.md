# Guia de estudos do CLF-C02 (versão curta)

Estude na **ordem da prova**. Cada tarefa tem: o essencial, um desenho, as palavras-chave e um teste rápido.

## 1. Como usar este guia
- Leia **"Em 30 segundos"**, olhe o **desenho** e passe os olhos na tabela de **🔑 palavras-chave**.
- Abra o **🧪 Teste rápido** de cada tarefa. Errou? Releia só aquela linha da tabela.
- No fim de cada domínio, faça a **revisão rápida** e leia a **cola**.
- **🎓** marca o que o **professor falou** nas aulas. Mais detalhes: aba **Guia detalhado**.

## 2. A prova em 1 minuto
| Item | Valor |
|---|---|
| Perguntas | **65** (50 valem nota, 15 não; você não sabe quais) |
| Tipos | Escolha **uma** ou escolha **duas ou mais** |
| Nota | 100 a 1.000; **aprova com 700** |
| Em branco | Conta como erro. **Chute não tem penalidade.** |
| Tempo | 90 minutos (cerca de 1 min 20 s por questão) |

| Domínio | Peso |
|---|---|
| 1. Conceitos de nuvem | 24% |
| 2. Segurança e conformidade | 30% |
| 3. Tecnologia e serviços da nuvem | 34% |
| 4. Cobrança, preços e suporte | 12% |

## 3. Como ler um enunciado
1. **Leia a pergunta final primeiro** (pede um serviço? um pilar? de quem é a responsabilidade?).
2. **Ache o requisito**: "menor custo", "sem gerenciar servidor", "auditoria", "menor latência".
3. **Descubra a categoria** (computação, banco, rede, segurança, custo) e **corte o que é de outra categoria**.
4. **Desconfie de "sempre", "nunca", "somente"**.
5. Em **"escolha duas"**, confira **cada opção sozinha**. Acertar uma só é errar.
6. **Travou? Elimine, chute a melhor, marque e siga.** Volte no fim.

## 4. Regras de ouro
- ✅ **Segurança DA nuvem = AWS. Segurança NA nuvem = você.** 🎓
- ✅ **Infraestrutura, hardware e prédio = AWS.** Dados, acessos e configurações = você.
- ✅ **Menor privilégio e MFA** são as respostas "seguras". **Root: nem compartilha, nem usa no dia a dia.** 🎓
- ✅ **Gerenciado** (RDS, Lambda, Fargate) = a AWS cuida de mais.
- ✅ **Alta disponibilidade = várias AZs. Desastre = várias Regiões.**
- ✅ **"Pague só o que usar"** = despesa variável (OpEx). 🎓

---

## Domínio 1: Conceitos de nuvem (24% da prova)

### Tarefa 1.1: Benefícios da nuvem AWS

**Em 30 segundos**
- Nuvem é como energia elétrica: você não constrói a usina, liga na rede e paga o que consome.
- 🎓 As 6 vantagens têm "100% de certeza" de cair. Decore pela ideia, não pela frase.
- CapEx vira OpEx, economias de escala, parar de adivinhar capacidade, agilidade, sem data center, global em minutos.
- 🎓 Exemplo do professor: servidor Dell sem pronta entrega x um EC2 criado em 2 a 3 minutos.
- A nuvem reduz trabalho e custo, mas não elimina equipe de TI, segurança nem falhas.

![Servidor próprio x nuvem AWS: as 6 vantagens](Simulados CLF-C02/imagens/t1-1-vantagens-nuvem.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **Computação em nuvem** | "sob demanda", "via internet", "sem gerenciamento ativo" 🎓 | **On-premises**: hardware comprado e mantido pela empresa |
| **Despesa variável (CapEx vira OpEx)** | "sem investimento inicial", "pague pelo uso" | **Economias de escala**: preço menor pelo volume da AWS |
| **Economias de escala** | "milhares de clientes", "preços menores" | **Seu desconto por compromisso**: isso é Domínio 4 |
| **Parar de adivinhar a capacidade (elasticidade)** | "aumentar e reduzir conforme a demanda", "picos" | **Escalabilidade**: só promete crescer |
| **Velocidade e agilidade** | "recursos em minutos", "experimentar barato" | "O sistema roda mais rápido": não é isso |
| **Parar de gastar com data centers** | "foco no cliente", "trabalho pesado sem diferencial" | A segurança **na** nuvem continua sua |
| **Alta disponibilidade** | "continua no ar se uma AZ falhar" | **Elasticidade**: fala de demanda, não de falha |
| **Global em minutos** | "usuários em vários países", "baixa latência" | **Alta disponibilidade**: alcance não é redundância |

**Pegadinhas:**
- Opção com "eliminar", "nunca mais" ou "garantir 100%" (equipe, segurança, falhas) é distrator.
- "Aumenta **e reduz** sozinho" é elasticidade; "continua no ar se uma AZ cair" é alta disponibilidade.
- 🎓 Em "escolha duas", acertar só uma é errar a questão.

:::quiz Teste rápido: benefícios da nuvem
**1.** Uma startup vai lançar um aplicativo e não quer gastar com servidores antes de saber se o produto terá clientes. Qual vantagem da nuvem AWS atende a esse requisito?
A) Beneficiar-se de grandes economias de escala
B) Tornar-se global em minutos
C) Trocar despesa de capital por despesa variável
D) Aumentar a alta disponibilidade com várias AZs
Resposta: C
Explicação: "Não gastar antes" é não ter investimento inicial: CapEx vira despesa variável. Economias de escala falam do preço menor pelo volume da AWS, não de quando você paga.

**2.** O portal de matrículas de uma faculdade fica quase parado o semestre todo e lota durante duas semanas. A faculdade quer mais servidores só nesse período e menos depois, pagando apenas pelo uso. Qual característica da nuvem descreve isso?
A) Elasticidade
B) Alta disponibilidade
C) Economias de escala
D) Tolerância a falhas
Resposta: A
Explicação: Crescer no pico e encolher depois, automaticamente, é elasticidade. Alta disponibilidade e tolerância a falhas tratam de continuar no ar quando algo quebra.

**3.** Uma rede de academias com data center próprio quer testar novos recursos do aplicativo com frequência e abrir unidades em outros países. Quais vantagens da AWS atendem a esses objetivos? (Escolha duas.)
A) Criar e descartar ambientes de teste em minutos
B) Eliminar a necessidade de uma equipe de TI
C) Manter controle físico sobre os servidores
D) Implantar a aplicação em outras Regiões em minutos
E) Garantir que nenhuma falha aconteça
Resposta: A, D
Explicação: Testar rápido é velocidade e agilidade; outros países é global em minutos. "Eliminar equipe" e "garantir zero falhas" são exageros, e controle físico é coisa do on-premises.
:::

### Tarefa 1.2: Princípios de design (Well-Architected Framework)

**Em 30 segundos**
- Well-Architected é o manual da AWS para projetar bem uma carga de trabalho: 6 pilares.
- 🎓 É "o assunto que mais cai": de 4 a 7 questões nas provas do professor.
- Leia o verbo: operar e melhorar, proteger, recuperar, desempenhar, gastar menos, poupar o meio ambiente.
- O framework prefere mudanças pequenas, frequentes, automáticas e componentes desacoplados.
- Framework = os pilares. Well-Architected Tool = a ferramenta que revisa a sua carga.

![Os 6 pilares do Well-Architected num app de delivery](Simulados CLF-C02/imagens/t1-2-pilares-well-architected.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **Excelência operacional** | "melhoria contínua", "operações como código", "mudanças pequenas e reversíveis" 🎓 | **Confiabilidade**: recuperar de falha, não melhorar processo |
| **Segurança** | "privilégio mínimo", "rastreabilidade", "dados em trânsito e em repouso" | **Excelência operacional**: operar, não proteger |
| **Confiabilidade** | "recuperação automática" 🎓, "testar procedimentos de recuperação" 🎓 | **Eficiência de performance**: desempenho, não falha |
| **Eficiência de performance** | "serverless", "experimentar com frequência", "tecnologia avançada como serviço" | **Otimização de custos**: o foco é dinheiro |
| **Otimização de custos** | "modelo de consumo", "medir a eficiência", "atribuir gastos" | **Sustentabilidade**: meio ambiente, não dinheiro |
| **Sustentabilidade** | "impacto ambiental", "metas de sustentabilidade", "maximizar a utilização" | Pilar mais novo 🎓; não é sobre preço |
| **AWS Well-Architected Tool** | "revisar a carga em relação às melhores práticas" | **Trusted Advisor**: verifica a conta (custo, limites, segurança) |

**Pegadinhas:**
- "Estabilidade", "elasticidade", "disponibilidade", "agilidade" e "escalabilidade" **não são pilares**.
- "Mudanças grandes e raras", "manual" ou "fortemente acoplado" quase sempre é a opção errada.
- Trusted Advisor e Well-Architected Tool são ferramentas, nunca a resposta para "qual pilar".

:::quiz Teste rápido: pilares do Well-Architected
**1.** A equipe de um sistema de pagamentos registra quem acessou cada recurso e criptografa os dados armazenados e os que trafegam pela rede. Qual pilar do AWS Well-Architected Framework essas práticas representam?
A) Excelência operacional
B) Confiabilidade
C) Eficiência de performance
D) Segurança
Resposta: D
Explicação: Rastreabilidade e proteção de dados em trânsito e em repouso são princípios do pilar Segurança. Excelência operacional cuida de operar e melhorar processos, não de proteger.

**2.** Uma empresa quer reduzir a pegada de carbono da sua carga de trabalho. Ela passa a medir o consumo de energia e define metas de redução. Qual pilar do Well-Architected Framework trata disso?
A) Otimização de custos
B) Sustentabilidade
C) Eficiência de performance
D) Excelência operacional
Resposta: B
Explicação: "Pegada de carbono" e "metas" denunciam Sustentabilidade. Otimização de custos também reduz desperdício, mas o foco dela é dinheiro, não meio ambiente.

**3.** Numa revisão de arquitetura, um consultor recomenda que a aplicação continue funcionando se uma Zona de Disponibilidade falhar e que a equipe ensaie a recuperação a cada trimestre. A recomendação pertence a qual pilar?
A) Confiabilidade
B) Eficiência de performance
C) Segurança
D) Otimização de custos
Resposta: A
Explicação: Resistir a falhas e testar os procedimentos de recuperação são princípios de Confiabilidade. Eficiência de performance fala de desempenho e do recurso certo, não de falha.
:::

### Tarefa 1.3: Benefícios e estratégias de migração

**Em 30 segundos**
- Migrar é como mudar de casa: primeiro o plano (CAF), depois como levar cada móvel (7 Rs) e quem carrega (serviços).
- 🎓 CAF é a "estratégia eficaz de adoção" da nuvem: 6 perspectivas que levam a 4 resultados de negócio.
- CAF (a empresa adotar a nuvem) não é Well-Architected (projetar uma carga). Os dois têm "6".
- Muitos dados e rede lenta: Snowball, uma caixa física. Banco de dados com pouca parada: DMS.
- 🎓 DMS e Migration Hub "já caíram" nas provas do professor.

![AWS CAF: 6 perspectivas e 4 resultados](Simulados CLF-C02/imagens/t1-3-caf-perspectivas.svg)

![Os 7 Rs da migração em degraus](Simulados CLF-C02/imagens/t1-3-7rs-migracao.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **AWS CAF** | "estratégia de adoção" 🎓, "perspectivas", "Pessoas", "Governança" | **Well-Architected**: projeto da carga, 6 pilares |
| **Família AWS Snow (Snowball)** | "terabytes ou petabytes", "rede lenta", "dispositivo físico" | **DataSync**: transfere online, pela rede |
| **AWS DMS** | "migrar banco de dados", "replicação de banco", "mínimo de parada" | **SCT**: converte o schema, não move dados |
| **AWS SCT** | "converter o schema", "Oracle para PostgreSQL" | **DMS**: é ele quem move os dados |
| **AWS Application Migration Service** | "servidores para EC2 sem alterações", "lift and shift" | **DMS**: bancos, não servidores |
| **AWS Migration Hub** | "acompanhar o progresso em um só lugar" 🎓 | Não migra nada, só acompanha |
| **AWS Application Discovery Service** | "descobrir servidores e dependências" | **Migration Evaluator**: estima o custo |
| **Migration Evaluator** | "business case", "estimar a economia da migração" | **Calculadora de Preços**: custo de carga nova |

**Pegadinhas:**
- 7 Rs: "lift and shift" = Rehost; "trocar por SaaS" = Repurchase; "desligar" = Retire; "manter" = Retain.
- Replatform faz pequenos ajustes (banco para o RDS); Refactor reescreve, o maior esforço.
- Os 4 resultados (risco, ESG, receita, eficiência) não são perspectivas do CAF.

:::quiz Teste rápido: migração para a AWS
**1.** Uma empresa precisa levar 300 TB de arquivos de seu data center para o Amazon S3 em poucas semanas, mas a conexão de internet é lenta e cara. Qual opção é a mais adequada?
A) AWS Database Migration Service (AWS DMS)
B) AWS Migration Hub
C) Família AWS Snow (AWS Snowball)
D) AWS Application Discovery Service
Resposta: C
Explicação: Muito volume com rede ruim pede transferência física, que é o Snowball. DMS migra bancos pela rede, Migration Hub só acompanha e Discovery só levanta o inventário.

**2.** Uma empresa vai migrar um banco Oracle on-premises para o Amazon Aurora PostgreSQL com o mínimo de parada. Quais serviços ela deve usar? (Escolha duas.)
A) AWS Snowball
B) AWS Database Migration Service (AWS DMS)
C) AWS Migration Hub
D) AWS Application Migration Service
E) AWS Schema Conversion Tool (AWS SCT)
Resposta: B, E
Explicação: O SCT converte o schema de Oracle para PostgreSQL e o DMS replica os dados com pouca parada. Application Migration Service migra servidores, e Migration Hub só acompanha.

**3.** Antes de migrar, a diretoria de uma seguradora quer um guia da AWS que organize a adoção da nuvem em perspectivas como Pessoas e Governança e ligue o projeto a resultados como aumento de receita. Qual recurso ela deve usar?
A) AWS Well-Architected Framework
B) AWS Migration Hub
C) AWS Trusted Advisor
D) AWS Cloud Adoption Framework (AWS CAF)
Resposta: D
Explicação: "Adoção", "perspectivas" e "resultados de negócio" denunciam o CAF. O Well-Architected orienta o projeto de uma carga de trabalho, com pilares, não perspectivas.
:::

### Tarefa 1.4: Aspectos econômicos da nuvem

**Em 30 segundos**
- Servidor próprio é como comprar um carro: paga tudo antes, e ele fica parado quando você não usa.
- Nuvem é como aplicativo de transporte: paga a corrida. CapEx (fixo, antes) vira OpEx (variável, pelo uso).
- 🎓 Concorrente do WhatsApp: servidores, ar-condicionado, aluguel, energia e equipe antes de funcionar.
- Rightsizing ajusta o tamanho ao uso real. Automação reduz erro humano e desliga o que está parado.
- 🎓 Black Friday: o Auto Scaling sobe as máquinas no pico e volta depois.

![CapEx x OpEx e rightsizing](Simulados CLF-C02/imagens/t1-4-capex-opex-rightsizing.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **CapEx (custo fixo)** | "investimento inicial", "comprar hardware" | **OpEx**: paga depois, conforme o uso |
| **OpEx (custo variável)** | "só pago pelo que utilizar" 🎓, "sem custo inicial" | Não é grátis nem sempre mais barato |
| **TCO do on-premises** | "energia, refrigeração, espaço, equipe, troca de hardware" | Olhar só o preço do servidor |
| **BYOL** | "já possui licenças", "reaproveitar licenças" | Precisa ter direito de uso na nuvem |
| **Licença incluída** | "licença no preço", "sem comprar licença" | **BYOL**: você traz a sua |
| **Rightsizing** | "instância maior que o necessário", "CPU baixa" | **Auto Scaling**: muda a quantidade, não o tamanho |
| **Automação (CloudFormation, Auto Scaling)** | "infraestrutura como código" 🎓, "menos erro humano", "ambientes repetíveis" | **Elasticidade**: é o comportamento; a automação é o meio |
| **Economias de escala** | "preço menor pelo volume de clientes da AWS" | Desconto por compromisso (Domínio 4) |

**Pegadinhas:**
- CapEx = on-premises, OpEx = nuvem. A opção que inverte os dois está errada.
- "A nuvem elimina todos os custos de TI" é distrator: ela muda o tipo de custo.
- AWS Compute Optimizer e Cost Explorer recomendam rightsizing; modelos de preço ficam no Domínio 4.

:::quiz Teste rápido: economia da nuvem
**1.** O AWS Compute Optimizer mostra que as instâncias EC2 de um sistema interno nunca passam de 15% de uso de CPU e memória. Qual ação reduz o custo sem mudar a aplicação?
A) Usar o Auto Scaling para adicionar mais instâncias
B) Fazer o rightsizing para tipos de instância menores
C) Mover as instâncias para uma Região com mais AZs
D) Trocar a licença incluída por BYOL
Resposta: B
Explicação: Uso baixo e constante é capacidade ociosa: o remédio é o tamanho certo (rightsizing). O Auto Scaling muda a quantidade de instâncias, e adicionar mais só aumentaria a conta.

**2.** Uma empresa já comprou licenças de Microsoft SQL Server com direito de uso na nuvem e quer aproveitá-las nas instâncias EC2. Qual modelo de licenciamento ela deve escolher?
A) Licença incluída no preço da instância
B) Instâncias Spot
C) Bring Your Own License (BYOL)
D) Economias de escala
Resposta: C
Explicação: "Já possui licenças" denuncia o BYOL. Na licença incluída você paga a licença de novo junto com o uso, e Spot é modelo de preço, não de licença.

**3.** Qual afirmação descreve corretamente a mudança de custos ao migrar de um data center próprio para a AWS?
A) Custos fixos pagos antes (CapEx) dão lugar a custos variáveis pagos conforme o uso (OpEx)
B) Custos variáveis do data center viram um custo fixo mensal garantido na AWS
C) A AWS elimina todos os custos operacionais de TI da empresa
D) A empresa passa a pagar adiantado por toda a capacidade de pico do ano
Resposta: A
Explicação: A troca de CapEx por OpEx é a vantagem nº 1 da nuvem. "Custo fixo garantido" e "pagar o pico adiantado" descrevem o on-premises, e "eliminar todos os custos" é exagero.
:::

#### Revisão rápida do Domínio 1
- [ ] Sei as 6 vantagens da nuvem e dou um exemplo de cada.
- [ ] Sei diferenciar elasticidade, alta disponibilidade, agilidade e global em minutos.
- [ ] Sei os 6 pilares do Well-Architected e um princípio de design de cada.
- [ ] Sei separar Excelência operacional x Confiabilidade e Otimização de custos x Sustentabilidade.
- [ ] Sei diferenciar o CAF (adoção, 6 perspectivas, 4 resultados) do Well-Architected (projeto, 6 pilares).
- [ ] Sei quando usar Snowball, DMS, SCT, Application Migration Service, Migration Hub, Discovery e Migration Evaluator.
- [ ] Sei reconhecer os 7 Rs pela palavra-chave (lift and shift, trocar por SaaS, desligar, manter).
- [ ] Sei diferenciar CapEx x OpEx, BYOL x licença incluída e rightsizing x Auto Scaling.

#### Cola do Domínio 1: "se o enunciado diz... pense em..."
| Se o enunciado diz | Pense em |
|---|---|
| Sem investimento inicial, paga só pelo uso | CapEx vira OpEx (despesa variável) |
| Aumentar e reduzir conforme a demanda | Elasticidade (parar de adivinhar a capacidade) |
| Ambiente de teste em minutos | Velocidade e agilidade |
| Continua no ar se uma AZ falhar | Alta disponibilidade |
| Mudanças pequenas e reversíveis, operações como código | Excelência operacional |
| Recuperação automática, testar a recuperação | Confiabilidade |
| Serverless, experimentar, recurso certo para a carga | Eficiência de performance |
| Modelo de consumo, atribuir gastos | Otimização de custos |
| Impacto ambiental, pegada de carbono | Sustentabilidade |
| Estratégia de adoção da nuvem, perspectivas | AWS CAF |
| Lift and shift, mover sem alterar | Rehost (Application Migration Service) |
| Banco de dados com mínimo de parada | DMS (e SCT se o tipo do banco muda) |
| Terabytes, rede lenta, dispositivo físico | Snowball (família Snow) |
| Instância grande e ociosa / já possuo a licença | Rightsizing / BYOL |

---

## Domínio 2: Segurança e conformidade (30% da prova)

### Tarefa 2.1: Responsabilidade compartilhada

**Em 30 segundos**
- **AWS = segurança DA nuvem** (prédio, hardware, rede global). **Cliente = segurança NA nuvem** (dados, acesso, configuração).
- Analogia: prédio alugado. O condomínio cuida da estrutura; você tranca a sua sala.
- 🎓 O professor: "vai cair, certeza absoluta" e "só esse quadro basta" (azul = cliente, laranja = AWS).
- Quanto mais gerenciado o serviço, mais a AWS assume. O **dado e o acesso a ele são sempre seus**.
- Controles compartilhados: patches, configuração e treinamento (cada lado cuida da sua parte).

![Quadro azul (cliente) e laranja (AWS) mudando entre EC2, RDS e Lambda](Simulados CLF-C02/imagens/t2-1-responsabilidade-ec2-rds-lambda.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **AWS (laranja)** | "instalações físicas", "hardware", "infraestrutura" (🎓) | **Cliente**: nunca vai ao datacenter |
| **Cliente (azul)** | "dados", "MFA", "permissões", "firewall" (🎓) | **AWS**: oferece a ferramenta, você configura |
| **Amazon EC2** | "SO da instância", "patches do sistema operacional convidado" | **RDS**: lá o SO é da AWS |
| **Amazon RDS** | "banco gerenciado": AWS corrige SO e mecanismo do banco | **EC2**: banco instalado na VM é todo seu |
| **AWS Lambda** | "função", "sem servidor": você cuida do código e da permissão | **EC2**: no Lambda não há SO para você corrigir |
| **Controle compartilhado** | "patches", "configuração", "treinamento" | **Só AWS**: segurança física e ambiental |

**Pegadinhas:**
- **Criptografia** e **security group** parecem "infraestrutura", mas são **do cliente** (você liga e configura).
- Desconfie de absolutos: "a AWS é **totalmente** responsável" ou "o cliente cuida de **toda** a segurança".
- 🎓 Leia **de quem** a pergunta pede (AWS ou cliente) antes de olhar as opções.

:::quiz Teste rápido: responsabilidade compartilhada
**1.** Uma empresa move seu banco de dados de uma instância EC2 para o Amazon RDS. Qual tarefa deixa de ser do cliente e passa para a AWS?
A) Definir quais usuários podem se conectar ao banco
B) Aplicar patches no sistema operacional do servidor do banco
C) Decidir se os dados armazenados serão criptografados
D) Configurar as regras de entrada do security group
Resposta: B
Explicação: No RDS a AWS gerencia o SO e o mecanismo do banco. Usuários, criptografia e security group continuam sendo configuração do cliente.

**2.** Uma equipe troca servidores EC2 por funções AWS Lambda. Qual responsabilidade de segurança continua com a equipe?
A) Aplicar patches no sistema operacional
B) Escalar os servidores nos picos de acesso
C) Manter o ambiente de execução (runtime) atualizado
D) Proteger o código e as permissões da função
Resposta: D
Explicação: No Lambda a AWS cuida de SO, runtime e escala. O código e quem pode fazer o quê (IAM) são sempre do cliente.

**3.** Um auditor pergunta quem controla o acesso físico aos datacenters onde ficam os dados da empresa na AWS. Qual é a resposta correta?
A) A AWS, como parte da segurança da nuvem
B) O cliente, como parte da segurança na nuvem
C) Os dois, por ser um controle compartilhado
D) O parceiro da AWS que revende os serviços
Resposta: A
Explicação: "Instalações físicas" é sempre AWS (segurança DA nuvem). O cliente nunca entra no datacenter, e o acesso físico não é controle compartilhado.
:::

### Tarefa 2.2: Segurança, governança e conformidade

**Em 30 segundos**
- **Conformidade** = provar ao auditor que você segue as regras do setor. **Governança** = controlar o que acontece na conta.
- Três "olhos" na conta: **CloudWatch** (como está), **CloudTrail** (quem fez), **Config** (está no padrão?).
- **Artifact** entrega os relatórios **da AWS**; **Audit Manager** junta evidências **do seu uso**.
- Criptografia **em trânsito** (dado viajando: TLS/HTTPS) x **em repouso** (dado gravado: chaves do KMS).
- Conformidade **varia por serviço, país e setor**. Para proteger recursos: Inspector, GuardDuty, Security Hub e Shield (Tarefa 2.4).

![CloudTrail registra quem apagou o bucket](Simulados CLF-C02/imagens/cloudtrail.svg)

![CloudWatch, CloudTrail e Config olhando a mesma instância](Simulados CLF-C02/imagens/t2-2-cloudwatch-cloudtrail-config.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **Amazon CloudWatch** | "CPU", "métricas", "alarme", "dashboard" (🎓 "painel do carro") | **CloudTrail**: CloudWatch não diz quem mudou |
| **AWS CloudTrail** | "quem excluiu", "quando", "chamadas de API" (🎓 "o X9") | **Config**: CloudTrail guarda a ação, não o estado |
| **AWS Config** | "alterações de configuração", "fora do padrão" (🎓 "checklist") | **Trusted Advisor**: só recomenda, sem histórico |
| **AWS Artifact** | "relatório SOC/ISO/PCI", "acordo BAA" (🎓 "artefatos") | **Audit Manager**: evidências do seu uso |
| **AWS Audit Manager** | "coletar evidências", "auditoria contínua" | **Artifact**: documentos da própria AWS |
| **Criptografia em trânsito** | "dados trafegando", "HTTPS", "TLS" | **Em repouso**: dado parado em disco ou bucket |
| **Criptografia em repouso** | "dados armazenados", "chaves do KMS" | **Autenticação**: prova quem é, não embaralha |
| **Relatórios de acesso** | "usuários e estado das credenciais", "último acesso" | **CloudTrail**: ações, não estado das senhas |

**Pegadinhas:**
- "**Quem** fez" = CloudTrail; "**como estava ou mudou**" = Config; "**está alto ou lento**" = CloudWatch.
- Pedido de **documento ou certificação da AWS** nunca é monitoramento: é **Artifact**.
- Logs: CloudTrail (ações), **CloudWatch Logs** (aplicações), Config (configuração); o **S3** costuma guardá-los.

:::quiz Teste rápido: governança e conformidade
**1.** O site de uma empresa ficou lento. A equipe quer receber um e-mail sempre que a CPU das instâncias EC2 passar de 80%. Qual solução atende?
A) Criar uma trilha no AWS CloudTrail
B) Criar uma regra no AWS Config
C) Criar um alarme no Amazon CloudWatch que notifica pelo Amazon SNS
D) Baixar um relatório no AWS Artifact
Resposta: C
Explicação: "CPU" e "alarme" denunciam CloudWatch, que avisa via SNS. CloudTrail registra ações, Config avalia configuração e Artifact só entrega documentos.

**2.** Uma empresa quer saber se algum bucket do S3 ficou público e ver como a configuração de cada bucket mudou ao longo dos meses. Qual serviço usar?
A) AWS Config
B) Amazon CloudWatch
C) AWS CloudTrail
D) AWS Artifact
Resposta: A
Explicação: "Fora do padrão" e "histórico de configuração" são Config. CloudTrail diria quem fez a chamada, não o estado do bucket ao longo do tempo.

**3.** Uma fintech guarda arquivos de clientes no Amazon S3 e recebe dados do aplicativo móvel pela internet. Quais medidas protegem os dados em repouso e em trânsito? Escolha duas.
A) Ativar MFA para os usuários do IAM
B) Criptografia do lado do servidor no bucket com chaves do AWS KMS
C) Criar um grupo do IAM com política de leitura
D) Restringir o security group às portas necessárias
E) Usar HTTPS (TLS) entre o aplicativo e a API
Resposta: B, E
Explicação: KMS no bucket protege o dado gravado (repouso) e TLS protege o dado viajando (trânsito). MFA, grupos e security groups controlam acesso, não criptografam.
:::

### Tarefa 2.3: Gerenciamento de acesso (IAM)

**Em 30 segundos**
- 🎓 IAM é "onde definimos quem tem acesso a quê". Analogia: o crachá (quem é) e as portas que ele abre (política).
- **Autenticação** = quem é você (senha, MFA). **Autorização** = o que pode fazer (política JSON).
- **Usuário-raiz** = chave-mestra: MFA ligado, sem chave de acesso. 🎓 "Não compartilhe e não use no dia a dia"; crie um admin.
- **Menor privilégio**: só a permissão necessária. 🎓 Quem só lê o S3 recebe **S3 Read Only**.
- Chave de acesso (CLI/SDK) é permanente: **rotacione** e nunca coloque no código; prefira **função**.

![Raiz com MFA, admin, grupo dev com política e EC2 assumindo uma função](Simulados CLF-C02/imagens/t2-3-iam-usuario-grupo-funcao.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **Usuário IAM** | "pessoa ou aplicação", "credencial permanente" (🎓 identidade) | **Função**: sem credencial fixa |
| **Grupo** | "vários usuários, mesma permissão" (🎓 organização) | **Função**: grupo não se assume nem fica dentro de grupo |
| **Função (role)** | "acesso temporário" (🎓), "EC2 lê S3 sem chave", "outra conta" | **Usuário**: credencial permanente |
| **Política** | "documento JSON", "Allow/Deny"; gerenciada (pronta) x personalizada | **Deny explícito**: sempre vence o Allow |
| **Usuário-raiz** | "fechar a conta", "mudar plano de suporte", "trocar e-mail do root" | **Admin IAM**: cria usuários, EC2 e buckets sem root |
| **MFA** | "camada extra no login", "boa prática" (🎓) | **Política de senha**: MFA soma, não substitui |
| **IAM Identity Center** | "single sign-on", "várias contas", "login corporativo (federação)" | **IAM**: usuários dentro de uma conta só |
| **Secrets Manager** | "rotação automática da senha do banco" | **Parameter Store** (Systems Manager): guarda parâmetros |

**Pegadinhas:**
- **Criar usuário IAM, lançar EC2 ou criar bucket não exigem o root.**
- "Acesso **temporário**" ou "sem chave fixa" é **função**, nunca usuário nem grupo.
- Login dos **clientes do seu app** (cadastro, login social) é **Cognito**, não IAM.

:::quiz Teste rápido: gerenciamento de acesso
**1.** A conta AWS de uma startup acabou de ser criada. Qual deve ser a primeira medida para proteger o usuário-raiz?
A) Criar chaves de acesso para o root usar na CLI
B) Compartilhar a senha do root com a equipe de TI
C) Usar o root apenas para lançar instâncias EC2
D) Ativar MFA no root e criar um usuário administrador para o dia a dia
Resposta: D
Explicação: Root se protege com MFA e fica guardado; o trabalho diário vai para um admin. Chave de acesso no root e senha compartilhada são o oposto da boa prática.

**2.** Um analista financeiro só precisa consultar relatórios guardados no Amazon S3. Qual permissão segue o princípio do menor privilégio?
A) Política AdministratorAccess
B) Política AmazonS3FullAccess
C) Política AmazonS3ReadOnlyAccess
D) Credenciais do usuário-raiz
Resposta: C
Explicação: "Só consultar" pede somente leitura. Full Access permitiria apagar objetos e Administrator e root dão muito mais do que o necessário.

**3.** O administrador IAM de uma empresa tentou trocar o plano de suporte de Developer para Business e recebeu acesso negado. Qual é o motivo mais provável?
A) Somente o usuário-raiz pode alterar o plano de suporte
B) O administrador precisa ativar MFA antes de qualquer alteração
C) Planos de suporte só mudam por chamado ao time de vendas
D) O administrador precisa estar em um grupo chamado Billing
Resposta: A
Explicação: Alterar ou cancelar o plano de suporte está na lista de tarefas exclusivas do root. MFA e nomes de grupo não liberam essa ação.
:::

### Tarefa 2.4: Componentes e recursos de segurança

**Em 30 segundos**
- Analogia do condomínio: **WAF** é o porteiro que confere o que entra; **Shield** segura a multidão no portão.
- 🎓 **WAF** = camada 7 (HTTP): bloqueia país, IP, SQL injection e XSS. Integra com o CloudFront.
- 🎓 **Shield** = DDoS. **Standard** grátis em toda conta; **Advanced** pago, com **DRT 24x7**.
- Detectar ameaça: **GuardDuty**; vulnerabilidade: **Inspector**; central de alertas: **Security Hub**. Também: **Macie** (dados sensíveis no S3) e **Detective** (causa raiz).
- 🎓 **Trusted Advisor** só **recomenda**. Informação de segurança: **Knowledge Center**, **Security Center** e **blog de segurança da AWS**.

![WAF barra o pedido malicioso e Shield segura o DDoS](Simulados CLF-C02/imagens/t2-4-waf-x-shield.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **AWS WAF** | "bloquear países", "SQL injection", "XSS" (🎓) | **Security group**: filtra porta e IP na instância |
| **AWS Shield** | "DDoS", "negação de serviço"; "equipe DRT" = Advanced (🎓) | **WAF**: filtra conteúdo, não volume |
| **AWS Firewall Manager** | "regras de firewall em várias contas", "centralizar" | **WAF**: é o firewall; o Manager só aplica |
| **Amazon GuardDuty** | "atividade maliciosa", "comportamento incomum" | **Shield**: mitiga DDoS; GuardDuty detecta e alerta |
| **Amazon Inspector** | "vulnerabilidades", "CVE" em EC2, container, Lambda | **GuardDuty**: ameaça em curso, não falha de software |
| **AWS Security Hub** | "visão única dos alertas", "postura de segurança" | **GuardDuty**: é uma das fontes que ele junta |
| **AWS Trusted Advisor** | "recomendações", "porta aberta", "chave não rotacionada" (🎓) | **Config**: guarda histórico; o Advisor não |
| **AWS Marketplace** | "produto de segurança de terceiros", "fornecedor" | **Serviços nativos** (WAF, GuardDuty) |

**Pegadinhas:**
- WAF **não** segura DDoS volumétrico sozinho; Shield **não** lê SQL injection.
- 🎓 O que o Trusted Advisor mostra **depende do plano de suporte**: planos mais caros, mais verificações.
- CloudTrail e CloudWatch **registram**; quem **detecta** ameaça é o GuardDuty.

:::quiz Teste rápido: recursos de segurança
**1.** Uma loja online só vende no Brasil. Na Black Friday, recebe muitas requisições de outros países e tentativas de SQL injection. Qual serviço bloqueia isso com regras na camada de aplicação?
A) AWS Shield Standard
B) Amazon GuardDuty
C) AWS WAF
D) AWS Trusted Advisor
Resposta: C
Explicação: "Bloquear países" e "SQL injection" são regras de camada 7, ou seja, WAF. Shield cuida de DDoS, GuardDuty só detecta e Trusted Advisor só recomenda.

**2.** Uma empresa quer ser alertada automaticamente quando uma instância EC2 começar a se comunicar com endereços ligados à mineração de criptomoedas. Qual serviço atende?
A) Amazon GuardDuty
B) Amazon Inspector
C) AWS Shield
D) AWS Firewall Manager
Resposta: A
Explicação: Comportamento malicioso em curso, percebido em logs, é GuardDuty. Inspector procura falhas de software e Shield e Firewall Manager não fazem essa detecção.

**3.** Uma equipe quer uma verificação da conta que aponte security groups abertos para qualquer IP, chaves de acesso sem rotação e recursos ociosos gerando custo, apenas com recomendações. Qual serviço usar?
A) AWS WAF
B) Amazon Inspector
C) AWS Shield Advanced
D) AWS Trusted Advisor
Resposta: D
Explicação: Recomendações que misturam segurança e custo, sem executar nada, são do Trusted Advisor. Os outros protegem ou varrem, mas não fazem esse tipo de conselho.
:::

#### Revisão rápida do Domínio 2
- [ ] Sei dizer: **AWS = segurança DA nuvem**; **cliente = segurança NA nuvem**.
- [ ] Sei como muda entre **EC2** (cliente cuida do SO), **RDS** (AWS cuida do SO e do banco) e **Lambda** (cliente cuida do código).
- [ ] Sei diferenciar criptografia **em trânsito** (TLS) e **em repouso** (KMS).
- [ ] Distingo **CloudWatch** (desempenho), **CloudTrail** (quem fez), **Config** (configuração) e **Artifact** (relatórios da AWS).
- [ ] Sei **usuário** (permanente), **grupo** (vários usuários), **função** (temporária) e **política** (JSON).
- [ ] Sei proteger o root (MFA, sem chave, não usar) e cito duas tarefas só dele.
- [ ] Sei **WAF** (camada 7, países, SQL injection) x **Shield** (DDoS; Advanced com DRT).
- [ ] Distingo **GuardDuty** (ameaça), **Inspector** (vulnerabilidade), **Security Hub** (central) e **Trusted Advisor** (recomenda).

#### Cola do Domínio 2: "se o enunciado diz... pense em..."
| Se o enunciado diz | Pense em |
|---|---|
| "instalações físicas", "hardware", "infraestrutura" | **AWS** (segurança da nuvem) |
| "dados", "MFA", "security group", "criptografia" | **Cliente** (segurança na nuvem) |
| "CPU", "alarme", "métricas" | **CloudWatch** |
| "quem excluiu", "quando", "chamada de API" | **CloudTrail** |
| "alterações de configuração", "fora do padrão" | **Config** |
| "relatório SOC/ISO da AWS" x "evidências do seu uso" | **Artifact** x **Audit Manager** |
| "acesso temporário", "sem chave fixa" | **Função (role) do IAM** |
| "só as permissões necessárias", "somente leitura" | **Menor privilégio** |
| "single sign-on", "várias contas" | **IAM Identity Center** |
| "rotacionar a senha do banco automaticamente" | **Secrets Manager** |
| "bloquear países", "SQL injection", "XSS" | **WAF** |
| "DDoS", "equipe DRT" | **Shield** (DRT = **Advanced**) |
| "atividade maliciosa" x "vulnerabilidade, CVE" | **GuardDuty** x **Inspector** |
| "recomendações" de custo, segurança e limites | **Trusted Advisor** |

---

## Domínio 3: Tecnologia e serviços da nuvem (34% da prova)

### Tarefa 3.1: Como criar e operar recursos na AWS

**Em 30 segundos**
- 🎓 Três maneiras de acessar a AWS: **Console** (web), **CLI** (linha de comando) e **SDK** (dentro do código).
- **Console** serve para tarefa única e para aprender. **CLI** e **SDK** são **acesso programático** (chamam as APIs).
- 🎓 **Infraestrutura como código (IaC)** = **CloudFormation**: um template cria o mesmo ambiente quantas vezes quiser.
- "Repetível", "consistente", "reduzir erro humano" pedem automação, nunca Console.
- Modelos de implantação: **nuvem** (tudo na AWS), **híbrido** (parte no seu data center) e **on-premises** (só no seu prédio).

![Um pedido de 10 servidores resolvido por Console, CLI, SDK e CloudFormation](Simulados CLF-C02/imagens/t3-1-console-cli-sdk-iac.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **Console de Gerenciamento** | "interface web", "navegador", "tarefa única" (🎓 interface web) | **CLI**: comandos, dá para pôr em script |
| **AWS CLI** | "linha de comando", "terminal", "script de shell" (🎓) | **SDK**: quem chama é o código do app |
| **SDKs e APIs** | "a aplicação acessa o serviço pelo código", "Python, Java" (🎓 ferramentas de desenvolvimento) | **CLI**: é você digitando comandos |
| **CloudFormation (IaC)** | "template", "pilha (stack)", "repetível", "mesmo ambiente em várias contas/Regiões" (🎓 infraestrutura como código) | **Elastic Beanstalk**: você envia o código, não descreve a infra |
| **Nuvem** | "tudo na AWS", "sem data center próprio" | **Multi-Região**: é onde na AWS, não o modelo |
| **Híbrido** | "parte no data center, parte na AWS, conectados" | **On-premises**: não tem nuvem nenhuma |
| **On-premises** | "apenas no data center da empresa" | **Outposts**: AWS instalada no seu prédio (é híbrido) |

**Pegadinhas:**
- CLI é acesso programático, mas **não** é IaC. IaC na prova é **CloudFormation**.
- CloudWatch e CloudTrail **não criam** nada: monitoram e registram. Desconfie deles em pergunta de provisionar.
- CloudShell (terminal no navegador) está fora do escopo: nunca é a resposta.

:::quiz Teste rápido: formas de acesso e modelos de implantação
**1.** Uma aplicação em Python precisa enviar, sozinha, um relatório para um bucket do Amazon S3 sempre que um processamento termina. Qual forma de acesso à AWS é a MAIS adequada?
A) Console de Gerenciamento da AWS
B) AWS CLI executada por um administrador
C) Um template do AWS CloudFormation
D) Um SDK da AWS para Python
Resposta: D
Explicação: "A aplicação faz pelo código" é a assinatura do SDK. Console e CLI dependem de uma pessoa, e o CloudFormation cria infraestrutura, não envia arquivos.

**2.** Uma empresa mantém o ERP no próprio data center por exigência contratual e roda a loja virtual na AWS, com os dois sistemas conectados. Qual modelo de implantação descreve esse cenário?
A) Nuvem
B) Híbrido
C) On-premises
D) Multi-Região
Resposta: B
Explicação: Parte no data center e parte na AWS, conectadas, é híbrido. On-premises não usa nuvem, e multi-Região fala de onde os recursos ficam dentro da AWS.

**3.** A cada novo cliente, uma empresa cria uma cópia idêntica da mesma rede, servidores e banco em uma conta separada. Quer evitar diferenças entre as cópias e guardar a definição no controle de versão. Qual abordagem é a MAIS adequada?
A) Descrever o ambiente em um template do AWS CloudFormation
B) Seguir um checklist de cliques no Console de Gerenciamento
C) Criar alarmes no Amazon CloudWatch para cada recurso
D) Registrar as ações no AWS CloudTrail e repeti-las depois
Resposta: A
Explicação: "Cópia idêntica", "versionar" e "evitar diferenças" pedem IaC. O Console é manual, o CloudWatch monitora e o CloudTrail só registra chamadas de API.
:::

### Tarefa 3.2: Infraestrutura global: Região, AZ e ponto de presença

**Em 30 segundos**
- 🎓 **Região** = coleção de data centers numa área geográfica, formada por várias **AZs**.
- **AZ** = um ou mais data centers com energia, rede e refrigeração **próprias**. AZs não compartilham ponto único de falha.
- 🎓 AZs ficam **distantes** entre si: no 11 de setembro, quem guardou o backup "na outra torre" perdeu tudo.
- **Várias AZs = alta disponibilidade.** **Várias Regiões = desastre regional, latência global ou lei de dados.**
- 🎓 **Ponto de presença** = cache perto do usuário (CloudFront). Se não tem o filme, busca na origem e guarda uma cópia.

![Região com três AZs e um ponto de presença perto da usuária](Simulados CLF-C02/imagens/t3-2-regiao-az-borda.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **Região** | "localização geográfica", "lei exige dados no país", "soberania de dados" (🎓 coleção de data centers) | **AZ**: fica dentro de uma Região |
| **Zona de Disponibilidade (AZ)** | "data centers discretos", "energia e rede redundantes", "multi-AZ" (🎓 isso vai cair no exame) | **Data center**: uma AZ pode ter mais de um |
| **Ponto de presença (local da borda)** | "cache", "mais perto do usuário final", "CDN" (🎓 exemplo do filme) | **AZ**: no ponto de presença você não roda sua aplicação |
| **Alta disponibilidade** | "continuar no ar se um data center falhar" | **Instância maior**: não protege contra falha de AZ |
| **Várias Regiões** | "recuperação de desastres", "continuidade de negócio", "usuários em outro continente" | **Várias AZs**: protegem do prédio, não da Região inteira |
| **Escolha da Região** | "compliance", "latência", "preço", "serviço disponível" (🎓 São Paulo é mais cara por impostos) | **AZ**: primeiro se escolhe a Região, depois as AZs dentro dela |

**Pegadinhas:**
- A AZ pertence a **uma** Região só. "AZ em outra Região" está errado.
- 🎓 Rio de Janeiro tem ponto de presença, mas a Região do Brasil é São Paulo.
- Entregar conteúdo mais rápido pede **ponto de presença**, não "mais AZs".

:::quiz Teste rápido: Regiões, AZs e borda
**1.** Uma empresa roda a aplicação em instâncias EC2 dentro de uma única Zona de Disponibilidade. Quer que ela continue no ar se um data center inteiro falhar, sem trocar de Região. Qual ação é a MAIS adequada?
A) Usar instâncias maiores na mesma Zona de Disponibilidade
B) Hospedar a aplicação em pontos de presença do CloudFront
C) Distribuir as instâncias em várias Zonas de Disponibilidade
D) Criar uma segunda conta AWS na mesma Zona de Disponibilidade
Resposta: C
Explicação: AZs têm energia e rede independentes, então espalhar a aplicação por elas dá alta disponibilidade. Instância maior e outra conta continuam no mesmo ponto de falha, e ponto de presença não hospeda aplicação.

**2.** Uma fintech roda tudo na Região de São Paulo. Agora precisa manter a operação mesmo se um desastre afetar a Região inteira. Qual estratégia atende?
A) Replicar a aplicação e os dados para outra Região AWS
B) Acrescentar mais Zonas de Disponibilidade em São Paulo
C) Usar pontos de presença do Amazon CloudFront
D) Trocar as instâncias por tipos otimizados para computação
Resposta: A
Explicação: Desastre que atinge a Região toda pede várias Regiões (recuperação de desastres). Mais AZs na mesma Região não ajudam nesse cenário, e CloudFront só faz cache de conteúdo.

**3.** Qual afirmação descreve corretamente um ponto de presença (local da borda) da AWS?
A) É uma Zona de Disponibilidade menor dentro de uma Região
B) É onde a empresa hospeda instâncias EC2 com menor custo
C) É um data center reserva que a AWS liga quando a Região cai
D) É um local perto dos usuários que guarda conteúdo em cache
Resposta: D
Explicação: Ponto de presença = cache perto do usuário, usado pelo CloudFront para reduzir latência. Ele não faz parte de uma Região e não hospeda instâncias nem serve de reserva.
:::

### Tarefa 3.3: Serviços de computação

**Em 30 segundos**
- 🎓 **EC2** = servidor virtual, o "carro-chefe" da AWS. É IaaS: "grandes poderes, grandes responsabilidades".
- 🎓 **Beanstalk** (PaaS): você envia o código e ele monta a infra. Já caiu 3 vezes nas provas do professor.
- 🎓 **Lambda** executa código por evento sem administrar servidores. **Fargate** roda contêineres sem servidor.
- 🎓 **Auto Scaling** muda a **quantidade** de instâncias; o **balanceador** divide o tráfego para não sobrecarregar nenhuma.
- Analogia: EC2 é alugar o carro e cuidar dele; Lambda é pagar o táxi só pela corrida.

![Quem gerencia o quê no EC2, Beanstalk, Lambda e Fargate](Simulados CLF-C02/imagens/t3-3-quem-gerencia.svg)

![Black Friday: balanceador divide o tráfego e Auto Scaling cria instâncias](Simulados CLF-C02/imagens/t3-3-auto-scaling-elb.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **Amazon EC2** | "servidor virtual", "controle do sistema operacional", "instalar software próprio" | **Lambda**: sem servidor para cuidar |
| **Famílias de instância** | "HPC" → computação (🎓); "IOPS alto" → armazenamento (🎓); "banco em memória" → memória; "GPU/ML" → acelerada | **Uso geral**: equilibrado, servidor web de teste (🎓) |
| **EC2 Auto Scaling** | "aumentar e diminuir automaticamente", "elasticidade", "picos" (🎓 Black Friday) | **ELB**: não cria nem remove instâncias |
| **Elastic Load Balancing** | "distribuir o tráfego", "um ponto de entrada" (🎓 não sobrecarregar nenhuma) | **Route 53**: DNS, não divide carga entre instâncias |
| **Elastic Beanstalk** | "implantar sem gerenciar a infraestrutura", "faça upload do código" (🎓 PaaS) | **CloudFormation**: você descreve a infra |
| **AWS Lambda** | "sem servidor", "em resposta a evento", "paga pelo tempo de execução" (🎓) | **Fargate**: roda contêineres, não funções |
| **ECS e EKS** | "orquestrar contêineres"; "Kubernetes" → **EKS** | **ECR**: só guarda as imagens dos contêineres |
| **AWS Fargate** | "contêineres sem gerenciar servidores" (🎓 pode cair) | **ECS/EKS**: orquestram; Fargate fornece a capacidade |

Também no escopo: **Batch** ("milhares de jobs em lote"), **Lightsail** ("simples", "preço mensal previsível") e **Outposts** ("serviços AWS no seu data center").

**Pegadinhas:**
- Leia o verbo: "aumentar/diminuir instâncias" é Auto Scaling; "dividir requisições" é ELB.
- Lambda tem tempo máximo por execução (15 minutos): processo longo e contínuo não é Lambda.

:::quiz Teste rápido: computação na AWS
**1.** Sempre que uma foto chega a um bucket do Amazon S3, uma empresa quer gerar uma miniatura. Não quer provisionar nem gerenciar servidores e quer pagar só pelo tempo de execução. Qual serviço atende?
A) Amazon EC2 com Auto Scaling
B) AWS Lambda
C) AWS Fargate com Amazon ECS
D) AWS Elastic Beanstalk
Resposta: B
Explicação: "Em resposta a evento", "sem servidor" e "paga pelo tempo de execução" apontam para Lambda. EC2 exige gerenciar instâncias, Fargate é para contêineres e Beanstalk implanta aplicações web inteiras.

**2.** Um site de ingressos recebe picos curtos de acesso quando abre a venda de um show. Precisa adicionar instâncias EC2 automaticamente no pico e espalhar as requisições entre elas. Quais serviços atendem? (Escolha duas.)
A) Amazon EC2 Auto Scaling
B) AWS CloudTrail
C) AWS Outposts
D) Elastic Load Balancing
E) AWS Batch
Resposta: A, D
Explicação: Auto Scaling muda a quantidade de instâncias e o ELB divide o tráfego entre elas: os dois trabalham juntos. CloudTrail registra chamadas, Outposts leva a AWS ao data center e Batch roda trabalhos em lote.

**3.** Uma empresa vai rodar um banco NoSQL autogerenciado em EC2, com leituras e gravações intensas em disco local, IOPS alto e baixa latência. Qual família de instância é a MAIS adequada?
A) Uso geral
B) Otimizada para memória
C) Otimizada para armazenamento
D) Otimizada para computação
Resposta: C
Explicação: "IOPS alto" e "leitura e gravação intensas" são a assinatura da família otimizada para armazenamento. Memória serve para dados na RAM, e computação para muita CPU (HPC).
:::

### Tarefa 3.4: Serviços de banco de dados

**Em 30 segundos**
- 🎓 Banco no **EC2** = você aplica patches de SO e banco (IaaS). **RDS** = a AWS faz isso; você só configura (PaaS).
- 🎓 **RDS**: "o R é de relacional". **Aurora** é o relacional da AWS, até 5x mais rápido que o MySQL ("cai muito").
- 🎓 **DynamoDB** = NoSQL **chave-valor**. **ElastiCache** = cache **em memória** que alivia o banco.
- Migração: **DMS** move os dados com mínimo de parada; **SCT** converte o esquema entre motores diferentes.
- Analogia: banco no EC2 é montar a cozinha; RDS é pedir a comida pronta.

![Uma loja online usando RDS ou Aurora, DynamoDB e ElastiCache](Simulados CLF-C02/imagens/t3-4-loja-bancos.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **Banco no EC2 x gerenciado** | "reduzir trabalho operacional", "patches e backups automáticos" → gerenciado; "acesso ao SO" → EC2 (🎓) | **RDS**: não dá acesso ao SO |
| **Amazon RDS** | "relacional", "SQL", "MySQL, PostgreSQL, SQL Server, Oracle gerenciado" (🎓 R de relacional) | **Multi-AZ**: é disponibilidade; leitura escala com réplica de leitura |
| **Amazon Aurora** | "compatível com MySQL e PostgreSQL", "alto desempenho", "5x" (🎓 cai muito) | **DynamoDB**: Aurora é relacional, não NoSQL |
| **Amazon DynamoDB** | "NoSQL", "chave-valor", "milissegundos em qualquer escala", "serverless" (🎓 chave e valor) | **DocumentDB**: documentos compatíveis com MongoDB |
| **Amazon ElastiCache** | "cache em memória", "Redis", "Memcached", "microssegundos", "reduzir carga no banco" | **CloudFront**: cache de conteúdo na borda |
| **AWS DMS** | "migrar banco com mínimo de inatividade", "origem continua funcionando" (🎓 já caiu) | **DataSync**: move arquivos, não bancos |
| **AWS SCT** | "converter esquema", "Oracle para PostgreSQL", "procedures" | **DMS**: move dados; SCT converte a estrutura |
| **Amazon Redshift** | "data warehouse", "petabytes", "análise de histórico" (🎓) | **RDS**: transações do dia a dia |

Também no escopo: **DocumentDB** ("JSON", "MongoDB") e **Neptune** ("grafo", "redes sociais", "fraude por relacionamentos").

**Pegadinhas:**
- RDS **Multi-AZ** é para alta disponibilidade (standby com failover), não para ganhar desempenho de leitura.
- Migração **heterogênea** (motores diferentes) usa **SCT + DMS** juntos.
- Timestream, Keyspaces e MemoryDB estão fora do escopo: nunca são a resposta.

:::quiz Teste rápido: bancos de dados e migração
**1.** Uma loja online precisa guardar o carrinho de compras de milhões de clientes, buscando cada carrinho por um identificador, com latência de milissegundos e sem gerenciar servidores. Qual serviço é o MAIS adequado?
A) Amazon DynamoDB
B) Amazon RDS for MySQL
C) Amazon Redshift
D) Amazon Neptune
Resposta: A
Explicação: Busca por identificador (chave-valor), milissegundos em grande escala e serverless apontam para DynamoDB. RDS é relacional, Redshift é para análise histórica e Neptune é para grafos.

**2.** A página inicial de um portal de notícias consulta as mesmas manchetes milhares de vezes por minuto, sobrecarregando o banco relacional. A empresa quer responder em microssegundos e aliviar o banco. Qual serviço deve usar?
A) AWS Database Migration Service
B) Amazon Aurora com mais armazenamento
C) Amazon DocumentDB
D) Amazon ElastiCache
Resposta: D
Explicação: "Microssegundos" e "aliviar o banco" com dados repetidos pedem cache em memória, ou seja, ElastiCache. Aurora e DocumentDB são bancos principais, e o DMS só migra dados.

**3.** Uma empresa vai migrar um banco SQL Server on-premises para o Amazon Aurora PostgreSQL. Precisa converter tabelas e procedures para o novo motor e manter o banco de origem funcionando enquanto os dados são copiados. Quais serviços atendem? (Escolha duas.)
A) AWS Schema Conversion Tool (AWS SCT)
B) AWS DataSync
C) AWS Database Migration Service (AWS DMS)
D) Amazon ElastiCache
E) AWS Application Migration Service
Resposta: A, C
Explicação: Motores diferentes pedem SCT para converter o esquema e DMS para mover os dados com mínimo de parada. DataSync move arquivos, Application Migration Service migra servidores e ElastiCache é cache.
:::

### Tarefa 3.5: Serviços de rede

**Em 30 segundos**
- **VPC** é o seu condomínio dentro da AWS: 🎓 "rede virtual privada dentro da AWS", dividida em **sub-redes** (cada uma em uma AZ).
- Sub-rede **pública** tem rota para o **internet gateway**. A **privada** não tem; ela só sai pela **NAT gateway**.
- Dois porteiros: **security group** na instância (stateful, só permite) e **NACL** na sub-rede (stateless, permite e nega).
- 🎓 **Route 53** é o DNS: "também vende domínios" e trabalha com "política de roteamento".
- Para ligar o data center: **VPN** (túnel criptografado pela internet) ou **Direct Connect** (link dedicado, sem internet).

![VPC com sub-rede pública e privada, NACL e security group](Simulados CLF-C02/imagens/t3-5-vpc-sg-nacl.svg)

![Site-to-Site VPN, Direct Connect e Client VPN chegando à VPC](Simulados CLF-C02/imagens/t3-5-vpn-direct-connect.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **VPC e sub-redes** | "rede virtual privada" 🎓, "isolada logicamente", "sub-rede pública ou privada" | **Rede on-premises**: a VPC fica dentro da AWS, em uma Região |
| **Internet gateway** / **NAT gateway** | "acesso à internet" / "instância privada precisa baixar atualização" | **NAT** só deixa sair; ninguém de fora inicia conexão |
| **Security group** | "nível da instância", "stateful", "liberar a porta 443" | **NACL**: o security group não tem regra de negar |
| **Network ACL (NACL)** | "nível da sub-rede", "stateless", "bloquear um IP" | **Security group**: na NACL você libera ida e volta |
| **Amazon Inspector** | "varredura de vulnerabilidades", "exposição de rede indevida" | **GuardDuty**: detecta ameaça em andamento |
| **Amazon Route 53** | "DNS", "registrar domínio" 🎓, "failover", "rotear por latência" | **CloudFront**: guarda cache; Route 53 só aponta o nome |
| **Site-to-Site VPN** / **Client VPN** | "túnel criptografado", "pela internet", "rápido de montar" / "funcionário remoto" | **Direct Connect**: a VPN passa pela internet |
| **AWS Direct Connect** | "conexão dedicada e privada", "não passa pela internet", "banda previsível" | **VPN**: o Direct Connect demora mais para instalar |

**Pegadinhas:**
- "Negar" ou "bloquear IP" elimina o security group. 🎓 O Trusted Advisor alerta "porta aberta para 0.0.0.0": é regra frouxa de security group.
- "Muitas VPCs ligadas num hub" = **Transit Gateway**. "Acesso privado a um serviço, sem internet" = **PrivateLink**.
- "Cache perto do usuário" = 🎓 **CloudFront** ("o serviço de 3 letras: CDN"). IP estático sem cache = **Global Accelerator**.

:::quiz Teste rápido: rede na AWS
**1.** Uma empresa notou tentativas de acesso vindas do IP 198.51.100.25 contra todas as instâncias de uma sub-rede. Ela quer bloquear explicitamente esse IP no nível da sub-rede. O que deve usar?
A) Security group
B) Network ACL
C) Amazon Inspector
D) Amazon Route 53
Resposta: B
Explicação: "Bloquear IP" e "nível da sub-rede" denunciam a NACL, que aceita regra de negar. O security group só permite; Inspector procura vulnerabilidades; Route 53 é DNS.

**2.** Um banco de dados em uma sub-rede privada precisa baixar atualizações da internet. Ninguém de fora pode iniciar conexão com ele. Qual componente atende?
A) Um internet gateway ligado direto à sub-rede privada
B) AWS Direct Connect
C) Um security group com a porta 22 aberta para 0.0.0.0/0
D) NAT gateway
Resposta: D
Explicação: A NAT gateway dá só saída à sub-rede privada. Internet gateway direto tornaria a sub-rede pública; Direct Connect liga o data center; porta aberta a todos é o oposto do pedido.

**3.** Uma empresa quer ligar seu data center à VPC. Precisa começar ainda nesta semana, com tráfego criptografado, e depois ter um link dedicado que não passe pela internet pública. Quais serviços atendem? (Escolha duas.)
A) AWS Site-to-Site VPN
B) Amazon CloudFront
C) AWS Direct Connect
D) Amazon Route 53
E) NAT gateway
Resposta: A, C
Explicação: VPN é o túnel criptografado rápido de montar; Direct Connect é o link dedicado sem internet. CloudFront é CDN, Route 53 é DNS e NAT só dá saída à sub-rede privada.
:::

### Tarefa 3.6: Serviços de armazenamento

**Em 30 segundos**
- Três formas de guardar: **objeto** (guarda-volumes, S3), **bloco** (o HD do computador, EBS) e **arquivo** (pasta de rede, EFS e FSx).
- 🎓 S3 é "armazenamento de objetos": foto, vídeo, documento, backup, site estático.
- Classes do S3 são degraus: quanto **menos acessa**, mais **barato guardar** e mais **lento ou caro ler**.
- 🎓 Glacier é o "armazenamento frio": **palavra-chave: arquivamento**.
- **Lifecycle** desce os objetos de degrau **pela idade**. **AWS Backup** centraliza os backups de vários serviços.

![Degraus das classes do S3 com regra de ciclo de vida](Simulados CLF-C02/imagens/t3-6-classes-s3.svg)

![S3 guarda objeto, EBS é o disco de uma EC2, EFS é pasta compartilhada](Simulados CLF-C02/imagens/t3-6-s3-ebs-efs.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **Amazon S3** | "objeto" 🎓, "bucket", "site estático", "data lake" | **EBS**: o S3 não é disco que o sistema operacional monta |
| **Classes do S3** | "imprevisível" = Intelligent-Tiering; "uma AZ, recriável" = One Zone-IA; "mais barato, anos" = Deep Archive | **Glacier Instant Retrieval**: é arquivo, mas abre em milissegundos |
| **S3 Lifecycle** | "mover após 30 dias", "apagar objetos antigos" | **Intelligent-Tiering**: move pelo uso, não pela idade |
| **Amazon EBS** | "armazenamento em blocos" 🎓, "disco do EC2", "volume", "persistente" | **Instance store**: some ao parar a instância |
| **Instance store** | "temporário", "cache ou buffer", "disco do próprio host" | **EBS**: o EBS continua lá depois de parar |
| **Amazon EFS** / **Amazon FSx** | "pasta compartilhada", "várias EC2", "Linux, NFS" / "Windows", "SMB" | **EBS**: disco de uma instância, em uma AZ |
| **AWS Storage Gateway** | "híbrido", "cache local", "on-premises usando S3", "fita virtual" | **DataSync**: copia dados, não fica de ponte |
| **AWS Backup** | "backup centralizado", "política de backup", "vários serviços" | **Elastic Disaster Recovery**: replica servidores para DR |

**Pegadinhas:**
- "Compartilhado entre várias instâncias" elimina EBS e instance store.
- "Petabytes, rede lenta, dispositivo físico" = **Snow**. "Transferir online e agendado" = **DataSync** (🎓 "já caiu").
- One Zone-IA guarda em **uma AZ** só: serve para dado que dá para recriar. 🎓 Configurar o ciclo de vida é tarefa **do cliente**.

:::quiz Teste rápido: armazenamento
**1.** Uma aplicação grava logs que são muito lidos na primeira semana e quase nunca depois de 30 dias. A empresa quer mover os objetos para uma classe mais barata após 30 dias e apagá-los após 1 ano, sem esforço manual. O que configurar?
A) S3 Intelligent-Tiering
B) AWS Backup
C) Política de ciclo de vida do S3
D) AWS Storage Gateway
Resposta: C
Explicação: Mover "após X dias" e apagar depois é regra por idade: Lifecycle. Intelligent-Tiering decide pelo uso e não apaga; Backup faz cópias; Storage Gateway é ponte híbrida.

**2.** Cinco instâncias EC2 Linux, em AZs diferentes, precisam ler e gravar os mesmos arquivos ao mesmo tempo, como uma pasta de rede. Qual serviço atende?
A) Amazon EFS
B) Amazon EBS
C) Instance store
D) S3 Glacier Flexible Retrieval
Resposta: A
Explicação: "Várias EC2", "mesmos arquivos" e "Linux" apontam para o EFS. EBS e instance store são disco de uma instância; Glacier é arquivamento.

**3.** Uma empresa guarda uma cópia secundária de imagens que podem ser geradas de novo se forem perdidas. Elas são pedidas raramente, mas, quando pedidas, precisam abrir na hora. Qual classe tem o menor custo para esse caso?
A) S3 Standard
B) S3 Standard-IA
C) S3 Glacier Deep Archive
D) S3 One Zone-IA
Resposta: D
Explicação: "Dado recriável" e "acesso raro, mas imediato" pedem One Zone-IA. Standard e Standard-IA custam mais; Deep Archive é barato, mas leva horas para ler.
:::

### Tarefa 3.7: Serviços de IA/ML e de analytics

**Em 30 segundos**
- IA pronta é um funcionário especializado que você chama pela API: **não precisa treinar nada**.
- Descubra a **entrada**: foto ou vídeo (**Rekognition**, 🎓 o exemplo de SaaS da aula), documento escaneado (**Textract**), áudio (**Transcribe**), texto para voz (**Polly**).
- Texto: **Comprehend** (sentimento) e **Translate** (tradução). **Lex** conversa, **Kendra** busca documentos, **Amazon Q** é assistente de IA generativa.
- **SageMaker IA** é a oficina: você constrói, treina e implanta o **seu próprio** modelo.
- Analytics é uma linha de montagem: coletar (**Kinesis**), preparar (**Glue**), consultar (**Athena**), guardar (**Redshift**), processar (**EMR**), buscar em logs (**OpenSearch**), mostrar (**QuickSight**).

![Qual serviço de IA ou analytics para cada necessidade](Simulados CLF-C02/imagens/t3-7-ia-analytics.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **Amazon SageMaker IA** | "construir, treinar e implantar modelo", "modelo personalizado" | **Serviços prontos**: não exigem treinar modelo |
| **Amazon Lex** | "chatbot", "assistente virtual por voz ou texto" | **Kendra**: busca, não conversa |
| **Amazon Kendra** | "buscar em documentos internos", "perguntas em linguagem natural" | **OpenSearch**: busca técnica e análise de logs |
| **Rekognition** / **Textract** | "rosto ou objeto em foto e vídeo" / "formulário, nota fiscal escaneada" | **Transcribe**: áudio vira texto; **Polly**: texto vira voz |
| **Amazon Athena** | "SQL direto no S3", "sem servidor", "consulta pontual" | **Redshift**: data warehouse, com carga de dados |
| **AWS Glue** | "ETL", "catálogo de dados", "descobrir esquema" | **EMR**: cluster Spark e Hadoop, com mais controle |
| **Amazon Kinesis** | "tempo real", "streaming", "cliques, sensores, telemetria" | **SQS**: fila de mensagens, não análise de fluxo |
| **Amazon QuickSight** | "dashboard", "BI", "relatório interativo" | **CloudWatch**: painel técnico, não de negócio |

**Pegadinhas:**
- "Modelo personalizado" = SageMaker IA. Tarefa comum (foto, voz, tradução) tem serviço pronto.
- **Redshift** é para análise em petabytes; banco do dia a dia (transações) é **RDS**.
- 🎓 Athena e Glue estão na lista do professor de "podem cair"; o Glue "já caiu".

:::quiz Teste rápido: IA e analytics
**1.** Uma clínica quer transformar a gravação das consultas por telefone em texto, para arquivar no prontuário. Qual serviço atende?
A) Amazon Polly
B) Amazon Comprehend
C) Amazon Translate
D) Amazon Transcribe
Resposta: D
Explicação: Áudio virando texto é Transcribe. Polly faz o inverso (texto em voz); Comprehend analisa texto já escrito; Translate traduz.

**2.** Uma loja quer um assistente virtual no site que converse com o cliente por texto para informar o status do pedido. O time não quer treinar modelos do zero. Qual serviço usar?
A) Amazon Kendra
B) Amazon Lex
C) Amazon SageMaker IA
D) Amazon Rekognition
Resposta: B
Explicação: "Assistente que conversa" é chatbot: Lex. Kendra busca documentos; SageMaker IA exige treinar modelo; Rekognition analisa imagem.

**3.** Sensores de 2 mil caminhões enviam a posição a cada segundo. A empresa precisa coletar e analisar esse fluxo em tempo real. Qual serviço é o mais indicado?
A) Amazon Redshift
B) AWS Glue
C) Amazon Kinesis
D) Amazon QuickSight
Resposta: C
Explicação: "Fluxo contínuo" e "tempo real" denunciam Kinesis. Redshift é data warehouse; Glue faz ETL; QuickSight só mostra painéis.
:::

### Tarefa 3.8: Outros serviços no escopo

**Em 30 segundos**
- Associe um verbo: **enfileirar** (SQS), **avisar** (SNS), **reagir a evento** (EventBridge), **orquestrar etapas** (Step Functions).
- 🎓 CloudWatch e Config usam o **SNS** para notificar o administrador.
- 🎓 **Connect** é a central de atendimento na nuvem ("é só usar", SaaS). **SES** envia e-mail em escala.
- Dev: **CodeBuild** compila e testa, **CodePipeline** automatiza o CI/CD, **X-Ray** rastreia a requisição entre microsserviços.
- Usuário final: **WorkSpaces** (desktop inteiro), **AppStream 2.0** (um app só), **WorkSpaces Secure Browser** (navegador seguro). 🎓 WorkSpaces e AppStream "podem cair".

![SQS, SNS e EventBridge no pedido de uma loja](Simulados CLF-C02/imagens/t3-8-sqs-sns-eventbridge.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **Amazon SQS** | "fila", "desacoplar", "processar depois sem perder" | **SNS**: empurra na hora, não espera alguém buscar |
| **Amazon SNS** | "notificar", "alerta por e-mail ou SMS", "fan-out" | **SES**: e-mail em massa como produto |
| **Amazon EventBridge** | "reagir a evento", "regra", "agendar", "eventos de SaaS" | **Step Functions**: orquestra etapas em ordem |
| **Amazon Connect** / **Amazon SES** | "central de atendimento" 🎓 / "e-mail transacional ou marketing" | **Lex**: é chatbot, não a central inteira |
| **CodeBuild** / **CodePipeline** / **X-Ray** | "compilar e testar" / "pipeline CI/CD" / "rastrear requisição" | **CloudTrail**: registra chamadas de API da conta |
| **WorkSpaces** / **AppStream 2.0** / **Secure Browser** | "desktop virtual" / "um app pelo navegador" / "acesso web seguro" | Entre si: desktop inteiro x um app x só navegador |
| **AWS Amplify** / **AWS AppSync** | "app web ou mobile full stack" / "GraphQL" | **API Gateway**: APIs REST, HTTP e WebSocket |
| **AWS IoT Core** | "conectar e gerenciar dispositivos IoT", "sensores" | **Kinesis**: analisa o fluxo; o IoT Core conecta |

**Pegadinhas:**
- SQS **guarda** a mensagem até alguém buscar; SNS **empurra** para todos os assinantes na hora.
- **AWS Support**: "TAM" e "24x7 por telefone" pedem planos superiores (Basic, Developer, Business, Enterprise On-Ramp, Enterprise). Detalhes na 4.3.
- **CodeDeploy**, **IoT Greengrass**, **WorkMail** e **SWF** estão fora do escopo: nunca são a resposta.

:::quiz Teste rápido: outros serviços
**1.** Quando o estoque de um produto acaba, o sistema precisa avisar ao mesmo tempo o gerente por e-mail, o comprador por SMS e uma função Lambda. Qual serviço faz isso?
A) Amazon SNS
B) Amazon SQS
C) Amazon SES
D) AWS Step Functions
Resposta: A
Explicação: Uma mensagem para vários assinantes (e-mail, SMS, Lambda) é pub/sub: SNS. SQS guarda para um consumidor buscar; SES só envia e-mail; Step Functions orquestra etapas.

**2.** Funcionários terceirizados precisam usar um único aplicativo de desenho técnico pelo navegador, sem instalar nada e sem receber um desktop completo. Qual serviço atende?
A) Amazon WorkSpaces
B) AWS Amplify
C) Amazon AppStream 2.0
D) Amazon Connect
Resposta: C
Explicação: "Um aplicativo" em streaming pelo navegador é AppStream 2.0. WorkSpaces entrega o desktop inteiro; Amplify cria apps web; Connect é central de atendimento.

**3.** Uma equipe quer automatizar o caminho do código até a produção: a cada commit, compilar, rodar os testes e seguir para a implantação. Quais serviços usar? (Escolha duas.)
A) AWS X-Ray
B) AWS CodeBuild
C) Amazon EventBridge
D) AWS CloudTrail
E) AWS CodePipeline
Resposta: B, E
Explicação: CodeBuild compila e testa; CodePipeline automatiza o fluxo inteiro (CI/CD). X-Ray rastreia requisições, CloudTrail registra chamadas de API e EventBridge roteia eventos.
:::

#### Revisão rápida do Domínio 3
- [ ] Sei quando usar Console, CLI/SDK ou infraestrutura como código (CloudFormation), e diferencio nuvem, híbrido e on-premises.
- [ ] Sei explicar Região > AZ, por que várias AZs dão alta disponibilidade e quando usar várias Regiões (DR, latência, soberania).
- [ ] Sei escolher entre EC2, contêineres (ECS, EKS), Fargate e Lambda, e sei que Auto Scaling dá elasticidade e o ELB distribui tráfego.
- [ ] Sei separar RDS e Aurora (relacional), DynamoDB (NoSQL), ElastiCache (em memória) e DMS/SCT (migração).
- [ ] Sei diferenciar security group (instância, stateful, só permite) de NACL (sub-rede, stateless, permite e nega), e VPN de Direct Connect.
- [ ] Sei diferenciar objeto (S3), bloco (EBS, instance store) e arquivo (EFS, FSx), e escolho a classe do S3 pelo padrão de acesso.
- [ ] Sei ligar cada IA à sua entrada (foto, documento, áudio, chatbot, modelo próprio) e cada analytics à sua tarefa (SQL no S3, ETL, tempo real, painel).
- [ ] Sei diferenciar SQS (fila), SNS (aviso) e EventBridge (evento), e WorkSpaces (desktop) de AppStream 2.0 (um app).

#### Cola do Domínio 3: "se o enunciado diz... pense em..."
| Se o enunciado diz | Pense em |
|---|---|
| "infraestrutura como código", "modelo repetível" | **CloudFormation** |
| "data centers isolados na mesma Região", "alta disponibilidade" | **Várias AZs (multi-AZ)** |
| "cache perto do usuário", "CDN", "locais de borda" | **CloudFront** |
| "rodar código sem servidor" / "aumentar e diminuir instâncias com a demanda" | **Lambda** / **Auto Scaling** |
| "relacional gerenciado" / "NoSQL chave-valor" / "migrar banco" | **RDS ou Aurora** / **DynamoDB** / **DMS** |
| "nível da instância, stateful" / "nível da sub-rede, negar IP" | **Security group** / **NACL** |
| "link dedicado, sem internet" / "túnel criptografado pela internet" | **Direct Connect** / **Site-to-Site VPN** |
| "DNS", "registrar domínio", "failover" | **Route 53** |
| "objeto, bucket" / "disco do EC2" / "pasta compartilhada Linux" | **S3** / **EBS** / **EFS** |
| "imprevisível" / "uma AZ, recriável" / "mais barato, guardar anos" | **Intelligent-Tiering** / **One Zone-IA** / **Glacier Deep Archive** |
| "foto" / "documento escaneado" / "áudio em texto" / "chatbot" / "modelo próprio" | **Rekognition** / **Textract** / **Transcribe** / **Lex** / **SageMaker IA** |
| "SQL no S3" / "ETL" / "tempo real" / "painel" | **Athena** / **Glue** / **Kinesis** / **QuickSight** |
| "fila, desacoplar" / "notificar vários" / "evento e regra" | **SQS** / **SNS** / **EventBridge** |
| "desktop virtual" / "um app pelo navegador" | **WorkSpaces** / **AppStream 2.0** |

---

## Domínio 4: Cobrança, preços e suporte (12% da prova)

### Tarefa 4.1: Modelos de preços da AWS

**Em 30 segundos**
- Regra de ouro: quanto mais você abre mão (liberdade ou garantia), maior o desconto.
- On-Demand: sem contrato, paga o uso. No Linux cobra por segundo, com mínimo de 60 s 🎓.
- Reservada (RI) e Savings Plans: compromisso de 1 ou 3 anos, desconto grande para uso estável.
- Spot: capacidade que sobra na AWS, a mais barata, mas pode ser interrompida. Nunca para carga crítica.
- Transferência: entrar na AWS é grátis; sair para a internet e cruzar Regiões custa.

![Opções de compra do EC2: do que você abre mão e quanto desconto ganha](Simulados CLF-C02/imagens/t4-1-opcoes-compra-ec2.svg)

![Custo de transferência: entrada grátis, saída e entre Regiões cobradas](Simulados CLF-C02/imagens/t4-1-transferencia-dados.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **On-Demand** | "sem compromisso", "imprevisível", "curto prazo" | **Reservada**: exige 1 ou 3 anos |
| **Instância Reservada (RI)** | "estável", "24x7", "1 ou 3 anos", "compartilhada entre contas" 🎓 | **Savings Plans**: compromisso em US$/hora, mais flexível |
| **Savings Plans** | "compromisso de gasto por hora", "flexível entre famílias e Regiões", "cobre Lambda e Fargate" | **RI**: presa a uma configuração de instância |
| **Spot** | "tolerante a interrupção", "lote", "menor custo possível" | **On-Demand**: a AWS não interrompe |
| **Host Dedicado** | "licença por soquete ou núcleo", "BYOL", "ver o servidor físico" | **Instância Dedicada**: isola, mas sem ver o host |
| **Instância Dedicada** | "hardware só da minha conta", "isolamento de outros clientes" | **Host Dedicado**: único com controle do host |
| **Reserva de capacidade sob demanda** | "garantir capacidade numa AZ", "sem contrato longo" | **RI**: dá desconto; a reserva só garante a vaga |
| **Níveis de armazenamento** | "arquivar por anos, menor custo" (Glacier Deep Archive), "acesso imprevisível" (Intelligent-Tiering) | **Mais frio**: guardar é barato, recuperar custa e demora |

**Pegadinhas:**
- RI Convertible permite trocar família e SO; a Standard dá mais desconto e é menos flexível.
- No Organizations, a RI sem uso de uma conta pode dar desconto em outra conta da organização 🎓.
- Mesma Região não é sempre grátis: entre AZs cobra pouco; na mesma AZ, por IP privado, é grátis.

:::quiz Teste rápido: modelos de preços
**1.** Uma empresa usa o AWS Organizations com faturamento consolidado. A conta Financeiro comprou instâncias reservadas, mas desligou as instâncias. A conta Marketing roda instâncias com os mesmos atributos, na mesma Região. O que acontece com o desconto da reserva?
A) É perdido, pois a reserva vale só para a conta que comprou
B) Pode ser aplicado às instâncias da conta Marketing
C) É devolvido em dinheiro pela AWS no fim do mês
D) É convertido em créditos de instâncias Spot
Resposta: B
Explicação: Com faturamento consolidado, os descontos de instâncias reservadas são compartilhados entre as contas da organização. Reembolso automático e conversão em Spot não existem.

**2.** Uma empresa tem uma carga estável que vai rodar por 3 anos e quer o desconto de uma instância reservada. A equipe já sabe que, no meio do contrato, vai trocar a família de instância. Qual opção atende?
A) Instância reservada Standard
B) Instâncias Spot
C) Reserva de capacidade sob demanda
D) Instância reservada Convertible
Resposta: D
Explicação: "Trocar a família no meio do contrato" denuncia a Convertible, que troca atributos por outra reserva de valor igual ou maior. A Standard dá mais desconto, mas não troca a família livremente.

**3.** Um canal de streaming fará a transmissão de um evento em data conhecida. Precisa garantir capacidade EC2 em uma Zona de Disponibilidade específica por duas semanas, sem compromisso de 1 ou 3 anos. Qual opção atende?
A) Reserva de capacidade sob demanda
B) Instância reservada de 1 ano
C) Instâncias Spot
D) Compute Savings Plans
Resposta: A
Explicação: "Garantir capacidade numa AZ" sem contrato longo é a reserva de capacidade sob demanda. RI e Savings Plans exigem 1 ou 3 anos, e a Spot pode ser interrompida.
:::

### Tarefa 4.2: Cobrança, orçamento e custos

**Em 30 segundos**
- Antes de criar: a Calculadora de Preços estima o custo, "chega de achismo" 🎓.
- Durante: o Budgets define um limite e avisa por e-mail em 20, 40, 80 e 100% 🎓. Avisa, não bloqueia.
- Depois: o Cost Explorer "analisa o que você já gastou" 🎓, com gráficos e previsão.
- Tags de alocação separam o custo por projeto; o CUR é o extrato mais detalhado, entregue no S3.
- Organizations junta várias contas em uma fatura única e soma o uso para ganhar desconto 🎓.

![Calculadora antes, Budgets durante e Cost Explorer depois](Simulados CLF-C02/imagens/t4-2-ferramentas-custo.svg)

![Faturamento consolidado do Organizations: fatura única e descontos compartilhados](Simulados CLF-C02/imagens/t4-2-organizations-fatura.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **Calculadora de Preços** | "estimar", "antes de implantar", "comparar cenários" 🎓 | **Cost Explorer**: olha o que já foi gasto |
| **AWS Budgets** | "orçamento", "limite", "avisar ao atingir 80%" 🎓 | **Cost Explorer**: analisa, não é o alarme |
| **AWS Cost Explorer** | "analisar gastos passados", "tendência", "previsão" 🎓 | **CUR**: dado bruto, sem gráfico pronto |
| **Relatórios de custo e uso (CUR)** | "relatório mais detalhado", "entregue no S3", "analisar no Athena" | **Cost Explorer**: visão resumida em gráficos |
| **Tags de alocação de custos** | "custo por projeto ou departamento", "centro de custo" | **Tag comum**: só vira de alocação depois de ativada |
| **Organizations (faturamento consolidado)** | "fatura única", "várias contas", "desconto por volume" 🎓 | **IAM**: controla acesso dentro de uma conta |
| **Console de cobrança (Billing)** | "dúvida de fatura", "conta e cobrança", "Free Tier" | **Suporte técnico**: atendimento de cobrança vale até no Basic |

**Pegadinhas:**
- Tags de alocação têm dois tipos: geradas pela AWS (`aws:createdBy`) e definidas pelo usuário (`user:`). Só contam depois de ativadas, sem efeito retroativo.
- Budgets avisa; não corta o gasto sozinho (só se você configurar uma ação).
- Calculadora estima o que ainda não existe; Cost Explorer olha o que já existe.

:::quiz Teste rápido: cobrança e custos
**1.** Uma empresa aplicou a tag `centro-de-custo` em todos os recursos, mas não consegue filtrar por ela no Cost Explorer. O que falta fazer?
A) Criar um orçamento no AWS Budgets para cada centro de custo
B) Habilitar o AWS CloudTrail em todas as Regiões
C) Ativar a tag como tag de alocação de custos no console de cobrança
D) Mover os recursos para uma nova conta do AWS Organizations
Resposta: C
Explicação: Tag de recurso só vira tag de alocação de custos depois de ativada no Billing; a partir daí aparece no Cost Explorer e no CUR. Budgets, CloudTrail e Organizations não fazem a tag aparecer.

**2.** Uma holding tem 12 contas AWS, uma por empresa do grupo. Quais são benefícios do faturamento consolidado do AWS Organizations? Escolha duas.
A) Bloquear automaticamente gastos acima do orçamento
B) Receber uma única fatura para todas as contas
C) Estimar o custo de arquiteturas antes de criá-las
D) Dar acesso de administrador a todos os usuários das contas
E) Somar o uso das contas para alcançar descontos por volume
Resposta: B, E
Explicação: Fatura única e uso somado (desconto por volume e reservas compartilhadas) são as marcas do faturamento consolidado. Bloquear gasto não é função dele, estimar é da Calculadora e dar acesso é do IAM.

**3.** Um gerente quer receber um e-mail quando o custo previsto do mês passar de US$ 1.000 e, depois, descobrir quais serviços causaram o aumento. Qual combinação atende?
A) Calculadora de Preços e AWS Budgets
B) Cost Explorer e Calculadora de Preços
C) Relatório de custo e uso e AWS Organizations
D) AWS Budgets e Cost Explorer
Resposta: D
Explicação: "E-mail ao passar do limite" é Budgets; "descobrir o que causou" é análise do passado, Cost Explorer. A Calculadora só estima antes de criar.
:::

### Tarefa 4.3: Recursos técnicos e AWS Support

**Em 30 segundos**
- Ajuda sem abrir chamado: documentação, whitepapers, blogs, Knowledge Center (respostas oficiais) e re:Post (comunidade).
- Planos de suporte são degraus: cada um inclui o anterior e custa mais.
- Trusted Advisor recomenda melhorias na sua conta; o que ele mostra depende do plano 🎓.
- Health Dashboard avisa eventos da AWS que afetam você; a API do Health automatiza o aviso.
- Abuso de recurso AWS (spam, phishing, ataque): denuncie à equipe de Trust & Safety.

Os planos da prova são os clássicos 🎓; em dez/2025 a AWS os reformulou (Developer e Business fecham para novos clientes e saem em 01/01/2027; entram Business Support+ e Unified Operations).

![Degraus dos planos do AWS Support e a palavra-chave de cada um](Simulados CLF-C02/imagens/t4-3-planos-suporte.svg)

![Trusted Advisor olha a sua conta; Health Dashboard avisa eventos da AWS](Simulados CLF-C02/imagens/t4-3-trusted-advisor-x-health.svg)

| Serviço ou termo | 🔑 Se o enunciado diz... | ⚠️ Não confunda com |
|---|---|---|
| **Basic e Developer** | "grátis", "conta e cobrança" (Basic); "teste e desenvolvimento", "e-mail em horário comercial" (Developer) | **Business**: primeiro com 24x7 para produção |
| **Business** | "produção", "24x7 por telefone e chat", "todas as verificações do Trusted Advisor" | **Enterprise**: tem TAM; o Business não |
| **Enterprise On-Ramp e Enterprise** | "pool de TAMs" (On-Ramp); "TAM designado", "missão crítica" (Enterprise) | **Business**: sem TAM |
| **Trusted Advisor** | "recomendações de custo, segurança, desempenho, limites de serviço" 🎓 | **Health**: fala de eventos da AWS, não da sua configuração |
| **Health Dashboard e API do Health** | "manutenção programada", "interrupção que afeta meus recursos" | **Trusted Advisor**: recomenda boas práticas |
| **Knowledge Center e re:Post** | "perguntas frequentes oficiais" (Knowledge Center); "comunidade de perguntas" (re:Post) 🎓 | **Suporte pago**: caso aberto com engenheiro |
| **Documentação, whitepapers e blogs** | "como configurar" (documentação); "boas práticas" (whitepapers); "novidades" (blogs) | **Knowledge Center**: resolve problemas comuns |
| **APN e Trust & Safety** | "parceiro ISV ou integrador de sistemas" (APN) 🎓; "denunciar abuso" (Trust & Safety) | **Professional Services**: consultores da própria AWS |

**Pegadinhas:**
- TAM só existe no Enterprise On-Ramp (pool) e no Enterprise (designado). Business não tem TAM.
- Basic não tem suporte técnico: só conta e cobrança, documentação e comunidade.
- APN são parceiros externos; Professional Services é a própria AWS; Marketplace é a loja de software.

:::quiz Teste rápido: recursos técnicos e suporte
**1.** Uma empresa roda cargas de produção importantes e quer orientação de gerentes técnicos de conta (TAMs) de um pool compartilhado, pagando menos que no plano mais completo. Qual plano atende?
A) Business
B) Developer
C) Enterprise On-Ramp
D) Enterprise
Resposta: C
Explicação: "Pool de TAMs" com custo menor é o Enterprise On-Ramp. O Enterprise traz TAM designado e custa mais; Business e Developer não têm TAM.

**2.** O time de segurança percebe que instâncias EC2 de outra conta AWS estão enviando e-mails de phishing para seus clientes. A quem a empresa deve relatar o caso?
A) Equipe de Trust & Safety da AWS
B) AWS Professional Services
C) Rede de Parceiros da AWS (APN)
D) AWS Trusted Advisor
Resposta: A
Explicação: "Denunciar abuso de recursos da AWS" é papel da equipe de Trust & Safety. Professional Services e APN executam projetos; o Trusted Advisor só analisa a sua própria conta.

**3.** Uma desenvolvedora usa apenas o plano Basic. Quais recursos ela tem sem custo adicional? Escolha duas.
A) Atendimento de dúvidas de conta e cobrança
B) Suporte técnico 24x7 por telefone
C) Gerente técnico de conta designado
D) Perguntas e respostas da comunidade no AWS re:Post
E) Todas as verificações do Trusted Advisor
Resposta: A, D
Explicação: O Basic inclui atendimento de conta e cobrança, documentação e a comunidade re:Post. Telefone 24x7 e Trusted Advisor completo começam no Business; TAM só nos planos Enterprise.
:::

#### Revisão rápida do Domínio 4
- [ ] Sei escolher entre On-Demand, Reservada, Savings Plans e Spot pelo compromisso e pela tolerância a interrupção.
- [ ] Diferencio Host Dedicado (BYOL, vê o servidor), Instância Dedicada (só isola) e reserva de capacidade (garante vaga).
- [ ] Sei que a RI Convertible troca atributos e que o Organizations compartilha descontos de RI entre contas.
- [ ] Sei que entrada de dados é grátis e que saída para a internet e entre Regiões são cobradas.
- [ ] Sei separar Calculadora (antes), Budgets (alerta durante) e Cost Explorer (análise depois).
- [ ] Sei que tags de alocação precisam ser ativadas e que o CUR é o relatório mais detalhado.
- [ ] Sei o que cada plano de suporte acrescenta e quais têm TAM.
- [ ] Diferencio Trusted Advisor, Health Dashboard, Knowledge Center, re:Post, APN e Trust & Safety.

#### Cola do Domínio 4: "se o enunciado diz... pense em..."
| Se o enunciado diz | Pense em |
|---|---|
| "sem compromisso", "carga imprevisível" | **On-Demand** |
| "uso estável, 1 ou 3 anos" | **Instância Reservada** (Convertible se for trocar a família) |
| "compromisso de gasto por hora", "cobre Lambda e Fargate" | **Savings Plans** |
| "pode ser interrompida", "menor custo", "lote" | **Spot** |
| "licença por soquete ou núcleo", "BYOL" | **Host Dedicado** |
| "garantir capacidade numa AZ, sem contrato longo" | **Reserva de capacidade sob demanda** |
| "custo de dados entrando na AWS" | **Grátis** (sair e cruzar Região é que custa) |
| "estimar antes" / "avisar ao atingir X%" / "analisar o que já gastou" | **Calculadora** / **Budgets** / **Cost Explorer** |
| "relatório mais detalhado, entregue no S3" | **CUR** |
| "custo por projeto ou departamento" | **Tags de alocação de custos** (ativar no Billing) |
| "fatura única para várias contas" | **Organizations** (faturamento consolidado) |
| "TAM designado" / "24x7 para produção" | **Enterprise** / **Business** |
| "recomendações para a sua conta" / "evento da AWS que me afeta" | **Trusted Advisor** / **Health Dashboard** |
| "denunciar abuso" / "comunidade de perguntas" | **Trust & Safety** / **re:Post** |

---

---

## Cola geral: "se o enunciado diz... pense em..."
| Se o enunciado diz | Pense em |
|---|---|
| "pague pelo que usar", "despesa variável" | **OpEx**, vantagem da nuvem |
| "ficar global em minutos", "usuários em vários países" | **Regiões**, **CloudFront** |
| "alta disponibilidade" | **Várias AZs** |
| "recuperação de desastres", "soberania de dados" | **Várias Regiões** |
| "menor latência" para conteúdo | **CloudFront (CDN)** |
| "DNS", "registrar domínio" | **Route 53** |
| "sem gerenciar servidores", "executa código" | **Lambda** (ou **Fargate**) |
| "aumenta e diminui sozinho" | **Auto Scaling** |
| "distribuir tráfego" | **Elastic Load Balancing** |
| "banco relacional gerenciado" | **RDS / Aurora** |
| "NoSQL", "chave e valor" | **DynamoDB** |
| "objetos", "arquivamento" | **S3 / S3 Glacier** |
| "disco da instância" | **EBS** |
| "quem fez o quê", "auditoria" | **CloudTrail** |
| "métricas", "alarmes" | **CloudWatch** |
| "alterações de configuração" | **Config** |
| "recomendações de custo e segurança" | **Trusted Advisor** |
| "relatórios de conformidade" | **Artifact** |
| "permissões", "usuários e grupos" | **IAM** |
| "bloquear país", "camada 7" | **WAF** |
| "DDoS" | **Shield** |
| "várias contas", "fatura única" | **Organizations** |
| "limite de gastos com alerta" | **Budgets** |
| "estimar custo antes" | **Calculadora de Preços** |
| "interrompível, mais barato" | **Spot** |
| "fila" / "notificação" | **SQS** / **SNS** |

## Os pares que mais confundem
| Par | Diferença em uma frase |
|---|---|
| **CloudWatch x CloudTrail x Config** | Desempenho x **quem fez** x **como está configurado** |
| **Security Group x NACL** | Na instância, só permite x na sub-rede, permite e **nega** |
| **S3 x EBS x EFS** | Objetos x disco de **uma** instância x pasta **compartilhada** |
| **SQS x SNS x EventBridge** | **Fila** x **aviso** x **eventos** |
| **Shield x WAF** | **DDoS** x firewall de **aplicação web** |
| **Spot x Reservada x Savings Plans** | Interrompível x compromisso por instância x compromisso por **uso** |
| **Budgets x Cost Explorer x Calculadora** | **Alerta** x **passado** x **estimativa** |
| **RDS x Aurora x DynamoDB** | Relacional x relacional da AWS x **NoSQL** |
| **Região x AZ x ponto de presença** | Área x data centers nela x **cache** perto do usuário |
| **Usuário x grupo x função (IAM)** | Pessoa/app x **conjunto** x acesso **temporário** |
| **Direct Connect x VPN** | Link **dedicado** x túnel pela **internet** |

## Plano de 7 dias e dia da prova
| Dia | O que fazer |
|---|---|
| 1 | Domínio 1 + Simulado 1 (modo estudo, só o Domínio 1) |
| 2 | Domínio 2 + releia a **Aula 2** |
| 3 | Domínio 3, tarefas 3.1 a 3.4 |
| 4 | Domínio 3, tarefas 3.5 a 3.8 |
| 5 | Domínio 4 + todas as **colas** |
| 6 | **Simulado 2 em modo prova** (90 min) e revise as erradas |
| 7 | **Simulado 3 ou 4 em modo prova** e releia os pares que confundem |

**Dia da prova:**
- [ ] Responder **todas** (chute não tem penalidade).
- [ ] Ler a **pergunta final primeiro** e achar o **requisito**.
- [ ] Em "escolha duas", conferir **cada opção sozinha**.
- [ ] Em dúvida: **eliminar, escolher, marcar e seguir**. Sobrar 10 minutos para as marcadas.
- [ ] Lembrar: **infraestrutura = AWS; dados e acessos = você.**


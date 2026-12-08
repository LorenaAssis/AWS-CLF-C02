# O que é computação em nuvem e os modelos de serviço (IaaS, PaaS, SaaS)

> Domínio 1 · Tarefa 1.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 4 questões do banco com IaaS/PaaS/SaaS e em dezenas que usam a definição de nuvem
> Busca: computação em nuvem, IaaS, PaaS, SaaS, software como serviço, Elastic Beanstalk, sob demanda

## Em uma frase
Computação em nuvem é a entrega **sob demanda** de recursos de TI (servidores, armazenamento, bancos, redes) **via internet**, com pagamento pelo uso e **sem gerenciamento ativo** da infraestrutura física por parte do cliente.

## Explicando como se fosse para um amigo
Pense na energia elétrica. Você não constrói uma usina na sua casa: liga o aparelho na tomada e paga pelo que consumiu. A nuvem é isso para a TI: em vez de comprar, instalar e cuidar de servidores, você "liga" um recurso quando precisa e paga pelo tempo de uso.

Os modelos de serviço respondem a outra pergunta: **quanto do trabalho fica com você?** A analogia da pizza (a mesma que o professor usou) ajuda:
- **Em casa (on-premises):** você faz tudo, da massa ao forno.
- **IaaS:** compra massa e molho prontos, mas monta e assa.
- **PaaS:** o forno já está pronto e aceso, você só cuida do recheio.
- **SaaS:** pede a pizza pronta, só come.

## Como funciona
- **Características da nuvem (NIST, base da definição):** autosserviço sob demanda, acesso pela rede, recursos compartilhados entre clientes, elasticidade rápida e serviço medido (você paga pelo que mede).
- **IaaS (Infraestrutura como Serviço):** a AWS entrega servidores, armazenamento e rede. Você cuida do sistema operacional, dos patches, da configuração e da aplicação. Exemplos: Amazon EC2, Amazon EBS, Amazon VPC.
- **PaaS (Plataforma como Serviço):** a AWS cuida também do sistema operacional e da plataforma. Você só entrega o código ou os dados. Exemplos: AWS Elastic Beanstalk, Amazon RDS.
- **SaaS (Software como Serviço):** o software já vem pronto, você só usa. Exemplos: Amazon Connect (central de atendimento), Gmail e Outlook (fora da AWS).
- **Quanto mais para a direita (IaaS, PaaS, SaaS), menos controle e menos trabalho para você.** Mais controle, mais responsabilidade.
- O mesmo banco de dados pode ser IaaS ou PaaS: instalado por você numa EC2 é IaaS (você aplica patches do SO e do banco); no Amazon RDS é PaaS (a AWS cuida disso).

| Modelo | AWS cuida de | Você cuida de |
|---|---|---|
| On-premises | nada | tudo, do prédio à aplicação |
| IaaS | hardware, rede, virtualização | SO, patches, runtime, app, dados |
| PaaS | tudo acima + SO e plataforma | app e dados |
| SaaS | tudo | só usar e configurar o acesso |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "entrega sob demanda via internet, sem gerenciamento ativo" | definição de computação em nuvem |
| "controle sobre a infraestrutura", "escolher o SO" | IaaS (EC2) |
| "implantar aplicação sem configurar SO, servidor web ou balanceador" | PaaS (Elastic Beanstalk) |
| "e-mail e calendário totalmente gerenciados" | SaaS |
| "focar só no código" | PaaS |
| "usar o software pronto, sem se preocupar com servidor" | SaaS |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| IaaS x PaaS | IaaS: você gerencia o SO. PaaS: a AWS gerencia o SO e a plataforma. |
| PaaS x SaaS | PaaS: você traz a aplicação. SaaS: a aplicação já existe, você só usa. |
| Nuvem x virtualização | Virtualização é uma tecnologia; nuvem é o modelo de entrega com autosserviço e cobrança por uso. |
| Modelos de serviço x modelos de implantação | Serviço fala de **quem gerencia o quê** (IaaS/PaaS/SaaS). Implantação fala de **onde roda** (pública, privada, híbrida). Veja também: Modelos de implantação. |

## Preço e custo
Nuvem cobra por uso medido (por hora, por segundo, por GB, por requisição), sem investimento inicial. Quanto mais gerenciado o serviço, mais a AWS embute no preço o trabalho que você deixou de fazer. Detalhes em: CapEx x OpEx, economia de escala e TCO.

## Segurança e responsabilidade compartilhada
A divisão IaaS/PaaS/SaaS é a mesma ideia da responsabilidade compartilhada: a AWS é responsável pela segurança **da** nuvem (hardware, instalações, rede global) e o cliente pela segurança **na** nuvem. Quanto mais gerenciado o serviço, mais camadas passam para a AWS, mas **dados, identidades e permissões continuam do cliente** em qualquer modelo.

## O que o professor falou
🎓 **Aula 1:** definiu nuvem como entrega sob demanda de recursos via internet, sem gerenciamento ativo do usuário (a questão ao vivo tinha essa definição como resposta). Usou a frase "com grandes poderes, grandes responsabilidades" para IaaS e a analogia da pizza. Exemplos dele: IaaS = EC2, EBS, VPC; PaaS = RDS e Elastic Beanstalk; SaaS = Amazon Connect. Dica: IaaS aparece como "você tem controle sobre a infraestrutura". Ele também citou que o S3 é um serviço totalmente gerenciado, mas a classificação que deu foi confusa; para a prova, trate-o como serviço gerenciado de armazenamento de objetos, não como IaaS.

## Como a prova cobra
- Equipe quer implantar aplicação web rápido, sem configurar SO, servidor web ou balanceador → **PaaS** (Elastic Beanstalk). Distrator: IaaS, porque "EC2 também sobe aplicação".
- E-mail e calendário corporativos gerenciados sem se preocupar com servidor → **SaaS**.
- Empresa troca CRM local por produto de terceiros → modelo SaaS, que no tema migração se chama **Repurchase**.
- Pegadinha: confundir "banco no RDS" (PaaS) com "banco instalado na EC2" (IaaS).

## Para explicar em voz alta (30 a 60 segundos)
"Computação em nuvem é usar recursos de TI pela internet, na hora que preciso, e pagar só pelo uso, como a conta de luz. E existem três níveis de quanto eu cuido: no IaaS eu recebo a infraestrutura e cuido do sistema operacional para cima, como numa EC2. No PaaS a AWS também cuida do sistema operacional e eu só entrego a aplicação, como no Elastic Beanstalk. No SaaS eu só uso o software pronto, como uma central de atendimento. Quanto mais gerenciado, menos trabalho eu tenho, mas os dados e os acessos continuam sendo meus."

## Teste-se
**P:** Quem cuida do sistema operacional numa instância EC2? / **R:** O cliente, porque EC2 é IaaS.
**P:** Qual modelo permite focar só no código, sem gerenciar servidores? / **R:** PaaS (por exemplo, Elastic Beanstalk).
**P:** RDS é IaaS, PaaS ou SaaS? / **R:** PaaS: a AWS cuida do SO e dos patches, você configura o banco.
**P:** Qual a diferença entre modelo de serviço e modelo de implantação? / **R:** Serviço diz quem gerencia o quê (IaaS, PaaS, SaaS); implantação diz onde roda (pública, privada, híbrida).
**P:** Que característica define a nuvem na prova? / **R:** Entrega sob demanda via internet, sem gerenciamento ativo do usuário, pagando pelo uso.

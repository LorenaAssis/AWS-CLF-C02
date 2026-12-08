# Modelo de responsabilidade compartilhada (AWS Shared Responsibility Model)

> Domínio 2 · Tarefa 2.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 37 questões do banco
> Busca: responsabilidade compartilhada, shared responsibility, segurança da nuvem, segurança na nuvem

## Em uma frase
A AWS cuida da segurança **DA** nuvem (a infraestrutura); você cuida da segurança **NA** nuvem (o que você coloca e configura lá dentro).

## Explicando como se fosse para um amigo
Pense em alugar uma sala comercial num prédio. O condomínio cuida da estrutura, da portaria, do elevador, da fiação e do telhado. Você cuida da chave da sua sala, de quem entra nela e do que fica dentro das gavetas. Se alguém levar seus documentos porque você deixou a porta aberta, a culpa não é do condomínio.

Na AWS é igual. Ela garante que o datacenter é seguro, que o hardware funciona e que a rede global está de pé. Mas **quem pode acessar sua conta, quais dados você guarda e se eles estão criptografados** é decisão sua. O "modelo" é só o acordo que deixa claro o que é de quem. O combinado não sai caro.

## Como funciona
O quadro tem dois lados (o professor chama de azul e laranja):

| Lado | Quem cuida | O que entra |
|---|---|---|
| **Segurança DA nuvem** (laranja) | **AWS** | Regiões, Zonas de Disponibilidade, pontos de presença, hardware, rede global, instalações físicas, software de computação, armazenamento, banco de dados e rede (o hipervisor, por exemplo) |
| **Segurança NA nuvem** (azul) | **Cliente** | Seus dados, plataforma e aplicações, identidades e acessos (IAM, MFA), configuração de rede e firewall (security groups), criptografia dos dados, sistema operacional convidado no EC2 |

Pontos que a prova cobra:
- **A responsabilidade depende do serviço.** Quanto mais gerenciado o serviço, mais a AWS assume (veja também: Responsabilidade compartilhada na prática).
- **O dado e o acesso a ele são sempre do cliente**, em qualquer serviço.
- **Controles herdados:** vêm 100% da AWS e o cliente só "herda". Exemplo: segurança física dos datacenters.
- **Controles compartilhados:** os dois lados aplicam, cada um na sua parte. Exemplos: **gerenciamento de patches** (AWS corrige a infraestrutura, você corrige SO e aplicações), **gerenciamento de configuração** e **conscientização e treinamento** (cada um treina a própria equipe).
- **Controles específicos do cliente:** dependem de como você usa o serviço. Exemplo: zonas de segurança de uma aplicação.
- O modelo não divide "meio a meio" cada tarefa. Cada tarefa tem um dono claro, ou é um controle compartilhado nomeado.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "instalações físicas", "hardware", "infraestrutura", "hipervisor" | **AWS** |
| "datacenter", "rede global", "Zonas de Disponibilidade" | **AWS** |
| "dados", "classificar dados", "permissões", "MFA", "credenciais do IAM" | **Cliente** |
| "firewall", "security group", "regras de rede" | **Cliente** |
| "criptografia dos dados" (escolher se liga ou não) | **Cliente** |
| "patches", "treinamento", "configuração" em um mesmo item | **Controle compartilhado** |
| "segurança física" como controle que o cliente recebe pronto | **Controle herdado** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Responsabilidade compartilhada x conformidade | Conformidade é provar regras do setor (veja AWS Artifact). O modelo diz quem protege o quê |
| Controle herdado x compartilhado | Herdado: só a AWS executa. Compartilhado: os dois executam, cada um na sua parte |
| "Segurança DA nuvem" x "NA nuvem" | DA = infraestrutura (AWS). NA = o que está dentro, configuração e dados (cliente) |
| Segurança do serviço x uso do serviço | A AWS entrega o MFA como ferramenta, mas **ligar** o MFA é do cliente |

## Preço e custo
O modelo em si não tem custo. Mas, quanto mais responsabilidade você assume (por exemplo, rodar banco no EC2), mais trabalho e custo de operação você tem. Serviços gerenciados custam pelo uso e tiram trabalho de você.

## Segurança e responsabilidade compartilhada
Este é o próprio tema. Regra prática: se você **configura, liga, escolhe ou coloca** algo, é seu. Se é prédio, máquina, cabo, hipervisor ou software do próprio serviço gerenciado, é da AWS.

## O que o professor falou
🎓 **Aula 2:** "vai cair no exame de vocês, não tem para onde correr, certeza absoluta." Disse que são de 3 a 5 questões e que **só o quadro basta**. Regra de ouro dele: **AWS = segurança DA nuvem, cliente = segurança NA nuvem**. Macete: a palavra **"infraestrutura"** quase sempre aponta para a AWS. Método de resposta: (1) leia **de quem** a pergunta pede, (2) volte ao quadro. Questões que ele resolveu: implementar MFA para usuários do IAM é do cliente; proteger a infraestrutura do S3 é da AWS; "proteger o acesso às instalações físicas" e "manutenção e patches da infraestrutura" são da AWS (questão de escolher duas: exigem as duas). Ele também falou do tema na Aula 1 ao ligar IaaS a "grandes poderes, grandes responsabilidades".

## Como a prova cobra
- "Qual tarefa é da AWS?" → **segurança física das instalações** ou **hardware e infraestrutura**. Distratores: IAM, dados e security groups (todos do cliente).
- "Quem aplica patches no SO convidado do EC2?" → **o cliente**. Pegadinha: "a AWS e o cliente, igualmente".
- "AWS treina seus funcionários e o cliente treina os dele" → **controle compartilhado** (não herdado).
- "Exemplo de controle herdado" → **segurança física dos datacenters**. Distrator: criptografia dos dados, que é do cliente.
- ⚠️ Pegadinha: "o cliente **sempre** gerencia" → **os dados do cliente**. Desconfie de "a AWS é totalmente responsável" ou "o cliente cuida de toda a segurança".

## Para explicar em voz alta (30 a 60 segundos)
"A AWS e eu dividimos a segurança. Ela cuida da nuvem em si: prédios, máquinas, rede, tudo que é físico e a base dos serviços. Eu cuido do que coloco dentro: meus dados, quem acessa, as senhas, o firewall e a criptografia. É como alugar uma sala: o condomínio cuida do prédio, eu tranco a minha porta. E quanto mais gerenciado o serviço, mais a AWS assume, mas o dado e o acesso continuam sempre sendo meus."

## Teste-se
**P:** Quem cuida da segurança física dos datacenters?
**R:** A AWS. É controle herdado pelo cliente.

**P:** Segurança DA nuvem ou NA nuvem: configurar o IAM?
**R:** NA nuvem, do cliente.

**P:** Patches são de quem?
**R:** Controle compartilhado: a AWS corrige a infraestrutura, o cliente corrige SO convidado e aplicações.

**P:** O que o cliente sempre é responsável por, em qualquer serviço?
**R:** Os próprios dados e o acesso a eles.

**P:** "Treinamento de funcionários" é herdado ou compartilhado?
**R:** Compartilhado: cada lado treina a própria equipe.

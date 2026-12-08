# Amazon Machine Image (AMI)

> Domínio 3 · Tarefa 3.3 · Prioridade: ⭐⭐ (cai bastante) · Aparece em ~6 questões do banco (a busca por "AMI" traz ruído de outras palavras)
> Busca: AMI, Amazon Machine Image, Imagem de máquina Amazon, EC2 Image Builder, imagem personalizada

## Em uma frase
A AMI é o **molde** de uma instância EC2: guarda o sistema operacional, os programas e as configurações, para criar quantas instâncias iguais você quiser.

## Explicando como se fosse para um amigo
É como o **"arquivo de instalação com tudo já configurado"** de um computador. Imagine que você montou um PC perfeito: Windows, programas, configurações. Em vez de refazer tudo em cada máquina nova, você tira uma **cópia-modelo** e clona. A AMI é essa cópia-modelo.

O problema que resolve: instalar e configurar servidor por servidor é lento e cada um sai diferente. Com uma AMI, uma instância nova já nasce pronta e idêntica às outras, em segundos ou poucos minutos. É a base para o Auto Scaling criar máquinas iguais sem ninguém intervir.

## Como funciona
- Uma AMI contém: **volume(s) raiz** com SO e software, **permissões de uso** (quem pode lançar) e o **mapeamento de volumes** (discos que a instância terá).
- Tipos de origem:
  - **AMIs da AWS** (por exemplo Amazon Linux, Windows Server).
  - **AWS Marketplace**: AMIs de terceiros, com software já instalado (às vezes pago).
  - **AMIs da comunidade** e **AMIs próprias**, criadas por você.
- **Criar a sua**: configure uma instância do jeito que quer e gere uma AMI a partir dela. Essa é a chamada **golden image** (imagem de ouro).
- A AMI é **regional**: pertence a uma Região. Para usar em outra, **copie** a AMI para lá. Dá para **compartilhar** com outras contas.
- Uma AMI lança muitas instâncias. Uma instância vem de uma AMI. Para guardar o estado de um disco, existe o **snapshot** do EBS (a AMI usa snapshots por baixo).
- **EC2 Image Builder**: serviço que **automatiza a criação, o teste e a manutenção** de imagens (AMIs) personalizadas.
- Usos comuns: padronizar servidores, acelerar o Auto Scaling, recuperar ambientes, migrar para outra Região.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "molde", "template de servidor", "imagem do servidor", "clonar instância" | AMI |
| "instância pré-configurada com o software instalado" | AMI (ou Marketplace) |
| "criar, testar e gerenciar imagens personalizadas de forma automatizada" | EC2 Image Builder |
| "software de terceiros já instalado, pronto para lançar" | AMI do AWS Marketplace |
| "usar a mesma imagem em outra Região" | Copiar a AMI |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| AMI x CloudFormation | AMI é a imagem de **um servidor**. CloudFormation cria um **ambiente inteiro** |
| AMI x snapshot do EBS | Snapshot é a cópia de **um volume**. AMI é a imagem de **instância** (usa snapshots) |
| AMI x EC2 Image Builder | AMI é o **produto** (a imagem). Image Builder é a **ferramenta que automatiza** criar imagens |
| AMI x user data | AMI: tudo já pronto na imagem. User data: script que **configura na hora** de iniciar |
| AMI x tipo de instância | AMI: **o que roda** (software). Tipo de instância: **o tamanho** do hardware |

## Preço e custo
**Criar uma AMI não tem taxa própria**: você paga pelo **armazenamento dos snapshots** que ficam por trás dela. Usar AMIs da AWS costuma ser gratuito (paga-se a instância). AMIs do Marketplace podem ter **taxa de software** além da instância. EC2 Image Builder: sem custo pelo serviço, paga-se pelos recursos usados `(conferir: não achei confirmação na doc oficial)`.

## Segurança e responsabilidade compartilhada
O cliente escolhe a AMI e é responsável por **mantê-la atualizada** (patches do SO dentro da imagem). Use AMIs de fontes confiáveis; uma imagem de origem duvidosa pode vir com software malicioso. Para imagens compartilhadas, cuide de quem pode lançá-las e **não deixe segredos** (senhas, chaves) gravados dentro.

## O que o professor falou
Não foi citado nas aulas 1, 2 e 4.

## Como a prova cobra
- Serviço totalmente gerenciado que ajuda a **criar, testar e gerenciar imagens personalizadas** do EC2 → **EC2 Image Builder** (distrator: a própria AMI, e Launch Wizard).
- "Modelos reutilizáveis para implantar vários recursos" → **CloudFormation**, e a AMI aparece como distrator (⚠️).
- Quais serviços deixam **o cliente sem gerenciar o provisionamento** de servidores? → Lambda e Beanstalk; "AMI personalizada" é só uma imagem, não é a resposta.
- Pegadinha: ⚠️ confundir **AMI** (software da instância) com **tipo de instância** (hardware).

## Para explicar em voz alta (30 a 60 segundos)
"A AMI é o molde de um servidor EC2: sistema operacional, programas e configurações já prontos. Quando eu lanço uma instância, escolho uma AMI, e posso criar quantas quiser a partir dela, todas iguais. Posso usar uma da AWS, do Marketplace ou criar a minha a partir de uma instância que configurei. Ela é regional, então para usar em outra Região eu copio. Se eu quiser automatizar a criação dessas imagens, uso o EC2 Image Builder."

## Teste-se
**P:** O que uma AMI contém?
**R:** Sistema operacional, software, configurações do volume raiz e permissões de lançamento.

**P:** Uma AMI funciona em qualquer Região?
**R:** Não, é regional. Precisa ser copiada para outra Região.

**P:** Qual serviço automatiza criar, testar e manter AMIs?
**R:** EC2 Image Builder.

**P:** De onde podem vir AMIs?
**R:** Da AWS, do AWS Marketplace, da comunidade ou criadas por você.

**P:** AMI e CloudFormation são a mesma coisa?
**R:** Não. A AMI é a imagem de um servidor; o CloudFormation cria um ambiente completo a partir de um template.

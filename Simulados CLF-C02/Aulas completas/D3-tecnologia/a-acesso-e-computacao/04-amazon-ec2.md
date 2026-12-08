# Amazon EC2 (Elastic Compute Cloud): componentes e ciclo de vida da instância

> Domínio 3 · Tarefa 3.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 197 questões do banco que citam EC2 (a maioria como contexto ou alternativa)
> Busca: EC2, instância, Elastic Compute Cloud, par de chaves, key pair, security group, grupo de segurança, user data, AMI, EBS

## Em uma frase
O Amazon EC2 aluga **servidores virtuais** (instâncias) na nuvem, com controle total sobre o sistema operacional e o software, e você paga só pelo tempo em que usa.

## Explicando como se fosse para um amigo
EC2 é como **alugar um carro**. Você escolhe o modelo (tipo de instância), o carro já vem com um "kit" de fábrica (a AMI: sistema operacional e programas), você recebe a chave (par de chaves), define quem pode entrar (security group), e dirige para onde quiser. A locadora cuida da oficina e do pátio (hardware e data center), mas **abastecer, fazer revisão e escolher o trajeto é com você** (atualizar o sistema, instalar aplicações, configurar).

O problema que resolve: em vez de comprar um servidor de R$ 30 mil e esperar semanas, você sobe uma máquina em poucos minutos, usa o tempo que precisar e desliga.

## Como funciona
**Componentes de uma instância:**
- **AMI** (Amazon Machine Image): o molde com sistema operacional (Linux, Windows e outros) e software. Veja 06-ami.
- **Tipo de instância**: define CPU, memória, rede e armazenamento. Nome como `m5.large`: letra = **família**, número = **geração**, depois do ponto = **tamanho** (nano, micro, small, medium, large, xlarge...). Veja 05-familias-de-instancias-ec2.
- **Par de chaves (key pair)**: chave pública fica na instância, **chave privada (.pem)** fica com você. Serve para entrar por **SSH** (Linux) ou descobrir a senha do **RDP** (Windows). Não confunda com chave de acesso da CLI.
- **Security group** (grupo de segurança): firewall virtual **da instância**. Só tem regras de **permitir**; por padrão, **nada entra** e **tudo sai**. É **stateful** (a resposta de uma conexão permitida volta sozinha). Veja também: a VPC e as redes, em outra aula.
- **User data**: script que roda **na primeira inicialização** (instalar servidor web, baixar arquivos). É a forma de "automatizar o primeiro boot".
- **Armazenamento**: volumes **EBS** (persistentes, tipo disco) ou **instance store** (temporário). Veja 07-armazenamento-e-rede-ec2.
- **IAM role** (via instance profile): dá à instância permissão para chamar outros serviços **sem gravar chaves** no servidor.

**Ciclo de vida (estados):**
| Estado | O que significa | Cobrança |
|---|---|---|
| pending | iniciando | não |
| running | em execução | **sim** (instância) |
| stopping / stopped | **parada**; dados do EBS permanecem | **não cobra a instância**, mas cobra o EBS |
| hibernate | grava a memória (RAM) no disco e retoma depois do mesmo ponto | EBS |
| shutting-down / terminated | **encerrada**; some para sempre | para tudo (volume raiz é apagado por padrão) |
| reboot | reinicia, mantém tudo | continua |

- Parar e iniciar pode trocar o host físico e o **IP público** (use Elastic IP para fixar).
- Instâncias ficam em **uma AZ** de uma Região; para alta disponibilidade, use várias AZs.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "servidor virtual", "máquina virtual" | EC2 |
| "controle total do sistema operacional", "patches do SO convidado" | EC2 (cliente cuida) |
| "instalar software próprio", "licença própria" | EC2 |
| "processamento de 5 horas, uma vez por semana" | EC2 (passa de 15 min, não é Lambda) |
| "script na inicialização" | User data |
| "entrar por SSH" | Par de chaves |
| "firewall da instância", "porta 22 ou 80" | Security group |
| "disco que persiste ao parar" | EBS |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| EC2 x Lambda | EC2: **você** gerencia o servidor. Lambda: sem servidor, execução curta por evento |
| EC2 x Elastic Beanstalk | Beanstalk usa EC2 por baixo, mas a AWS monta e gerencia por você |
| EC2 x Lightsail | Lightsail: servidor simples com preço fixo mensal. EC2: flexível e completo |
| Parar x encerrar (terminate) | Parar mantém o EBS e pode religar. Encerrar apaga a instância |
| Security group x NACL | Security group é da **instância** (stateful). NACL é da **sub-rede** (stateless) |
| Par de chaves x chave de acesso | Par de chaves: **entrar na instância**. Chave de acesso: CLI/API |

## Preço e custo
Cobrança por instância em execução. Linux: **por segundo, com mínimo de 60 segundos**. Na aula, o professor mostrou o Windows por hora; hoje a documentação cobra por segundo também no Windows, incluindo RHEL e Ubuntu Pro, com exceção do SUSE Linux Enterprise Server, cobrado por hora cheia. Siga o que o enunciado disser. Instância **parada** não cobra computação, mas EBS e Elastic IP continuam cobrando. Modelos de compra: veja 08-modelos-de-compra-ec2 e o Domínio 4.

## Segurança e responsabilidade compartilhada
EC2 é **IaaS**. **AWS**: hardware, data center, rede e **hipervisor**. **Cliente**: sistema operacional convidado e **patches**, aplicações, security groups, par de chaves, IAM, dados e criptografia. Isso cai muito: "patch do SO da instância" é do **cliente**.

## O que o professor falou
🎓 **Aula 1:** "carro-chefe da AWS", é **IaaS**. Citou EBS, balanceador e Auto Scaling junto. Macetes: `t2.2xlarge` (família, geração, tamanho); famílias por função, não por letra; Linux por segundo (mínimo 60 s) e Windows por hora **na explicação dele**. 🎓 **Aula 2:** CloudWatch mede a CPU do EC2; CloudTrail mostra quem excluiu uma instância; Config registra mudanças de tipo e portas. 🎓 **Aula 4:** modelos de compra comparados com o On-Demand.

## Como a prova cobra
- Quem aplica patches no SO convidado do EC2? → **o cliente** (AWS cuida do hardware e da virtualização).
- Manter **controle total do gerenciamento de patches** do SO → **EC2** (distratores: RDS, DynamoDB, Lambda).
- Dados que **sobrevivem à parada** → **EBS**; cache temporário que pode se perder → **instance store**.
- App no EC2 precisa acessar o S3 **sem chaves no código** → **role do IAM** na instância.
- Pegadinha: ⚠️ "carga de 5 horas por semana" parece Lambda, mas passa do limite de 15 minutos: é **EC2**.

## Para explicar em voz alta (30 a 60 segundos)
"EC2 é alugar servidores virtuais na AWS. Eu escolho a imagem, o tipo de instância, o par de chaves para entrar, o security group como firewall e, se quiser, um script de user data para configurar no primeiro boot. Eu pago só enquanto está rodando. Se eu parar, mantenho os discos EBS; se eu encerrar, a máquina some. A AWS cuida do hardware, e eu cuido do sistema operacional, dos patches e da aplicação, porque no EC2 eu tenho o controle total."

## Teste-se
**P:** O que significa `m5.large`?
**R:** Família M (uso geral), geração 5, tamanho large.

**P:** Quem aplica patches no sistema operacional de uma instância EC2?
**R:** O cliente.

**P:** Para que serve o user data?
**R:** Para rodar um script na primeira inicialização da instância.

**P:** Diferença entre parar e encerrar uma instância?
**R:** Parar mantém os volumes EBS e permite religar; encerrar apaga a instância (e, por padrão, o volume raiz).

**P:** O security group tem regras de negar?
**R:** Não, só de permitir. O que não é permitido fica bloqueado.

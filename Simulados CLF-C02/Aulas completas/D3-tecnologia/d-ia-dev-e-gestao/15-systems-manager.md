# AWS Systems Manager (Patch Manager, Session Manager, Parameter Store, Run Command)

> Domínio 3 · Tarefa 3.1 e Apêndice A (gerenciamento e governança) · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 18 questões do banco (em muitas é só distrator)
> Busca: Systems Manager, SSM, Patch Manager, Session Manager, Parameter Store, Run Command

## Em uma frase
O AWS Systems Manager é o **painel de operações** para ver e administrar em escala seus servidores e recursos (EC2 e on-premises), com recursos como Patch Manager, Session Manager, Run Command e Parameter Store.

## Explicando como se fosse para um amigo
Imagine que você é a **zeladora de um prédio com 500 apartamentos**. Em vez de bater de porta em porta, você tem um **painel central**: troca a lâmpada de todos de uma vez (Run Command), faz a manutenção programada em todos (Patch Manager), entra num apartamento pelo interfone sem precisar de chave (Session Manager) e guarda as combinações e configurações num cofre organizado (Parameter Store).

Problema que resolve: administrar muitos servidores manualmente, abrindo portas e fazendo login um a um, é lento e inseguro.

## Como funciona
- **Agente SSM:** instalado nas instâncias (já vem em várias imagens). Elas aparecem como "instâncias gerenciadas". Funciona também em servidores **on-premises**.
- **Patch Manager:** automatiza a **aplicação de patches** (atualizações de sistema operacional e software) em janelas programadas.
- **Session Manager:** acesso por **shell/terminal** à instância pelo Console ou CLI **sem abrir porta 22 (SSH) nem usar bastion host**, com registro de sessão e controle por IAM.
- **Run Command:** executa **comandos** em muitas instâncias **ao mesmo tempo**, sem login em cada uma.
- **Parameter Store:** guarda **configurações e valores** de aplicação de forma **hierárquica**, inclusive **segredos criptografados** (SecureString).
- **Outros recursos** (só reconhecer): Automation (rotinas automatizadas), Inventory (inventário de software), State Manager (manter configuração desejada), OpsCenter.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "aplicar patches nas instâncias EC2 de forma automatizada" | Patch Manager |
| "acessar a instância sem SSH, sem abrir porta" | Session Manager |
| "executar um comando em várias instâncias ao mesmo tempo" | Run Command |
| "armazenar dados de configuração e valores de aplicativos de forma hierárquica" | Parameter Store |
| "gerenciar servidores em escala, na nuvem e on-premises" | Systems Manager |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Parameter Store x Secrets Manager | Secrets Manager: **rotação automática** de segredos (ex.: senha do banco). Parameter Store: parâmetros e configurações, mais simples. |
| Systems Manager x CloudFormation | CloudFormation **cria** infraestrutura por modelo. Systems Manager **opera** o que já existe. |
| Systems Manager x Service Catalog | Service Catalog **publica produtos** aprovados. SSM administra servidores. |
| Systems Manager x Config | Config avalia **configurações** de recursos ao longo do tempo. SSM age (patch, comando). |
| Session Manager x EC2 Instance Connect | Session Manager não exige porta aberta; é por IAM e agente. |

## Preço e custo
A maioria dos recursos principais (Run Command, Session Manager, Patch Manager) **não tem cobrança adicional** para EC2; pode haver custo em recursos avançados e em servidores on-premises, onde a cobrança é por uso (por invocação do Run Command e por sessão do Session Manager). Parameter Store tem camada **padrão gratuita** e **avançada paga**. Você paga os recursos que o SSM usa (S3 para logs, por exemplo).

## Segurança e responsabilidade compartilhada
- No **modelo de responsabilidade compartilhada**, aplicar **patches no SO de uma instância EC2 é do cliente**. O Patch Manager é a **ferramenta** que ajuda você a cumprir essa parte. No RDS (gerenciado), o patch do SO é da AWS.
- Você cuida do **IAM** (quem pode abrir sessão ou rodar comando) e da proteção dos parâmetros.

## Como a prova cobra
- "Qual recurso do Systems Manager armazena dados de configuração e valores de aplicativos de forma hierárquica, inclusive segredos criptografados?" → **Parameter Store**. Session Manager (acesso), Run Command (comandos) e Patch Manager (patches) são os distratores.
- "Quem aplica patches no SO do RDS?" → **AWS**. ⚠️ Mesma pergunta com EC2 muda para o cliente.
- "Rotação automática de credenciais do banco com menor sobrecarga" → **Secrets Manager**, não Parameter Store.
- "Gerenciar serviços de TI e governar IaC" → Service Catalog (veja tópico 16), SSM é distrator.

## Para explicar em voz alta (30 a 60 segundos)
"O Systems Manager é o painel de operações dos meus servidores, na nuvem e on-premises. Com o Patch Manager eu atualizo todos de uma vez. Com o Run Command eu rodo um comando em vários ao mesmo tempo. Com o Session Manager eu entro na máquina sem abrir porta SSH. E o Parameter Store guarda configurações e segredos de forma organizada. Para rotação automática de senha, aí sim, Secrets Manager."

## Teste-se
**P:** Qual recurso aplica patches em muitas instâncias?
**R:** Patch Manager, do Systems Manager.

**P:** Como acessar uma instância sem abrir a porta SSH?
**R:** Pelo Session Manager.

**P:** Onde guardar configurações hierárquicas e segredos criptografados?
**R:** Parameter Store.

**P:** Parameter Store ou Secrets Manager para rotação automática de senha?
**R:** Secrets Manager.

**P:** Quem aplica patches do SO de uma instância EC2?
**R:** O cliente (o Patch Manager ajuda a automatizar).

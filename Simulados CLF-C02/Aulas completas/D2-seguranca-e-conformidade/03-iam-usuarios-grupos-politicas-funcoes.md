# IAM: usuários, grupos, políticas e funções (AWS Identity and Access Management)

> Domínio 2 · Tarefa 2.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 50 questões do banco
> Busca: IAM, usuário do IAM, grupo do IAM, função do IAM, perfil do IAM, role, identidade e acesso

## Em uma frase
O AWS Identity and Access Management (IAM) é o serviço, gratuito, onde você define **quem** pode entrar na conta e **o que** cada um pode fazer.

## Explicando como se fosse para um amigo
Pense num prédio comercial. O IAM é a administração que emite os **crachás** e decide em quais portas cada crachá abre. O **usuário** é a pessoa com crachá fixo no nome dela. O **grupo** é o departamento (todo mundo do Financeiro abre as mesmas portas). A **função (role)** é o crachá de visitante: alguém (ou algum serviço) o veste por algumas horas e devolve. A **política** é a lista de portas que o crachá abre.

O problema que ele resolve: sem IAM, todo mundo usaria o mesmo login com poder total, e um erro ou roubo de senha derrubaria tudo.

## Como funciona
| Recurso | O que é | Pontos de prova |
|---|---|---|
| **Usuário IAM** | Uma **pessoa ou aplicação** com identidade própria | Tem **credenciais permanentes** (senha, chaves de acesso). Recebe permissões por políticas |
| **Grupo IAM** | **Conjunto de usuários** | Dá as mesmas permissões a vários usuários de uma vez. O usuário pode estar em vários grupos. **Grupo não contém outro grupo** e **não é uma identidade** que faz login |
| **Função IAM (role)** | Identidade com permissões **assumida temporariamente** | **Sem credenciais permanentes**. Pode ser assumida por usuário, serviço AWS (EC2, Lambda), aplicação ou outra conta. Também aparece como "perfil" na tradução |
| **Política IAM** | Documento **JSON** que lista permissões Allow ou Deny | Anexada a usuário, grupo ou função. Veja também: Políticas do IAM |

Outras características:
- O IAM é **gratuito** e **global** (não escolhe região).
- Tudo começa **sem permissão**: o padrão é negar. Você libera o que é preciso.
- **Autenticação** é "quem é você?" (senha, MFA). **Autorização** é "o que você pode fazer?" (políticas).
- **Acesso ao console** usa usuário e senha. **Acesso programático** (CLI, SDK) usa chaves de acesso. Veja também: Usuário root, MFA e chaves de acesso.
- Melhor prática para equipes: crie **grupos com políticas** e coloque os usuários neles, em vez de anexar política usuário por usuário.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "credencial permanente", "pessoa ou aplicação", "identidade" | **Usuário IAM** |
| "vários usuários com as mesmas permissões", "organizar" | **Grupo IAM** |
| "acesso temporário", "sem chave fixa", "EC2 acessa S3", "outra conta" | **Função (role) IAM** |
| "documento JSON", "Allow/Deny" | **Política IAM** |
| "quem pode fazer o quê" | **IAM** |
| "gerenciar acesso dos funcionários a várias contas" | **IAM Identity Center** (veja tópico 07) |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Usuário x função | Usuário: credencial permanente. Função: temporária, assumida |
| Grupo x função | Grupo agrupa usuários. Função é assumida por quem precisa de acesso temporário. Grupo não se "assume" |
| Autenticação x autorização | Autenticação prova quem você é (MFA). Autorização libera ações (política) |
| IAM x Cognito | IAM: funcionários e serviços da AWS. Cognito: clientes do seu aplicativo |
| IAM x IAM Identity Center | IAM: usuários dentro de uma conta. Identity Center: login único em várias contas |

## Preço e custo
O IAM não tem custo. Você paga só pelos recursos que os usuários e as funções usam.

## Segurança e responsabilidade compartilhada
A AWS entrega o serviço IAM funcionando. **Tudo que você configura nele é do cliente**: criar usuários, ligar MFA, escrever políticas, rotacionar chaves, revisar permissões. Mexer no IAM é sempre responsabilidade do cliente na prova.

## O que o professor falou
🎓 **Aula 2:** IAM é "onde definimos quem tem acesso a quê", **gratuito** e de responsabilidade enorme: "sempre tem hacker esperando um mínimo de deslize." Ele destacou três recursos com uma palavra-chave para cada: **usuário = identidade** (credencial permanente), **grupo = organização** (grupos **não** ficam dentro de outros grupos; o usuário pode estar em vários), **função = acesso temporário**. Exemplo: grupos "Infra" e "Dev" com vários usuários. Na **Aula 1** disse que o IAM "cai com toda certeza".

## Como a prova cobra
- "Dezenas de desenvolvedores precisam das mesmas permissões, qual a melhor forma?" → **criar um grupo IAM com a política e adicionar os usuários**. Distrator: anexar política usuário por usuário.
- "Aplicação no EC2 precisa acessar o S3 sem chaves no código" → **perfil (role) do IAM associado à instância**. Distrator: criar usuário IAM e gravar a chave na instância.
- "Usuários de uma conta precisam de acesso a outra conta" → **função (role) do IAM**.
- "Quando criar um usuário IAM em vez de função?" → **quando a empresa cria credenciais para indivíduos**. Função serve para aplicativos no EC2 ou acesso temporário.
- ⚠️ Pegadinha: "grupo" como resposta de acesso temporário. Grupo organiza usuários, não dá credencial temporária.

## Para explicar em voz alta (30 a 60 segundos)
"O IAM é o controle de quem entra na minha conta e o que pode fazer. O usuário é a pessoa com login próprio e credencial permanente. O grupo junta vários usuários para dar a mesma permissão de uma vez. A função é um acesso temporário que um serviço ou uma pessoa assume, sem chave fixa. E a política é o documento JSON que diz o que pode ou não. É gratuito, e a regra é dar só o que a pessoa precisa."

## Teste-se
**P:** Qual recurso do IAM entrega credencial temporária?
**R:** A função (role).

**P:** Um grupo pode conter outro grupo?
**R:** Não, grupos não se aninham.

**P:** O IAM tem custo?
**R:** Não, é gratuito.

**P:** Como dar a mesma permissão a 30 desenvolvedores?
**R:** Grupo IAM com a política e os usuários dentro dele.

**P:** O IAM é regional ou global?
**R:** Global.

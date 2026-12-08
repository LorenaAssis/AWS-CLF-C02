# AWS STS e credenciais temporárias; função do IAM para EC2 e aplicações

> Domínio 2 · Tarefa 2.3 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 4 questões do banco
> Busca: AWS STS, Security Token Service, serviço de token de segurança, credenciais temporárias, perfil de instância, função do IAM

## Em uma frase
O AWS Security Token Service (AWS STS) entrega **credenciais temporárias de curta duração** para quem assume uma função do IAM, e é por isso que aplicativos no EC2 acessam outros serviços **sem chaves fixas**.

## Explicando como se fosse para um amigo
Pense em um **crachá de visitante** com validade de algumas horas, emitido na recepção. Ninguém precisa copiar a chave definitiva da empresa. Passou o prazo, o crachá para de funcionar sozinho, e não há o que devolver. O STS é essa recepção, que emite o crachá temporário depois de verificar quem você é e qual função pode vestir.

O problema que resolve: chaves permanentes escapam (vão para o GitHub, para o código) e ficam valendo para sempre. Credencial temporária limita o estrago no tempo.

## Como funciona
- Você **assume uma função (role)** e o STS devolve **chave de acesso + chave secreta + token de sessão**, com **validade limitada**.
- **Quem pode assumir:** usuário IAM, serviço da AWS (EC2, Lambda), usuário de **outra conta** ou de um **provedor de identidade** (federação).
- **Função para EC2:** você anexa a função à instância via **perfil de instância (instance profile)**. O código dentro da instância recebe credenciais temporárias automaticamente e **renovadas** pela AWS. Nada de chave no disco.
- **Acesso entre contas:** a conta A cria uma função que confia na conta B. Usuários da B assumem a função e agem temporariamente na A.
- O STS é a **base** de funções, federação e do IAM Identity Center, mas você raramente o "vê". Está nos bastidores.
- As permissões de uma sessão temporária vêm das **políticas da função** (menor privilégio).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "credenciais temporárias e com privilégios limitados" | **AWS STS** |
| "aplicação no EC2 acessa S3 sem armazenar chaves" | **Função IAM (perfil de instância)** |
| "acesso temporário a recursos de outra conta" | **Função IAM entre contas** (STS) |
| "usuários externos com login do provedor de identidade" | **Federação** (veja tópico 07) |
| "nunca embutir chave no código" | **Função IAM** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| STS x IAM Identity Center | STS emite as credenciais temporárias. Identity Center é o portal de login único em várias contas, que usa isso por baixo |
| Função IAM x usuário IAM | Função: temporária. Usuário: permanente |
| STS x Secrets Manager | STS emite credencial de acesso à AWS. Secrets Manager guarda segredos (senha de banco) e rotaciona |
| STS x KMS | KMS gerencia chaves de criptografia, não de acesso |
| Perfil de instância x par de chaves do EC2 | Perfil de instância: permissões AWS ao app. Par de chaves: entrar via SSH |

## Preço e custo
O AWS STS é **gratuito**. As funções do IAM também não têm custo.

## Segurança e responsabilidade compartilhada
A AWS emite e renova as credenciais temporárias. O **cliente** decide quem pode assumir a função e o que ela pode fazer, e deve preferir funções a chaves de acesso permanentes.

## O que o professor falou
🎓 **Aula 2:** não tratou o STS pelo nome. Falou da **função (role)** como "acesso temporário", sem credenciais permanentes, que pode ser assumida por usuário, serviço da AWS ou aplicação. Isso é o que o STS entrega nos bastidores.

## Como a prova cobra
- "Aplicativo precisa de credenciais temporárias e com privilégios limitados para outros serviços" → **AWS STS**. Distratores: API Gateway, usuários IAM, perfis de instância (aparece como alternativa errada nessa versão da questão).
- "Desenvolvedor quer que usuários acessem serviços com credenciais temporárias" → **AWS STS**. Distratores: grupos IAM, políticas, IAM Identity Center.
- "App no EC2 acessa o S3 sem chaves no código" → **função IAM associada à instância**.
- ⚠️ Pegadinha: confundir com IAM Identity Center. Se o enunciado fala "gerenciar acesso de funcionários a várias contas", é Identity Center; se fala "credenciais temporárias", é STS.

## Para explicar em voz alta (30 a 60 segundos)
"Em vez de dar uma chave permanente para o aplicativo, eu dou uma função do IAM. Quem assume essa função pede ao STS uma credencial temporária, que expira sozinha. No EC2, a função fica presa à instância e o aplicativo recebe credenciais renovadas automaticamente, sem chave no código. Se vazar, o prazo curto limita o estrago."

## Teste-se
**P:** Qual serviço emite credenciais temporárias?
**R:** AWS STS.

**P:** Como um app no EC2 lê o S3 sem chave no código?
**R:** Com uma função do IAM associada à instância (perfil de instância).

**P:** O STS tem custo?
**R:** Não.

**P:** Como usuários de outra conta acessam seus recursos de forma temporária?
**R:** Assumindo uma função IAM entre contas.

**P:** STS ou Identity Center para acesso único a várias contas?
**R:** IAM Identity Center.

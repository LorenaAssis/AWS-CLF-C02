# AWS CloudHSM

> Domínio 2 · Tarefa 2.4 · Prioridade: ⭐ (eventual) · Aparece em 4 questões do banco
> Busca: AWS CloudHSM, HSM, módulo de segurança de hardware, chaves dedicadas

## Em uma frase
O AWS CloudHSM dá a você um **módulo de segurança de hardware (HSM) dedicado**, na nuvem, onde **só você** controla as chaves de criptografia.

## Explicando como se fosse para um amigo
O KMS é um **cofre de banco compartilhado**: muito seguro, mas a estrutura é do banco, com muitos clientes. O CloudHSM é **alugar um cofre só seu**, numa sala trancada, onde nem o dono do banco tem a chave. Serve para quem tem exigência legal ou contratual de "eu preciso ter o controle exclusivo".

## Como funciona
- **HSM** é um **dispositivo físico** de hardware que gera, guarda e usa chaves criptográficas com alta proteção contra violação.
- No CloudHSM, o HSM é **dedicado a um único cliente** (instância isolada, de um só inquilino), dentro da **sua VPC**.
- **Você** gera e gerencia as chaves e controla quem as usa. A AWS **não tem acesso** às suas chaves (cuida do hardware, da rede e da disponibilidade).
- Atende exigências de **conformidade** que pedem HSMs validados (FIPS 140-2 Nível 3; os HSMs mais novos hsm2m.medium são FIPS 140-3 Nível 3).
- Bom para: assinatura digital, **PKI** própria, descarregar criptografia de aplicações, uso de chaves em padrões específicos.
- Para **alta disponibilidade**, usa-se **cluster** de HSMs em mais de uma AZ.
- Exige mais trabalho operacional do que o KMS.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "HSM dedicado", "módulo de segurança de hardware" | **CloudHSM** |
| "controle exclusivo das chaves" | **CloudHSM** |
| "conformidade exige hardware dedicado e validado" | **CloudHSM** |
| "gerar e armazenar chaves criptográficas com hardware" | **CloudHSM** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| CloudHSM x KMS | KMS: gerenciado e compartilhado, mais simples. CloudHSM: hardware **dedicado**, controle exclusivo |
| CloudHSM x Secrets Manager | Secrets Manager guarda senhas e rotaciona |
| CloudHSM x ACM | ACM gerencia certificados TLS |
| CloudHSM x Cognito, Shield | Distratores sem relação (aparecem nas alternativas) |

## Preço e custo
Cobra **por hora de cada HSM** em operação (os valores exatos não caem na prova). É mais caro e mais trabalhoso que o KMS, por isso só é a escolha quando há exigência de controle exclusivo.

## Segurança e responsabilidade compartilhada
A AWS cuida do **hardware do HSM**, da rede e da disponibilidade. O **cliente** gera, gerencia e protege as chaves e as credenciais do HSM. Se o cliente perder as credenciais, a AWS não recupera as chaves.

## O que o professor falou
O professor não tratou o CloudHSM nas Aulas 1, 2 e 4.

## Como a prova cobra
- "HSMs dedicados, sob controle exclusivo dela, para gerar e armazenar chaves criptográficas" → **CloudHSM**. Distratores: Secrets Manager, Certificate Manager, WAF.
- Aparece como distrator em "cadastro e login para app móvel" (resposta: Cognito).
- Regra para decidir: sem "dedicado" ou "controle exclusivo", a resposta é **KMS**.
- ⚠️ Pegadinha: escolher KMS quando o enunciado diz explicitamente **hardware dedicado**.

## Para explicar em voz alta (30 a 60 segundos)
"O CloudHSM é um módulo de hardware dedicado só para mim, onde eu guardo e uso as chaves de criptografia e ninguém mais, nem a AWS, tem acesso. É o oposto do KMS, que é um serviço gerenciado e compartilhado. Uso quando uma regra exige controle exclusivo das chaves. Se o enunciado diz 'HSM dedicado', é CloudHSM."

## Teste-se
**P:** O que é um HSM?
**R:** Módulo de segurança de hardware que gera e guarda chaves criptográficas.

**P:** CloudHSM ou KMS para controle exclusivo das chaves?
**R:** CloudHSM.

**P:** A AWS tem acesso às chaves do CloudHSM?
**R:** Não.

**P:** Como se cobra o CloudHSM?
**R:** Por hora de cada HSM.

**P:** Qual é mais simples de operar?
**R:** KMS.

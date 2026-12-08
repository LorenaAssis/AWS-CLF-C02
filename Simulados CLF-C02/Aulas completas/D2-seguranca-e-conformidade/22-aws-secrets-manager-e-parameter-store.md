# AWS Secrets Manager (e Systems Manager Parameter Store como comparação)

> Domínio 2 · Tarefa 2.4 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 21 questões do banco
> Busca: AWS Secrets Manager, segredos, rotação automática, credenciais de banco, Parameter Store, Systems Manager

## Em uma frase
O AWS Secrets Manager **guarda segredos** (senhas de banco, chaves de API) **criptografados** e faz a **rotação automática** deles, para que nada fique escrito no código.

## Explicando como se fosse para um amigo
Hoje muita gente deixa a senha do banco colada num post-it dentro do código. O Secrets Manager é um **cofre com secretária**: a senha fica trancada, só quem tem permissão pega, e a secretária **troca a senha sozinha** de tempos em tempos e atualiza o banco. O aplicativo só pede: "me dá a senha atual" na hora de usar.

## Como funciona
- Armazena **segredos**: credenciais de banco (RDS e outros), chaves de API, tokens, textos.
- **Criptografados** com chaves do **AWS KMS**.
- **Rotação automática:** configura um intervalo e o serviço troca o segredo e atualiza o banco (integração pronta com RDS; outros via função Lambda).
- O aplicativo **busca o segredo por API** na hora; a senha **não fica no código** nem em arquivo de configuração.
- **Controle de acesso** por **IAM** e política do segredo; uso registrado no **CloudTrail**.
- Possui **versões** do segredo e replicação entre regiões.

**Systems Manager Parameter Store (comparação):**
- Recurso do **AWS Systems Manager** que guarda **parâmetros de configuração e valores**, de forma **hierárquica** (como pastas), inclusive **segredos criptografados** (SecureString, com KMS).
- **Não faz rotação automática** de segredos por conta própria.
- Camada padrão **gratuita** (sem custo adicional para parâmetros padrão; limites de quantidade e de tamanho se aplicam, veja as cotas do Systems Manager).

| | **Secrets Manager** | **Parameter Store** |
|---|---|---|
| Foco | **Segredos** | **Configurações** em geral (e segredos simples) |
| Rotação automática | **Sim** | **Não** |
| Custo | Pago (por segredo e chamadas) | Camada padrão gratuita |
| Hierarquia | Não é o foco | **Sim** (caminhos como /app/prod/db) |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "armazenar credenciais de banco **e rotacioná-las automaticamente**" | **Secrets Manager** |
| "segredos", "senha de API", "não colocar senha no código" | **Secrets Manager** |
| "dados de configuração hierárquicos", "valores de aplicativo" | **Parameter Store** |
| "segredos criptografados, sem custo, sem rotação" | **Parameter Store** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Secrets Manager x KMS | KMS: **chaves** de criptografia. Secrets Manager: guarda **segredos** (usa o KMS por baixo) |
| Secrets Manager x Parameter Store | Rotação automática: só o Secrets Manager |
| Secrets Manager x IAM (chaves de acesso) | IAM controla acesso à AWS. Secrets Manager guarda senhas de **outros sistemas** |
| Secrets Manager x ACM | ACM: certificados TLS |
| Secrets Manager x CloudHSM | CloudHSM: hardware dedicado de chaves |

## Preço e custo
Cobra **por segredo por mês** e por **chamadas de API** (hoje US$ 0,40 por segredo por mês e US$ 0,05 por 10.000 chamadas). O teste gratuito de 30 dias era o modelo antigo; hoje contas novas recebem o plano gratuito de 6 meses com até US$ 200 em créditos. O Parameter Store tem camada **padrão gratuita** e uma camada avançada paga (US$ 0,05 por parâmetro avançado por mês).

## Segurança e responsabilidade compartilhada
A AWS opera o cofre e garante a criptografia. O **cliente** define quem acessa, a frequência de rotação e **remove senhas do código**.

## O que o professor falou
O professor não tratou o Secrets Manager nas Aulas 1, 2 e 4. Na **Aula 2** reforçou o princípio de não deixar credenciais permanentes soltas, o que o Secrets Manager e as funções do IAM ajudam a resolver.

## Como a prova cobra
- "Aplicação precisa armazenar credenciais de banco e rotacioná-las automaticamente" → **Secrets Manager**. Distratores: KMS, Certificate Manager, Identity Center.
- "Recurso do Systems Manager que armazena de forma hierárquica dados de configuração e valores, inclusive segredos criptografados" → **Parameter Store**. Distratores: Session Manager, Run Command, Patch Manager.
- Aparece como distrator em questões de Identity Center e KMS.
- ⚠️ Pegadinha: "rotação automática" no enunciado = Secrets Manager. Parameter Store não rotaciona.

## Para explicar em voz alta (30 a 60 segundos)
"O Secrets Manager é o cofre das minhas senhas e chaves de API. Elas ficam criptografadas, o aplicativo busca na hora de usar e a senha nunca fica no código. O grande diferencial é a rotação automática, que troca a senha do banco sozinho. Já o Parameter Store, do Systems Manager, guarda configurações em hierarquia e pode guardar segredos, mas não rotaciona."

## Teste-se
**P:** Qual serviço rotaciona credenciais de banco automaticamente?
**R:** AWS Secrets Manager.

**P:** Que serviço protege os segredos com criptografia por baixo?
**R:** O AWS KMS.

**P:** Qual a diferença principal para o Parameter Store?
**R:** O Parameter Store não faz rotação automática e tem camada gratuita.

**P:** Onde fica a senha do banco no código?
**R:** Em lugar nenhum: o app a busca no Secrets Manager.

**P:** Secrets Manager guarda chaves de criptografia?
**R:** Não, isso é o KMS.

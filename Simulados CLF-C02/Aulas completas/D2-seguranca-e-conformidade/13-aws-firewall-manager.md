# AWS Firewall Manager

> Domínio 2 · Tarefa 2.4 · Prioridade: ⭐ (eventual) · Aparece em 6 questões do banco
> Busca: AWS Firewall Manager, regras de firewall centralizadas, várias contas, Organizations

## Em uma frase
O AWS Firewall Manager **aplica e gerencia regras de firewall de forma central** em todas as contas e recursos de uma organização do AWS Organizations.

## Explicando como se fosse para um amigo
Uma rede de lojas quer que todas as filiais tenham o mesmo cadeado e o mesmo alarme. Em vez de ir de loja em loja, a matriz define o padrão uma vez e uma central **instala e fiscaliza** em todas, inclusive nas filiais novas que forem abertas. O Firewall Manager é essa central. Ele **não é o cadeado**; é quem distribui e confere os cadeados.

## Como funciona
- Exige o **AWS Organizations** (e uma conta de administrador do Firewall Manager).
- Você cria **políticas** (policies) e o serviço as aplica em **todas as contas e recursos** existentes e **futuros** da organização.
- Pode gerenciar de forma central:
  - **Regras do AWS WAF**.
  - **AWS Shield Advanced**.
  - **Grupos de segurança da Amazon VPC** (auditar e padronizar).
  - **AWS Network Firewall** e regras de **DNS Firewall do Route 53** (e também ACLs de rede da VPC).
- Recursos novos entram **automaticamente em conformidade**.
- Exige o **AWS Organizations** e que o **AWS Config** esteja ativado nas contas.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "regras de firewall em várias contas", "centralizar" | **AWS Firewall Manager** |
| "gerenciar grupos de segurança em várias contas do Organizations" | **AWS Firewall Manager** |
| "aplicar WAF/Shield Advanced a toda a organização" | **AWS Firewall Manager** |
| "novos recursos devem seguir a mesma política automaticamente" | **AWS Firewall Manager** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Firewall Manager x WAF | WAF é o firewall. Firewall Manager só **administra** o WAF em escala |
| Firewall Manager x Organizations | Organizations agrupa contas. Firewall Manager usa isso para espalhar regras de segurança de rede |
| Firewall Manager x Security Hub | Firewall Manager aplica regras. Security Hub reúne alertas e verifica a postura |
| Firewall Manager x Control Tower | Control Tower monta o ambiente multiconta. Firewall Manager cuida só de firewalls |
| Firewall Manager x KMS | KMS gerencia chaves (distrator comum) |

## Preço e custo
Cobra por **política** por região e **por conta** (os valores exatos não caem na prova). Os serviços que ele gerencia (WAF, Shield Advanced) têm cobrança à parte.

## Segurança e responsabilidade compartilhada
A AWS opera a plataforma. O **cliente** escreve as políticas, define o escopo e responde pelas regras aplicadas.

## O que o professor falou
O professor não tratou o Firewall Manager nas Aulas 1, 2 e 4.

## Como a prova cobra
- "Organização com muitas contas aplica regras de firewall de aplicações web de forma centralizada" → **Firewall Manager**. Distratores: Inspector, Macie, KMS.
- "Que recursos o Firewall Manager gerencia centralmente? (duas)" → **regras do WAF** e **políticas de security groups**. Distratores: chaves KMS, ciclo de vida do S3, alarmes do CloudWatch.
- "Configurar e gerenciar centralmente security groups da VPC em várias contas" → **Firewall Manager**. Distratores: WAF, GuardDuty, Detective.
- ⚠️ Pegadinha: escolher WAF quando o enunciado diz **várias contas** ou **centralizar**.

## Para explicar em voz alta (30 a 60 segundos)
"O Firewall Manager é a central que espalha as regras de firewall por todas as contas da minha organização. Eu escrevo uma política uma vez, para WAF, Shield Advanced ou security groups, e ele aplica em tudo, inclusive nos recursos novos. Ele não filtra tráfego sozinho: só gerencia. A palavra-chave é 'várias contas'."

## Teste-se
**P:** Que serviço é pré-requisito do Firewall Manager?
**R:** AWS Organizations.

**P:** Ele filtra tráfego diretamente?
**R:** Não, gerencia as regras de WAF, Shield Advanced e security groups.

**P:** Palavra-chave para escolher Firewall Manager?
**R:** Centralizar regras em várias contas.

**P:** O que acontece com um recurso criado depois da política?
**R:** Recebe a política automaticamente.

**P:** Ele gerencia chaves KMS?
**R:** Não.

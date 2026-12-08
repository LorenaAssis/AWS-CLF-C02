# Security groups x Network ACLs (stateful x stateless)

> Domínio 2 · Tarefa 2.4 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 37 questões do banco
> Busca: security group, grupo de segurança, network ACL, ACL de rede, stateful, stateless, firewall da VPC

## Em uma frase
**Security group** é o firewall da **instância** (só permite, e lembra das conexões); **Network ACL** é o firewall da **sub-rede** (permite e nega, e não lembra de nada).

## Explicando como se fosse para um amigo
Imagine um condomínio. A **portaria do condomínio** (Network ACL) olha a lista para todos que entram ou saem do bairro (sub-rede): pode dizer "essa pessoa está proibida". Mas ela trata a entrada e a saída como coisas separadas, então precisa de regra para ir e outra para voltar. A **porta do seu apartamento** (security group) só abre para quem está na sua lista de convidados. E, se você saiu para pedir uma pizza, a porta **lembra** e deixa o entregador entrar na volta sem regra nova.

## Como funciona
| Característica | **Security group** | **Network ACL (NACL)** |
|---|---|---|
| Nível | **Instância** (interface de rede) | **Sub-rede** |
| Estado | **Stateful**: a resposta volta automaticamente | **Stateless**: precisa de regra para ida **e** volta |
| Tipos de regra | Só **permite** (allow) | **Permite e nega** (allow e deny) |
| Avaliação | Avalia **todas** as regras | Em **ordem numérica**, da menor para a maior; para na primeira que casa |
| Padrão | Nega tudo que entra, libera tudo que sai | A padrão da VPC permite tudo |
| Aplicação | Só vale para as instâncias associadas | Vale para **todas** as instâncias da sub-rede |

Detalhes úteis:
- É comum usar os **dois**: a defesa em camadas (defense in depth).
- Para **bloquear um IP específico** de um atacante, só a **Network ACL** serve (SG não tem deny).
- Você pode associar vários security groups a uma instância.
- Ambos filtram por **IP, porta e protocolo**. Nenhum lê o **conteúdo** HTTP (SQL injection, XSS): isso é o AWS WAF.
- Para **aplicar regras de firewall em muitas contas**, entra o AWS Firewall Manager.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "regras para instâncias específicas do EC2" | **Security group** |
| "stateful", "tráfego de resposta automático" | **Security group** |
| "nível da sub-rede", "stateless" | **Network ACL** |
| "negar explicitamente um endereço IP" | **Network ACL** |
| "regras processadas em ordem numérica" | **Network ACL** |
| "bloquear tráfego de rede para uma instância (escolha dois)" | **Security groups e Network ACLs** |
| "SQL injection, XSS" | **AWS WAF** (não SG, não NACL) |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Security group x NACL | Instância e só permite x sub-rede, permite e nega |
| Stateful x stateless | Stateful guarda o estado da conexão; stateless trata cada pacote isoladamente |
| NACL/SG x WAF | SG e NACL filtram IP e porta. WAF filtra a requisição web (camada 7) |
| SG x Shield | Shield mitiga DDoS. SG filtra por regra |
| Network ACL x NAT gateway | NACL filtra. NAT gateway permite saída de sub-rede privada |

## Preço e custo
Security groups e Network ACLs **não têm custo adicional**: fazem parte da Amazon VPC.

## Segurança e responsabilidade compartilhada
**Configurar security groups e NACLs é do cliente** (segurança NA nuvem). A AWS cuida da infraestrutura de rede por baixo. Na prova, "configurar firewall e regras de rede" é sempre **cliente**.

## O que o professor falou
🎓 **Aula 2:** ao falar do quadro da responsabilidade compartilhada, deixou claro que **configuração de rede e firewall** é do cliente, e que "configurar IAM e grupos de segurança do EC2" são tarefas do cliente (questão de escolher duas). Também citou o exemplo de abrir a **porta 80** no grupo de segurança de uma aplicação interna que só conversa por SSH (porta 22), algo que o Trusted Advisor alerta. Não detalhou stateful x stateless.

## Como a prova cobra
- "Qual afirmação sobre security groups está correta?" → **são stateful e permitem automaticamente o tráfego de resposta**. Distratores: stateless, deny explícito, regras em ordem.
- "Bloquear explicitamente o IP de um atacante no nível da sub-rede" → **Network ACL**. Distrator: security group.
- "Características das ACLs de rede (duas)" → **stateless** e **regras processadas da menor para a maior numeração**. Distrator: "operam no nível da instância".
- "Bloquear ataques de injeção de SQL" → **AWS WAF**. Distratores: Network ACLs e security groups.
- ⚠️ Pegadinha: "aplicar regras a instâncias EC2 específicas" → security group, não ACL de rede.

## Para explicar em voz alta (30 a 60 segundos)
"O security group é o firewall da instância: só tem regra de permissão e é stateful, então a resposta volta sozinha. A Network ACL é o firewall da sub-rede: tem permitir e negar, é stateless e avalia as regras por número. Se preciso bloquear um IP específico, uso a ACL. Se preciso barrar SQL injection, nenhum dos dois: aí é o WAF. E configurar os dois é sempre minha responsabilidade."

## Teste-se
**P:** Qual dos dois é stateful?
**R:** O security group.

**P:** Quem permite negar explicitamente um IP?
**R:** A Network ACL.

**P:** Em que nível atua cada um?
**R:** Security group: instância. Network ACL: sub-rede.

**P:** Security group bloqueia SQL injection?
**R:** Não, isso é o AWS WAF.

**P:** Quem configura SG e NACL, segundo o modelo de responsabilidade compartilhada?
**R:** O cliente.

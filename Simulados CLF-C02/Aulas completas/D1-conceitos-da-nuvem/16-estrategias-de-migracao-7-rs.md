# Estratégias de migração: os 7 Rs

> Domínio 1 · Tarefa 1.3 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 4 questões do banco (busca por Rehost/Replatform/Refactor/Retire/Retain/Repurchase)
> Busca: Rehost, Replatform, Refactor, Retire, Retain, Relocate, Repurchase, lift and shift, drop and shop

## Em uma frase
Os **7 Rs** são as sete opções para decidir **o que fazer com cada aplicação** na migração: Retire, Retain, Rehost, Relocate, Repurchase, Replatform e Refactor.

## Explicando como se fosse para um amigo
Você vai se mudar e olha cada móvel:
- **Retire:** não precisa mais, vai para o lixo.
- **Retain:** fica na casa velha por enquanto.
- **Rehost:** leva o móvel do jeito que está (lift and shift).
- **Relocate:** muda o móvel inteiro com a prateleira (um bloco só, sem desmontar).
- **Repurchase:** vende o móvel e compra outro pronto (troca por SaaS).
- **Replatform:** leva e faz um pequeno ajuste (lixa e verniz).
- **Refactor:** redesenha o móvel do zero para a casa nova (maior esforço e benefício).

## Como funciona
| R | O que faz | Esforço | Exemplo |
|---|---|---|---|
| **Retire** | Desativa o que não é mais necessário | Baixo | Aplicação duplicada, sem uso |
| **Retain** | Mantém onde está por enquanto (regra, dependência, prazo) | Nenhum | Sistema legado que ainda não dá para mover |
| **Rehost** (lift and shift) | Move sem mudar código | Baixo | Servidores locais para EC2 (AWS Application Migration Service) |
| **Relocate** | Move em bloco para a nuvem sem recompra, sem mudar o SO e as operações | Baixo | VMware para VMware Cloud on AWS (exemplo clássico; a doc oficial descreve como mover da plataforma local para a versão em nuvem da mesma plataforma) |
| **Repurchase** (drop and shop) | Troca por produto comercial, em geral SaaS | Médio | CRM local por CRM SaaS |
| **Replatform** (lift, tinker and shift) | Pequenos ajustes sem mudar a arquitetura | Médio | Banco local para Amazon RDS |
| **Refactor** (re-architect) | Reescreve usando recursos nativos da nuvem | Alto | Monolito para microsserviços e serverless |

- **Retire e Retain** são os que **não movem** a aplicação agora.
- Quanto mais à direita (Refactor), maior o esforço e maior o ganho de agilidade, escala e custo no longo prazo.
- Escolha por aplicação, não pela empresa toda: um portfólio costuma usar vários Rs.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "migrar sem alterar o código", "lift and shift" | Rehost |
| "trocar o CRM local por SaaS", "drop and shop" | Repurchase |
| "desativar aplicação que não é mais necessária" | Retire |
| "manter onde está por enquanto" | Retain |
| "pequenos ajustes, banco para serviço gerenciado" | Replatform |
| "reescrever para microsserviços, serverless, nativo da nuvem" | Refactor |
| "mover em bloco, sem mudar a plataforma (VMware)" | Relocate |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Rehost x Replatform | Rehost não muda nada. Replatform faz **pequeno** ajuste (ex.: banco gerenciado). |
| Replatform x Refactor | Replatform mantém a arquitetura. Refactor **reescreve**. |
| Retire x Retain | Retire **desliga**. Retain **mantém** funcionando fora da nuvem. |
| Repurchase x Rehost | Repurchase **troca de produto**. Rehost leva o mesmo. |
| 7 Rs x CAF | CAF: adoção pela organização. 7 Rs: destino de cada aplicação. |

## Preço e custo
Quanto menor o esforço (Rehost), mais rápido migrar, mas menos otimização de custo na nuvem. Replatform e Refactor custam mais para fazer e costumam entregar mais economia depois. Retire reduz custo direto. Para estimar, veja: Serviços de migração e transferência (Migration Evaluator) e Benefícios econômicos da nuvem.

## Segurança e responsabilidade compartilhada
Em Rehost e Replatform em EC2, a responsabilidade pelo SO e pelos patches migra com a aplicação e passa a ser do cliente na nuvem. No Repurchase para SaaS, o fornecedor cuida de mais camadas. A segurança **na** nuvem continua do cliente em todos os casos.

## O que o professor falou
Não aparece nas aulas 1, 2 e 4 como tópico próprio.

## Como a prova cobra
- Migrar rapidamente servidores locais para EC2 sem alterar o código → **Rehost (lift and shift)**.
- Trocar o CRM local por um SaaS de terceiros → **Repurchase**; distratores: Rehost, Retain, Replatform.
- Estratégias que **não** movem a aplicação agora (escolha duas) → **Retire** e **Retain**.
- Serviço que replica servidores para a AWS automatizando a conversão para EC2 (rehost) → **AWS Application Migration Service**.
- Pegadinha: Replatform "migrar o banco para serviço gerenciado" é ajuste pontual, não Refactor.

## Para explicar em voz alta (30 a 60 segundos)
"Os sete Rs são o que eu faço com cada aplicação ao migrar. Posso aposentar a que não serve mais, manter a que ainda não dá para mover, levar do jeito que está, que é o lift and shift, mover em bloco, trocar por um SaaS, ajustar um pouco, como colocar o banco no RDS, ou reescrever por completo para a nuvem. Do mais simples ao mais trabalhoso: Rehost, Replatform, Refactor."

## Teste-se
**P:** Qual R é o "lift and shift"? / **R:** Rehost.
**P:** Trocar um sistema local por SaaS é qual R? / **R:** Repurchase.
**P:** Quais Rs não movem a aplicação agora? / **R:** Retire e Retain.
**P:** Banco local para o Amazon RDS é qual R? / **R:** Replatform.
**P:** Qual R tem o maior esforço? / **R:** Refactor.

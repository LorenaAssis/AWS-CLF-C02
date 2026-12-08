# AWS Control Tower, guardrails e landing zone

> Domínio 2 · Tarefa 2.2 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 5 questões do banco
> Busca: AWS Control Tower, guardrail, landing zone, multiconta

## Em uma frase
O AWS Control Tower monta, de forma automatizada, um **ambiente multiconta seguro e organizado (landing zone)** e o mantém sob **guardrails** (regras prontas), sobre o AWS Organizations.

## Explicando como se fosse para um amigo
O Organizations entrega o terreno e a estrutura do condomínio, mas você ainda precisa construir os prédios, instalar a portaria e escrever o regulamento. O Control Tower é o **condomínio já pronto**: chega com as contas criadas, a portaria funcionando (logs e auditoria centralizados) e o regulamento em vigor (os guardrails). Você só muda para dentro e passa a criar novas contas dentro do padrão.

## Como funciona
- **Landing zone:** o ambiente multiconta base, bem arquitetado (estrutura de OUs, contas de **log** e de **auditoria**, rede e identidade básicas). É o ponto de partida seguro.
- **Guardrails (grades de proteção):** regras prontas de governança (a documentação atual chama de **controles**, "controls", e o termo guardrail continua valendo na prova; há ainda os controles **proativos**, que verificam o recurso antes de ele ser criado):
  - **Preventivos:** impedem a ação (implementados com **SCPs**). Ex.: proibir desativar o CloudTrail.
  - **Detectivos:** detectam e sinalizam não conformidade (implementados com **AWS Config**). Ex.: acusar bucket público.
- **Account Factory:** modelo configurável que cria novas contas já dentro do padrão (é construído sobre produtos do Service Catalog).
- **Painel central:** mostra a conformidade das contas e OUs.
- Usa por baixo: **Organizations, IAM Identity Center, CloudTrail, Config, Service Catalog** (entre outros).
- Indicado para quem está começando na AWS multiconta e quer boas práticas desde o início.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "configurar um ambiente multiconta seguro, com melhores práticas" | **AWS Control Tower** |
| "landing zone" | **AWS Control Tower** |
| "guardrails", "regras prontas de governança" | **AWS Control Tower** |
| "governar diversas contas de forma automatizada" | **Control Tower** (com Organizations) |
| "apenas consolidar a fatura" | **Organizations** (não Control Tower) |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Control Tower x Organizations | Organizations dá contas, OUs, SCPs e billing. Control Tower **monta e padroniza** tudo com guardrails e landing zone |
| Control Tower x Config | Config avalia a configuração. Os guardrails detectivos do Control Tower usam o Config |
| Control Tower x Service Catalog | Service Catalog publica produtos de TI aprovados. Control Tower governa contas |
| Control Tower x Health Dashboard | Health Dashboard: saúde dos serviços. É pegadinha por aparecer nas alternativas |
| Guardrail x SCP | O guardrail preventivo **é** implementado com SCP. O guardrail é o conceito, o SCP é a ferramenta |

## Preço e custo
O Control Tower em si **não tem cobrança adicional**, mas você paga pelos serviços que ele ativa (Config, CloudTrail, armazenamento de logs etc.).

## Segurança e responsabilidade compartilhada
A AWS entrega a automação e as regras prontas. O cliente escolhe quais guardrails ativar, mantém as OUs e responde por tudo que roda dentro das contas.

## O que o professor falou
O professor não tratou o Control Tower nas Aulas 1, 2 e 4. Na **Aula 2** ele falou apenas de Organizations (conta principal, OUs, SCP).

## Como a prova cobra
No banco o Control Tower aparece sobretudo como **distrator** (alternativa errada), em questões de WAF (bloquear países), IAM Identity Center (login único em várias contas), Access Analyzer e Migration Evaluator. A pergunta direta tende a ser: "configurar e governar um ambiente multiconta seguro, com guardrails" → **AWS Control Tower**.
- ⚠️ Pegadinha: ver "várias contas" e marcar Control Tower quando o enunciado fala de **login único** (Identity Center) ou **fatura única** (Organizations).
- ⚠️ Pegadinha: confundir Control Tower com Health Dashboard (disponibilidade dos serviços).

## Para explicar em voz alta (30 a 60 segundos)
"O Control Tower é o jeito rápido de montar um ambiente multiconta seguro na AWS. Ele cria a landing zone, que é o ambiente-base com contas de log e auditoria, e aplica guardrails: regras que ou impedem ações, usando SCPs, ou detectam desvios, usando o Config. Usa o Organizations por baixo. Em resumo: governança multiconta já pronta, com boas práticas."

## Teste-se
**P:** O que é uma landing zone?
**R:** O ambiente multiconta base, seguro e bem estruturado.

**P:** Que tipos de guardrail existem?
**R:** Preventivos (SCP) e detectivos (Config).

**P:** Control Tower ou Organizations para consolidar a fatura?
**R:** Organizations.

**P:** Quem o Control Tower usa por baixo?
**R:** Organizations, Config, CloudTrail e outros.

**P:** O Control Tower mostra a saúde dos serviços da AWS?
**R:** Não, isso é o AWS Health Dashboard.

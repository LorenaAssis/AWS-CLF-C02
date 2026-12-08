# Teste de penetração, política de uso aceitável e como denunciar abuso na AWS

> Domínio 2 · Tarefa 2.4 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 1 questão do banco
> Busca: teste de penetração, penetration testing, política de uso aceitável, AUP, relatar abuso, AWS Abuse

## Em uma frase
Você **pode** fazer testes de penetração nos seus próprios recursos AWS, nos serviços **permitidos**, **sem pedir autorização prévia**; o uso da AWS segue a **Política de Uso Aceitável**, e abusos de terceiros se **denunciam à equipe de abuso** da AWS.

## Explicando como se fosse para um amigo
Você pode contratar um "ladrão do bem" para testar as fechaduras da **sua casa**: tudo bem, é sua propriedade. Mas não pode testar a casa do vizinho, nem derrubar o prédio inteiro. E se você vir alguém usando a AWS para fazer algo errado (spam, ataque), liga para o **setor de abuso**.

## Como funciona
**Teste de penetração (pen test)**
- É simular um ataque autorizado para achar falhas.
- Hoje a AWS permite testes em **recursos seus** em uma lista de **serviços permitidos** (hoje, entre outros: EC2, WAF, NAT Gateway, Elastic Load Balancing, RDS, Aurora, CloudFront, API Gateway, AppSync, Lambda, Lightsail, Elastic Beanstalk, ECS, Fargate, OpenSearch, FSx, Transit Gateway e Global Accelerator), **sem aprovação prévia**. Atividades com servidor de comando e controle (C2) exigem aprovação.
- **Proibido:** ataques de **negação de serviço (DoS/DDoS)**, simulações desse tipo sem autorização específica, **flooding** de rede e testes contra **a infraestrutura da AWS** ou contas de outros clientes.
- Para os casos que **exigem aprovação** (como simulações de DDoS), existe um processo próprio: hoje o **formulário de Eventos Simulados** no console do AWS Support (enviar com pelo menos 2 semanas de antecedência), usado para exercícios red/blue team, phishing simulado, malware e similares; DDoS e teste de estresse têm políticas próprias.
- Dica do banco: o método recomendado para **solicitar** teste de penetração (quando for necessário) é o **formulário de solicitação**, não o gerente técnico, nem o suporte, nem o time de vendas. A prova espera "formulário"; a política atual continua sendo formulário, mas só para o que não é serviço permitido.

**Política de Uso Aceitável (AUP, Acceptable Use Policy)**
- Regras sobre **o que é proibido** fazer na AWS: atividades ilegais, **spam**, ataques a terceiros, violação de direitos autorais, disseminação de **malware**, etc.
- Violar pode levar à **suspensão** da conta.

**Denunciar abuso (AWS Abuse)**
- Se você vê **recursos da AWS** sendo usados para spam, phishing, malware ou ataques, **relata à equipe de abuso** da AWS (pelo formulário de denúncia de abuso da AWS; a documentação atual indica o e-mail trustandsafety@support.aws.com como alternativa, e o antigo abuse@amazonaws.com que o material cita não consta nas páginas oficiais de hoje).
- Isso é diferente de abrir um caso de suporte técnico.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "teste de penetração nos próprios recursos" | **Permitido, em serviços autorizados** |
| "solicitar autorização para teste" | **Formulário de solicitação** |
| "o que é proibido fazer na AWS" | **Política de Uso Aceitável** |
| "recursos da AWS sendo usados para spam ou ataque" | **Relatar à equipe de abuso da AWS** |
| "simular DDoS" | **Exige aprovação específica** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Pen test x DDoS | Pen test em recursos próprios é permitido; DDoS não |
| Teste na minha conta x na infraestrutura da AWS | Só **os seus** recursos |
| Denunciar abuso x abrir caso de suporte | Abuso: equipe de abuso. Suporte: problemas técnicos |
| Pen test x Inspector | Inspector é varredura automática de vulnerabilidades |
| Pen test x GuardDuty | GuardDuty detecta ameaças reais; pen test é teste planejado |

## Preço e custo
Não há custo da AWS para **fazer** o teste de penetração; você paga pelos recursos usados.

## Segurança e responsabilidade compartilhada
Testar a **segurança na nuvem** (suas aplicações, rede, configuração) é do **cliente**. A segurança **da** nuvem (infraestrutura) é da AWS e **não** é alvo permitido de testes.

## O que o professor falou
O professor não tratou o teste de penetração, a Política de Uso Aceitável nem a denúncia de abuso nas Aulas 1, 2 e 4.

## Como a prova cobra
- "Método recomendado para solicitar testes de penetração em recursos AWS?" → **preencher o Formulário de Solicitação de Teste de Penetração**. Distratores: gerente técnico, caso de suporte, representante de vendas (banco com apenas 1 questão; a política atual dispensa aprovação para serviços permitidos; a prova clássica espera o formulário).
- Padrão geral: se o enunciado fala "recursos de terceiros", "ataques de negação de serviço" ou "infraestrutura da AWS", é **proibido**.
- ⚠️ Pegadinha: acreditar que sempre é preciso autorização. Para os **serviços permitidos**, não é.

## Para explicar em voz alta (30 a 60 segundos)
"Posso testar a segurança dos meus recursos na AWS com um teste de penetração, nos serviços permitidos, sem pedir autorização. Não posso atacar a infraestrutura da AWS nem recursos de outras pessoas, nem fazer DDoS. Tudo isso está na Política de Uso Aceitável. E se eu ver alguém abusando da AWS, como spam ou ataque, relato à equipe de abuso."

## Teste-se
**P:** Posso fazer pen test nos meus recursos?
**R:** Sim, nos serviços permitidos.

**P:** Posso simular DDoS por conta própria?
**R:** Não, exige aprovação específica.

**P:** Onde estão as regras do que é proibido na AWS?
**R:** Política de Uso Aceitável.

**P:** Como relatar recursos AWS usados para spam?
**R:** À equipe de abuso da AWS.

**P:** O pen test vale para a infraestrutura da AWS?
**R:** Não, só para os meus recursos.

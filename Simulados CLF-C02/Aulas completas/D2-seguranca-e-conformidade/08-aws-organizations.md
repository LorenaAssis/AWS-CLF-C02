# AWS Organizations: contas, OUs, SCPs e faturamento consolidado

> Domínio 2 · Tarefa 2.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 32 questões do banco
> Busca: AWS Organizations, SCP, política de controle de serviço, OU, unidade organizacional, faturamento consolidado, cobrança consolidada

## Em uma frase
O AWS Organizations junta **várias contas AWS** em uma estrutura central, para dar **uma fatura única** e **regras de segurança (SCPs)** aplicadas a todas elas.

## Explicando como se fosse para um amigo
Uma rede de lojas com muitas filiais. Cada filial é uma conta AWS. Sem o Organizations, cada uma tem seu boleto, suas regras e seu caixa solto, e alguém sempre esquece de pagar um. Com ele, a matriz (conta de gerenciamento) vê todas, paga **uma conta só**, e define regras que valem para todas ("nenhuma filial pode usar a região X"). As filiais são agrupadas por departamento: as **OUs**.

## Como funciona
- **Conta de gerenciamento** (antigamente "conta mestra", master) cria e administra a organização. As demais são **contas membro**.
- **OU (unidade organizacional):** pasta que agrupa contas (ex.: Produção, Desenvolvimento). Pode ter OUs dentro de OUs.
- **SCP (Service Control Policy, política de controle de serviço):** regra que define o **limite máximo de permissões** das contas. Aplicada na **raiz**, em uma **OU** ou em uma **conta**. Importante:
  - A SCP **não concede** permissão, apenas **limita**. O usuário só faz o que o IAM permite **e** a SCP não bloqueia.
  - Afeta todos os usuários e funções da conta, inclusive o **root** da conta membro.
  - Não afeta a conta de gerenciamento.
- **Faturamento consolidado (consolidated billing):** todas as contas em **uma fatura**, com custos somados. Permite **descontos por volume** (o uso agregado sobe de faixa) e **compartilhar Instâncias Reservadas e Savings Plans** entre contas.
- **Criação de contas por API** em segundos, de forma automatizada.
- O Organizations é **global** e **sem custo adicional**.
- **Segurança multiconta:** separar produção, desenvolvimento e segurança em contas diferentes reduz o impacto de um erro ou invasão.
- O lado de custos é detalhado no Domínio 4 (veja também: Faturamento consolidado e AWS Budgets).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "várias contas", "gerenciar centralmente" | **AWS Organizations** |
| "fatura única", "cobrança consolidada", "descontos por volume" | **Organizations (consolidated billing)** |
| "restringir o que as contas podem fazer", "bloquear regiões ou serviços" | **SCP** |
| "agrupar contas por departamento" | **OU** |
| "criar contas automaticamente" | **Organizations (API)** |
| "serviço sem custo adicional" | **Organizations** (também IAM) |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Organizations x Control Tower | Organizations é a base (contas, SCPs, billing). Control Tower monta um ambiente multiconta seguro e pronto (landing zone, guardrails) usando o Organizations |
| Organizations x IAM Identity Center | Organizations organiza as contas; Identity Center dá o login único às pessoas nelas |
| SCP x política do IAM | SCP limita o teto; política IAM concede dentro dele |
| Organizations x AWS Budgets | Budgets alerta sobre gasto. Organizations consolida contas |
| Organizations x Config | Organizations é **global**; Config é **regional** (pegadinha do professor) |

## Preço e custo
**Sem custo adicional** pelo uso do Organizations. O ganho financeiro vem da **cobrança consolidada**: uma fatura, descontos por volume somando o uso, compartilhamento de Instâncias Reservadas e Savings Plans entre as contas.

## Segurança e responsabilidade compartilhada
A AWS entrega o serviço. O cliente define a estrutura de OUs, escreve as SCPs e decide quem é conta de gerenciamento. SCPs mal escritas podem bloquear mais do que o previsto.

## O que o professor falou
🎓 **Aula 2:** serve para **gerenciar múltiplas contas** de forma centralizada (exemplo: empresa com várias filiais; "um boleto por conta, e eu esqueço de pagar um"). Existe uma **conta principal (master)**. **É global**, diferente do Config, que é regional. As duas características que mais caem: **faturamento consolidado** (consolidated billing: uma fatura só, agrega custos, compartilha economia de volume e instâncias reservadas) e **SCP** (restringem o que as contas podem fazer, na **raiz** ou em **OUs**). OUs agrupam contas, e há API para criar contas em segundos. Questão: fatura consolidada e gerenciar centralmente segurança e conformidade → Organizations. Na **Aula 1** citou que a prova diferencia "localização física (Região)" de "serviço (Organizations)".

## Como a prova cobra
- "Várias contas, uma única fatura e descontos por volume" → **cobrança consolidada do Organizations**. Distratores: Budgets, Pricing Calculator, Artifact.
- "Fatura consolidada e gerenciar centralmente segurança e conformidade" → **AWS Organizations**.
- "Qual serviço pode ser usado sem custo adicional?" → **AWS Organizations** (Config e CloudWatch cobram).
- "Qual opção é localização física da infraestrutura AWS?" → **Região**. Organizations é serviço, é a pegadinha.
- ⚠️ Pegadinha: tratar SCP como "dar permissão". SCP só **limita**.

## Para explicar em voz alta (30 a 60 segundos)
"O Organizations junta várias contas AWS sob uma gestão central. Eu agrupo as contas em OUs, aplico SCPs, que são regras de limite do que cada conta pode fazer, e recebo uma fatura única, com desconto por volume. Não custa nada extra. É global. O jeito de lembrar: Organizations é governança de contas e conta única de pagamento."

## Teste-se
**P:** O que são as SCPs?
**R:** Políticas que limitam o máximo que as contas podem fazer.

**P:** Uma SCP concede permissão?
**R:** Não, só limita.

**P:** Qual benefício financeiro do Organizations?
**R:** Cobrança consolidada: uma fatura, desconto por volume, compartilhamento de reservas.

**P:** Organizations é regional ou global?
**R:** Global.

**P:** O que é uma OU?
**R:** Unidade organizacional, um agrupador de contas.

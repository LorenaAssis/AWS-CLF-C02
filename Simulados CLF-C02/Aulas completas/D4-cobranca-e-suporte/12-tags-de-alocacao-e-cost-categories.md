# Tags de alocação de custos e AWS Cost Categories

> Domínio 4 · Tarefa 4.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 3 questões do banco
> Busca: tags de alocação de custos, cost allocation tags, AWS Cost Categories, tags, centro de custo, rastrear custo por projeto

## Em uma frase
Tags de alocação de custos são etiquetas que você coloca nos recursos e ativa no console de cobrança para ver o gasto por projeto, equipe ou ambiente; Cost Categories agrupa custos em categorias de negócio por regras.

## Explicando como se fosse para um amigo
É a **etiqueta colorida nas gavetas** do escritório: "marketing", "vendas", "TI". Quando a conta chega, em vez de "gastamos R$ 10 mil", você vê quanto cada departamento gastou. Mas atenção: a etiqueta só serve para a contabilidade **depois de você ativá-la** (como cadastrar a cor no sistema). Cost Categories é a **planilha de regras** que agrupa o que já foi gasto em categorias de negócio, mesmo sem etiqueta.

## Como funciona
**Tags de alocação de custos**
- Uma **tag** é um par **chave e valor** (ex.: `projeto = loja`).
- Dois tipos:
  - **Geradas pela AWS** (prefixo `aws:`, ex.: `aws:createdBy`);
  - **Definidas pelo usuário** (prefixo `user:`).
- Só viram **tags de alocação de custos** depois de **ativadas** no console de Billing and Cost Management.
- **Não têm efeito retroativo**: só valem para o custo a partir da ativação.
- Depois de ativadas, aparecem no **Cost Explorer**, no **AWS Budgets** e no **Cost and Usage Report**.
- Em uma organização, a ativação é feita pela conta de gerenciamento.
- Boas práticas: padrão de nomes consistente, aplicar em todos os recursos.

**AWS Cost Categories**
- Permite **criar regras** para agrupar custos por conta, tag, serviço ou região em **categorias de negócio** (ex.: "Time A", "Produção").
- As categorias aparecem no Cost Explorer, no Budgets e no CUR.
- Útil quando as tags faltam ou não são consistentes.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "custo por projeto, departamento ou centro de custo" | Tags de alocação de custos |
| "rastrear o custo por categorias de negócio" | Tags de alocação (resposta do banco); Cost Categories se estiver nas opções |
| "organizar custos nos relatórios de cobrança" | Tags de alocação de custos |
| "agrupar custos por regras, sem alterar os recursos" | AWS Cost Categories |
| "tag existe, mas não aparece no Cost Explorer" | Ativar a tag no console de cobrança |

## Não confunda com
| Termo | Diferença que decide |
|---|---|
| Tag de recurso x tag de alocação de custos | Toda tag de alocação é tag de recurso, mas só vira de alocação ao ser **ativada** |
| Tags x Cost Categories | Tag é etiqueta no recurso; Cost Categories são regras de agrupamento na camada de custos |
| Tags x AWS Budgets | Budgets alerta; tags dão a dimensão para filtrar |
| Tags x Organizations | Organizations separa por conta; tags separam dentro da conta |

## Preço e custo
- **Não há cobrança** pelas tags de alocação nem pela ativação. O benefício é de **visibilidade** (chargeback, showback) e de saber onde cortar custo.
- Recursos sem tag ficam sem atribuição: o custo vai para "sem tag". Governança de tags é prática de custo.

## O que o professor falou
O professor não abordou esse tema nas aulas 1, 2 e 4.

## Como a prova cobra
- **Finalidade das tags de alocação de custos** → organizar e categorizar custos por projeto, equipe ou ambiente nos relatórios de cobrança (Simulado 4).
- **Acompanhar gastos por projeto (duas ações)** → aplicar tags consistentes aos recursos e ativá-las como tags de alocação de custos (Simulado 4). ⚠️ Esquecer de ativar é o erro clássico.
- **Categorizar e rastrear custo por categorias de negócio** → Tags de alocação de custos (Simulado 06).
- Distratores: AWS Budgets, CloudTrail, Organizations.

## Para explicar em voz alta (30 a 60 segundos)
"Para saber quanto cada projeto gasta, eu coloco tags nos recursos e depois ativo essas tags como tags de alocação de custos no console de cobrança. Só a partir daí elas aparecem no Cost Explorer e no relatório de custo e uso. Não é retroativo e não custa nada. Quando as tags não bastam, uso as Cost Categories para agrupar o custo por regras em categorias do negócio."

## Teste-se
**P:** Quais os dois tipos de tags de alocação de custos?
**R:** Geradas pela AWS (`aws:`) e definidas pelo usuário (`user:`).

**P:** O que falta se a tag existe, mas não aparece no Cost Explorer?
**R:** Ativá-la como tag de alocação de custos no console de cobrança.

**P:** A ativação é retroativa?
**R:** Não.

**P:** Para que serve AWS Cost Categories?
**R:** Para agrupar custos em categorias de negócio por regras.

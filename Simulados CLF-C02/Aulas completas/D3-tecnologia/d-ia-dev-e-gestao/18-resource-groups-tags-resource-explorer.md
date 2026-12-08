# AWS Resource Groups, tags e AWS Resource Explorer

> Domínio 3 · Apêndice A (gerenciamento e governança), com tags de custo na Tarefa 4.2 · Prioridade: ⭐⭐ (cai bastante, sobretudo tags) · Aparece em 32 questões do banco que citam tags (3 a 4 sobre tags de alocação) e 2 sobre Resource Explorer
> Busca: tags, tag, tags de alocação de custos, Resource Groups, Tag Editor, Resource Explorer

## Em uma frase
**Tags** são etiquetas chave-valor colocadas nos recursos; **Resource Groups** agrupa recursos pelas tags; **Resource Explorer** pesquisa recursos em várias Regiões.

## Explicando como se fosse para um amigo
Pense em uma **mudança de casa**: você cola etiquetas nas caixas ("Cozinha", "Quarto João"). Etiqueta é a **tag**. Depois você junta todas as caixas da cozinha em um só grupo: é o **Resource Group**. E quando não acha uma caixa, usa uma **busca geral** em toda a casa: é o **Resource Explorer**.

Problema que resolve: em uma conta com centenas de recursos, ninguém sabe o que é de qual projeto, de quem e quanto custa.

## Como funciona
**Tags**
- Par **chave: valor**, por exemplo `Projeto: Loja`, `Ambiente: Producao`, `Equipe: Financeiro`.
- Usos: organizar, **filtrar**, automatizar, controlar acesso (ABAC) e **alocar custos**.
- **Tags de alocação de custos:** precisam ser **ativadas** no console de cobrança para aparecer em **Cost Explorer** e no **Relatório de Custo e Uso (CUR)**. Existem as tags **geradas pela AWS** e as **definidas pelo usuário**.
- Tags **não criptografam**, **não dão permissão** por si só (só em ABAC com IAM) e **não reduzem preço**.
- Boa prática: política de tags **padronizada** e consistente.

**AWS Resource Groups**
- Agrupa recursos por **tags** (ou pilha do CloudFormation) em **grupos**. Permite ver e operar o grupo todo.
- **Tag Editor:** adicionar ou editar tags em muitos recursos de uma vez, em várias Regiões.

**AWS Resource Explorer**
- **Busca** recursos em **várias Regiões** de uma conta, por nome, tipo ou tag, sem ir região por região.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "categorizar e rastrear o custo por projeto, equipe ou ambiente" | Tags de alocação de custos |
| "acompanhar gastos de cada projeto" (duas ações) | Aplicar tags consistentes **e** ativá-las como tags de alocação |
| "agrupar recursos relacionados" | Resource Groups |
| "editar tags em muitos recursos" | Tag Editor |
| "encontrar recursos em várias Regiões" | Resource Explorer |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Tags x Organizations | Organizations agrupa **contas**. Tags agrupam **recursos**. |
| Tags x CUR | CUR é o **relatório** de custo. As tags são as colunas que permitem separar custos por categoria. |
| Resource Groups x Resource Explorer | Groups **organiza** o que já foi marcado. Explorer **procura** qualquer recurso. |
| Resource Groups x Systems Manager | O SSM atua sobre os recursos. Groups só os junta. |
| Tags x Config | Config registra **mudanças de configuração**; tags são metadados. |

## Preço e custo
Tags, Resource Groups e Resource Explorer **não têm custo adicional** (o Resource Explorer pode ter recursos avançados `(conferir: não verifiquei)`). As tags **ajudam a controlar custo** porque tornam o gasto visível por categoria. Para custo, veja também o Domínio 4.

## Segurança e responsabilidade compartilhada
Marcar recursos é **responsabilidade do cliente**. A AWS fornece a ferramenta. ⚠️ Não coloque **dados sensíveis** em tag: tags aparecem em relatórios e podem ser lidas por muitos.

## Como a prova cobra
- "Qual a finalidade das tags de alocação de custos?" → **organizar e categorizar custos por projeto, equipe ou ambiente** nos relatórios. Distratores: controlar quem inicia EC2, reduzir preço, criptografar.
- "Acompanhar gastos de cada projeto (duas ações)" → **aplicar tags consistentes** e **ativá-las como tags de alocação de custos**. Shield Advanced, mudar Região e um bucket por projeto não resolvem.
- "Categorizar e rastrear custo por categorias de negócio" → **Tags de alocação de custos** (distrator: CUR, Organizations).
- ⚠️ Pegadinha: marcar o recurso **não basta**; a tag precisa estar **ativa** como tag de alocação.

## Para explicar em voz alta (30 a 60 segundos)
"Tag é uma etiqueta que coloco no recurso, tipo 'Projeto: Loja'. Com ela eu organizo, filtro e, principalmente, consigo ver o custo por projeto ou equipe, desde que eu ative a tag como tag de alocação de custos. O Resource Groups junta recursos pelas tags e o Resource Explorer é a busca para achar recursos em qualquer Região. Tag não dá permissão nem reduz preço: só organiza e dá visibilidade."

## Teste-se
**P:** Qual a finalidade das tags de alocação de custos?
**R:** Organizar e categorizar os custos por projeto, equipe ou ambiente.

**P:** O que é preciso, além de marcar o recurso, para ver custo por projeto?
**R:** Ativar a tag como tag de alocação de custos.

**P:** Qual serviço agrupa recursos com base em tags?
**R:** AWS Resource Groups.

**P:** Como achar um recurso em várias Regiões?
**R:** AWS Resource Explorer.

**P:** Tags reduzem o preço do recurso?
**R:** Não. Só organizam e dão visibilidade.

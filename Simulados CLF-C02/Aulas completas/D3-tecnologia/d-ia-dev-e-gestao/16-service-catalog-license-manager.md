# AWS Service Catalog e AWS License Manager

> Domínio 3 · Apêndice A (gerenciamento e governança) · Prioridade: ⭐⭐ (cai bastante) · Aparece em 13 questões (Service Catalog) e 6 (License Manager) do banco, quase todas como distrator
> Busca: Service Catalog, License Manager, catálogo de produtos, licenças de software, BYOL

## Em uma frase
**Service Catalog** é o catálogo de recursos aprovados que a empresa deixa os usuários implantarem; **License Manager** controla o uso de licenças de software.

## Explicando como se fosse para um amigo
- **Service Catalog** é o **cardápio do refeitório da empresa**. A cozinha (TI) aprova os pratos. Os funcionários escolhem só do cardápio, e nunca montam o prato por conta própria. Assim, tudo sai padronizado e seguro.
- **License Manager** é o **fiscal de assinaturas**: controla quantas licenças de software (Windows Server, SQL Server, Oracle) você comprou e quantas está usando, para não estourar o limite e pagar multa.

## Como funciona
**AWS Service Catalog**
- A equipe de TI cria **produtos** (um ambiente, uma instância pré-configurada, uma pilha completa), normalmente modelados em **CloudFormation**, e os organiza em **portfólios**.
- Define **quem** pode usar cada produto, com restrições e configurações padrão.
- O usuário final implanta com um clique, **sem precisar ter permissões amplas** na AWS.
- Ganho: **governança, padronização e conformidade** com autonomia.

**AWS License Manager**
- Gerencia licenças de fornecedores (Microsoft, Oracle, SAP, IBM), na AWS e **on-premises**.
- Define **regras** de uso (por vCPU, núcleo, instância) e **impede** lançar recursos que ultrapassem o limite.
- Dá visibilidade de consumo para evitar multas em auditoria do fornecedor.
- Suporta o modelo **BYOL** (traga sua própria licença).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "gerenciar serviços de TI aprovados", "governar infraestrutura como código" | Service Catalog |
| "usuários só implantam produtos aprovados", "padronizar ambientes" | Service Catalog |
| "controlar licenças de software", "evitar exceder o limite de licenças" | License Manager |
| "BYOL", "licenças Microsoft ou Oracle" | License Manager |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Service Catalog x CloudFormation | CloudFormation **cria** recursos a partir do modelo. Service Catalog **publica e controla** esses modelos como produtos aprovados. |
| Service Catalog x AWS Marketplace | Marketplace é a loja pública de software de terceiros. Service Catalog é o catálogo **privado da sua empresa**. |
| License Manager x Marketplace | Marketplace **compra** software (inclusive com licença embutida). License Manager **controla** licenças que você já tem. |
| Service Catalog x Systems Manager | SSM opera servidores. Service Catalog padroniza o que pode ser criado. |
| Service Catalog x Resource Explorer | Resource Explorer **procura** recursos existentes. |

## Preço e custo
- **Service Catalog:** conforme o número de chamadas de API (1.000 chamadas por Região por mês são gratuitas). Você paga os recursos criados pelos produtos.
- **License Manager:** **sem cobrança adicional**; você paga os recursos usados.

## Segurança e responsabilidade compartilhada
A AWS cuida da plataforma. O cliente define os **produtos aprovados**, **quem** acessa cada portfólio e o cumprimento dos **contratos de licença** com os fornecedores.

## Como a prova cobra
- "Gerenciar serviços de TI implantados e governar a infraestrutura como modelos de código (IaC)" → **Service Catalog**. Distratores: Resource Explorer, Organizations, Systems Manager. ⚠️ Pegadinha: "IaC" puxa CloudFormation, mas quando a palavra é "governar produtos aprovados", é Service Catalog.
- Questões de software de terceiros (comprar produto): **Marketplace**. License Manager aparece como distrator.
- "Rotação de credenciais de banco com menos sobrecarga" → Secrets Manager (License Manager é só ruído).

## Para explicar em voz alta (30 a 60 segundos)
"O Service Catalog é o cardápio aprovado da empresa. A TI cadastra os ambientes padrão e os usuários escolhem só do cardápio, com segurança e sem sair do padrão. O License Manager é o fiscal das licenças de software: ele conta o que estou usando e impede que eu passe do que comprei. Um padroniza o que posso criar, o outro controla o que posso licenciar."

## Teste-se
**P:** Qual serviço publica produtos aprovados para os usuários implantarem?
**R:** AWS Service Catalog.

**P:** Qual serviço controla o uso de licenças de software?
**R:** AWS License Manager.

**P:** O que é BYOL?
**R:** Traga sua própria licença: usar licença que você já comprou na nuvem.

**P:** Service Catalog ou Marketplace: qual é o catálogo privado da empresa?
**R:** Service Catalog.

**P:** O Service Catalog usa qual tecnologia para modelar produtos?
**R:** Em geral modelos do CloudFormation.
